#!/usr/bin/env python3
# SPDX-License-Identifier: AGPL-3.0-or-later
# Copyright 2026 Ogavi Holdings LLC. Commercial license available: see LICENSES/COMMERCIAL.md.
# CTVR(TM) and Common Target Value Rating(TM) are trademarks of Ogavi Holdings LLC.
"""Common Target Value Rating (CTVR) scoring engine, method v0.6.

Usage:
  tvr_score.py assessment.json [--format md|json]
  tvr_score.py --vector "CTVR:0.6/NC:3/IC:4/.../PV:2/EX:3/HJ:US/RM:O" [--format md|json]
  tvr_score.py --compare "CTVR:0.6/..." "CTVR:0.6/..."    # cross-check two raters

Every vector carries the rating mode: RM:O (outside-in, public evidence only) or
RM:I (inside-out, some scores may rest on the organization's own records).
Only vectors from the current version load; older ones are refused.
The model (factors, weights, lenses, floors, classes) is read from
model/tvr-model.json in this repository, so the spec, this script and the calculator share one
definition.
"""
import argparse
import datetime as dt
import json
import sys
from pathlib import Path

MODEL_PATH = Path(__file__).resolve().parent.parent / "model" / "tvr-model.json"


def load_model(path=MODEL_PATH):
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def r1(x):
    return float(f"{x + 1e-9:.1f}")


def entity_code(model, etype):
    for e in model.get("entity_types", []):
        if e["id"] == etype:
            return e["code"]
    return "C"


def entity_from_code(model, code):
    for e in model.get("entity_types", []):
        if e["code"] == code:
            return e["id"]
    raise ValueError(f"Unknown entity type code {code}")


def mode_code(model, mode):
    """'outside-in' or 'inside-out' (or the code O or I) -> the RM code."""
    key = str(mode or "").strip().lower()
    for m in model["rating_modes"]:
        if key in (m["id"], m["code"].lower()):
            return m["code"]
    raise ValueError(f"The rating mode must be outside-in or inside-out, got {mode!r}")


def mode_name(model, code):
    return next((m["id"] for m in model["rating_modes"] if m["code"] == code), None)


# ---------- vector strings ----------

def to_vector(model, scores, attested=(), etype="company", hj=None, mode="outside-in"):
    parts = [f"{model['short']}:{model['version']}"]
    for fac in model["factors"]:
        v = scores.get(fac["id"])
        parts.append(f"{fac['id']}:{'X' if v is None else v}")
    if attested:
        parts.append("AF:" + "+".join(sorted(attested)))
    if etype and etype != "company":
        parts.append("ET:" + entity_code(model, etype))
    if hj:
        parts.append("HJ:" + hj.upper())
    parts.append("RM:" + mode_code(model, mode))
    return "/".join(parts)


def parse_vector(model, vector):
    """Returns (scores, attested, entity_type, home_jurisdiction, mode, notes). Accepts only the current version."""
    ids = [f["id"] for f in model["factors"]]
    floor_ids = {fl["id"] for fl in model["floors"] if fl["auto"] is None}
    parts = "".join(vector.split()).split("/")
    want = f"{model['short']}:{model['version']}"
    if parts[0] not in model["accepted_prefixes"]:
        if parts[0].startswith(("CTVR:", "TVR:")):
            raise ValueError(f"{parts[0]} is not supported: this scorer reads {want} vectors only. "
                             "Re-rate the organization under the current version.")
        raise ValueError(f"A vector must start with {want}")
    scores, attested, etype, hj, mode, seen = {}, [], "company", None, None, set()
    for p in parts[1:]:
        k, _, v = p.partition(":")
        if k in seen:
            raise ValueError(f"{k} appears more than once")
        seen.add(k)
        if k == "AF":
            attested = [a for a in v.split("+") if a]
            bad = set(attested) - floor_ids
            if bad:
                raise ValueError(f"Unknown attested floor(s): {', '.join(sorted(bad))}")
        elif k == "ET":
            etype = entity_from_code(model, v)
        elif k == "HJ":
            if len(v) != 2 or not (v.isascii() and v.isalpha()):
                raise ValueError(f"HJ must be a two-letter ISO 3166 country code, got {v}")
            hj = v.upper()
        elif k == "RM":
            if v not in {m["code"] for m in model["rating_modes"]}:
                raise ValueError(f"RM must be O (outside-in) or I (inside-out), got {v}")
            mode = mode_name(model, v)
        elif k not in ids:
            raise ValueError(f"Unknown factor {k}")
        elif v.upper() == "X":
            scores[k] = None
        elif v in {"0", "1", "2", "3", "4"}:
            scores[k] = int(v)
        else:
            raise ValueError(f"Bad value for {k}: {v}")
    missing = [i for i in ids if i not in scores]
    if missing:
        raise ValueError(f"Missing factor(s): {', '.join(missing)}. Use X for a factor that could not be determined")
    if mode is None:
        raise ValueError("Missing rating mode: add /RM:O (outside-in) or /RM:I (inside-out)")
    notes = [] if hj else ["No home jurisdiction (HJ) recorded. Add it so readers know whose perspective GF, OC and TT use."]
    return scores, attested, etype, hj, mode, notes


# ---------- core scoring ----------

def _val(scores, f, uv):
    v = scores.get(f)
    return uv if v is None else v


def subscore(model, key, scores, uv):
    """Returns (raw score, detail dict)."""
    spec = model["subscores"][key]
    w = spec["weights"]
    base = 10 * sum(x * _val(scores, f, uv) / 4 for f, x in w.items())
    if spec.get("method") == "lens":
        lens = {lid: 10 * sum(_val(scores, f, uv) for f in L["factors"]) / (4 * len(L["factors"]))
                for lid, L in spec["lenses"].items()}
        best = max(lens, key=lambda k: lens[k])  # ties go to the first lens in model order
        b = spec["lens_blend"]
        return b["best"] * lens[best] + b["base"] * base, {"best_lens": best, "lens_scores": {k: r1(v) for k, v in lens.items()}}
    peak_f = spec.get("peak_factors") or list(w)
    peak = 10 * max(_val(scores, f, uv) for f in peak_f) / 4
    b = spec.get("blend") or model["blend"]
    return b["base"] * base + b["peak"] * peak, {}


def floors_triggered(model, scores, attested, uv, explicit=None):
    hit = []
    for fl in model["floors"]:
        if fl["auto"] is None:
            if fl["id"] in attested:
                hit.append(fl)
            continue
        if explicit is not None and any(f not in explicit for f in fl.get("product_level_only", [])):
            continue
        if all(_val(scores, f, uv) >= v for f, v in fl["auto"].items()):
            hit.append(fl)
    return hit


def class_for(model, score):
    for c in model["classes"]:  # ordered high to low
        if score >= c["min"]:
            return c
    return model["classes"][-1]


def score_scores(model, scores, attested=(), explicit=None):
    """Point estimate plus low/high range (unknowns at 0 and 4).
    explicit: for a product, the set of factors scored on the product itself (None for a company)."""
    out = {}
    for label, uv in (("point", model["unknown_point_value"]), ("low", 0), ("high", 4)):
        hit = floors_triggered(model, scores, attested, uv, explicit)
        res = {}
        for key in model["subscores"]:
            raw, det = subscore(model, key, scores, uv)
            floor = max([fl["applies"].get(key, 0) for fl in hit] + [0])
            res[key] = r1(max(raw, floor))
            res[key + "_raw"] = r1(raw)
            if det:
                res[key + "_detail"] = det
        res["floors"] = [fl["id"] for fl in hit]
        top = max(res[k] for k in model["subscores"])
        res["overall"] = top
        res["driver"] = max(model["subscores"], key=lambda k: res[k])
        res["class"] = class_for(model, top)["id"]
        out[label] = res
    return out


def all_weights(model):
    w = {}
    for s in model["subscores"].values():
        for f, x in s["weights"].items():
            w[f] = w.get(f, 0) + x
    return w


def confidence(model, conf):
    """conf: factor id -> 'H'|'M'|'L'|None (None = unknown). Weighted over all sub-score weights."""
    w = all_weights(model)
    total = sum(w.values())
    share = {"H": 0.0, "M": 0.0, "L": 0.0}
    for f, x in w.items():
        c = conf.get(f) or "L"
        share[c if c in share else "L"] += x / total
    if share["H"] >= 0.7 and share["L"] <= 0.1:
        lvl = "High"
    elif share["L"] > 0.3:
        lvl = "Low"
    else:
        lvl = "Medium"
    return lvl, {k: round(v, 2) for k, v in share.items()}


def sensitivity(model, scores, conf, attested=(), explicit=None):
    """Move each Low, Medium or unknown factor one point either way; report any class change."""
    base_cls = score_scores(model, scores, attested, explicit)["point"]["class"]
    flips = []
    for f in [x["id"] for x in model["factors"]]:
        if conf.get(f) == "H":
            continue
        cur = scores.get(f)
        trial = [0, 4] if cur is None else [v for v in (cur - 1, cur + 1) if 0 <= v <= 4]
        for v in trial:
            s2 = dict(scores)
            s2[f] = v
            c2 = score_scores(model, s2, attested, explicit)["point"]["class"]
            if c2 != base_cls:
                flips.append({"factor": f, "from": "X" if cur is None else cur, "to": v, "class": c2})
    return {"class": base_cls, "stable": not flips, "flips": flips}


def compare(model, va, vb):
    sa, aa, _, ha, ma, _ = parse_vector(model, va)
    sb, ab, _, hb, mb, _ = parse_vector(model, vb)
    rows = []
    for f in [x["id"] for x in model["factors"]]:
        a, b = sa.get(f), sb.get(f)
        gap = None if a is None or b is None else abs(a - b)
        rows.append({"factor": f, "a": "X" if a is None else a, "b": "X" if b is None else b, "gap": gap,
                     "action": "resolve with evidence" if (gap or 0) >= 2 or (a is None) != (b is None) else ("keep better-evidenced" if gap == 1 else "agree")})
    ra, rb = score_scores(model, sa, aa)["point"], score_scores(model, sb, ab)["point"]
    notes = []
    if ma != mb:
        notes.append(f"The raters used different rating modes ({ma} and {mb}). A gap may come from different evidence, not different judgment.")
    if ha and hb and ha != hb:
        notes.append(f"The raters used different home jurisdictions ({ha} and {hb}). Agree on the organization's home jurisdiction first, then re-check GF, OC and TT.")
    elif bool(ha) != bool(hb):
        notes.append("Only one rater recorded a home jurisdiction (HJ). Confirm both used the same one.")
    return {"rows": rows, "a": ra, "b": rb, "same_class": ra["class"] == rb["class"],
            "within_one": sum(1 for r in rows if r["gap"] is not None and r["gap"] <= 1), "notes": notes}


# ---------- assessments (company + products) ----------

def entity_scores(model, ent, parent_scores=None, parent_conf=None):
    scores, conf, explicit = {}, {}, set()
    for fid, d in (ent.get("factors") or {}).items():
        explicit.add(fid)
        if isinstance(d, dict):
            s = d.get("score")
            scores[fid] = None if s in (None, "X", "x") else int(s)
            conf[fid] = d.get("confidence") if scores[fid] is not None else None
        else:
            scores[fid] = None if d in (None, "X", "x") else int(d)
            conf[fid] = "M" if scores[fid] is not None else None
    for fac in model["factors"]:
        fid = fac["id"]
        if fid not in scores and parent_scores is not None and fid in parent_scores:
            scores[fid] = parent_scores[fid]
            conf[fid] = parent_conf.get(fid)
    for fac in model["factors"]:
        scores.setdefault(fac["id"], None)
    return scores, conf, explicit


def flags(model, data):
    out = []
    rel = (data.get("rater_relationship") or "").strip()
    if rel and rel.lower() not in ("none", "no relationship"):
        out.append(f"Related-party rating ({rel}): publish only after an independent second rating.")
    try:
        assessed = dt.date.fromisoformat(data.get("assessed", ""))
    except ValueError:
        assessed = None
    if assessed:
        win = model.get("attention_window_days", 90)
        for ev in data.get("recent_events", []):
            try:
                d = dt.date.fromisoformat(ev.get("date", ""))
            except ValueError:
                continue
            if 0 <= (assessed - d).days <= win:
                out.append(f"Heightened-attention window: {ev.get('event')} ({ev['date']}), within {win} days.")
    return out


def assess(model, data):
    etype = (data.get("entity") or {}).get("type") or data.get("entity_type") or "company"
    hj = (data.get("entity") or {}).get("home_jurisdiction") or data.get("home_jurisdiction")
    hj = hj.upper() if hj else None
    mode = mode_name(model, mode_code(model, data.get("mode")))
    attested = [a["id"] if isinstance(a, dict) else a for a in data.get("attested_floors", [])]
    c_scores, c_conf, _ = entity_scores(model, data)
    products, raw_products = [], data.get("products", [])
    for p in raw_products:
        p_att = [a["id"] if isinstance(a, dict) else a for a in p.get("attested_floors", [])] or attested
        ps, pc, pex = entity_scores(model, p, c_scores, c_conf)
        res = score_scores(model, ps, p_att, pex)
        lvl, sh = confidence(model, pc)
        products.append({"name": p.get("name"), "vector": to_vector(model, ps, p_att, etype, hj, mode),
                         "scores": res, "confidence": lvl, "confidence_share": sh,
                         "sensitivity": sensitivity(model, ps, pc, p_att, pex)})
    # product-level factors the company entry left blank take the max across products
    for fac in model["factors"]:
        fid = fac["id"]
        if c_scores.get(fid) is None and raw_products:
            vals = [entity_scores(model, p, c_scores, c_conf)[0].get(fid) for p in raw_products]
            vals = [v for v in vals if v is not None]
            if vals:
                c_scores[fid] = max(vals)
                c_conf[fid] = "M"
    company = score_scores(model, c_scores, attested)
    roll = {}
    for label in ("point", "low", "high"):
        r = {}
        for key in model["subscores"]:
            r[key] = max([company[label][key]] + [p["scores"][label][key] for p in products])
        r["overall"] = max(r[k] for k in model["subscores"])
        r["driver"] = max(model["subscores"], key=lambda k: r[k])
        r["class"] = class_for(model, r["overall"])["id"]
        fl = set(company[label]["floors"])
        for p in products:
            fl |= set(p["scores"][label]["floors"])
        r["floors"] = sorted(fl)
        roll[label] = r
    lvl, sh = confidence(model, c_conf)
    sens = sensitivity(model, c_scores, c_conf, attested)
    if products:
        prod_flips = [dict(f, product=p["name"]) for p in products for f in p["sensitivity"]["flips"]]
        sens = {"class": roll["point"]["class"], "stable": sens["stable"] and not prod_flips,
                "flips": sens["flips"] + prod_flips}
    return {
        "entity": (data.get("entity") or {}).get("name") or data.get("name"),
        "entity_type": etype,
        "assessed": data.get("assessed"),
        "mode": mode,
        "method": f"{model['short']} {model['version']}",
        "home_jurisdiction": hj,
        "jurisdictions": data.get("jurisdictions", []),
        "company_vector": to_vector(model, c_scores, attested, etype, hj, mode),
        "company": company,
        "products": products,
        "rollup": roll,
        "confidence": lvl,
        "confidence_share": sh,
        "sensitivity": sens,
        "unknown_factors": [f for f, v in c_scores.items() if v is None],
        "flags": flags(model, data),
        "crown_jewels": data.get("crown_jewels", []),
        "likely_approaches": data.get("likely_approaches", []),
    }


# ---------- output ----------

def fmt_range(s, key):
    p, lo, hi = s["point"][key], s["low"][key], s["high"][key]
    return f"{p}" if lo == hi else f"{p} (range {lo}-{hi})"


def to_markdown(model, res):
    cls = {c["id"]: c for c in model["classes"]}
    names = {k: v["name"] for k, v in model["subscores"].items()}
    r = res["rollup"]
    c = cls[r["point"]["class"]]
    lens = res["company"]["point"].get("ETV_detail", {})
    lens_name = model["subscores"]["ETV"]["lenses"].get(lens.get("best_lens"), {}).get("name", "-")
    lines = [f"## {res['entity'] or 'Assessment'}: CTVR Class {c['id']} ({c['name']})", ""]
    for k in model["subscores"]:
        lines.append(f"- **{names[k]} ({k}):** {fmt_range(r, k)}")
    sens = res["sensitivity"]
    sens_txt = "class stable" if sens["stable"] else "class depends on " + ", ".join(
        sorted({(f.get("product", "") + " " + f["factor"]).strip() for f in sens["flips"]}))
    lines += [
        f"- **Driven by:** {names[r['point']['driver']]}; strongest espionage lens: {lens_name}",
        f"- **Floors applied:** {', '.join(r['point']['floors']) or 'none'}",
        f"- **Confidence:** {res['confidence']}; sensitivity: {sens_txt}",
        f"- **Vector:** `{res['company_vector']}`",
        f"- **Meaning:** {c['meaning']}",
    ]
    lines.append(f"- **Rating mode:** {res['mode']}")
    if res["entity_type"] != "company":
        lines.append(f"- **Entity type:** {res['entity_type']}")
    if res.get("home_jurisdiction"):
        lines.append(f"- **Home jurisdiction:** {res['home_jurisdiction']}")
    else:
        lines.append("- **Home jurisdiction:** not recorded (add HJ so readers know whose perspective GF, OC and TT use)")
    if res["unknown_factors"]:
        lines.append(f"- **Not determined:** {', '.join(res['unknown_factors'])}")
    for fl in res["flags"]:
        lines.append(f"- **Flag:** {fl}")
    if res.get("jurisdictions"):
        lines += ["", "Jurisdictions reviewed (home-jurisdiction test: T trade restrictions, C documented state collection, L compelled cooperation):", "",
                  "| Jurisdiction | Criteria met | Evidence | Confidence |", "|---|---|---|---|"]
        for j in res["jurisdictions"]:
            met = ", ".join(j.get("criteria_met") or []) or "none"
            lines.append(f"| {j.get('jurisdiction')} | {met} | {j.get('evidence', '')} | {j.get('confidence', '')} |")
    if res["products"]:
        keys = list(model["subscores"])
        lines += ["", "| Product | " + " | ".join(keys) + " | Class | Floors |", "|---" * (len(keys) + 3) + "|"]
        for p in res["products"]:
            s = p["scores"]["point"]
            lines.append(f"| {p['name']} | " + " | ".join(str(s[k]) for k in keys) + f" | {s['class']} | {', '.join(s['floors']) or '-'} |")
        lines += ["", "Product vectors:"] + [f"- {p['name']}: `{p['vector']}`" for p in res["products"]]
    return "\n".join(lines)


def compare_markdown(model, cmp):
    lines = [f"Rater A: class {cmp['a']['class']} (ETV {cmp['a']['ETV']}, CTV {cmp['a']['CTV']}, DTV {cmp['a']['DTV']})",
             f"Rater B: class {cmp['b']['class']} (ETV {cmp['b']['ETV']}, CTV {cmp['b']['CTV']}, DTV {cmp['b']['DTV']})",
             f"Same class: {'yes' if cmp['same_class'] else 'no'}; factors within 1 point: {cmp['within_one']} of {len(cmp['rows'])}", "",
             "| Factor | A | B | Gap | Action |", "|---|---|---|---|---|"]
    lines += [f"| {r['factor']} | {r['a']} | {r['b']} | {'-' if r['gap'] is None else r['gap']} | {r['action']} |" for r in cmp["rows"]]
    lines += [f"Note: {n}" for n in cmp["notes"]]
    return "\n".join(lines)


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("assessment", nargs="?", help="assessment JSON file")
    ap.add_argument("--vector", help="score a vector string instead of a file")
    ap.add_argument("--compare", nargs=2, metavar=("VECTOR_A", "VECTOR_B"), help="compare two raters' vectors")
    ap.add_argument("--format", choices=["md", "json"], default="md")
    ap.add_argument("--model", default=str(MODEL_PATH))
    a = ap.parse_args(argv)
    model = load_model(a.model)
    try:
        _run(a, ap, model)
    except (ValueError, KeyError) as e:
        sys.exit(f"ctvr: {e}")


def _run(a, ap, model):
    if a.compare:
        cmp = compare(model, *a.compare)
        print(json.dumps(cmp, indent=2) if a.format == "json" else compare_markdown(model, cmp))
        return
    if a.vector:
        scores, att, etype, hj, mode, notes = parse_vector(model, a.vector)
        data = {"name": "Vector", "entity_type": etype, "home_jurisdiction": hj, "attested_floors": att, "mode": mode,
                "factors": {k: ({"score": v, "confidence": "M"} if v is not None else {"score": "X"}) for k, v in scores.items()}}
    elif a.assessment:
        with open(a.assessment, encoding="utf-8") as f:
            data = json.load(f)
        notes = []
    else:
        ap.error("give an assessment file, --vector or --compare")
    res = assess(model, data)
    res["notes"] = notes
    if a.format == "json":
        print(json.dumps(res, indent=2))
    else:
        print(to_markdown(model, res) + "".join(f"\n\nNote: {n}" for n in notes))


if __name__ == "__main__":
    main()
