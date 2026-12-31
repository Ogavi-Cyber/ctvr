// SPDX-License-Identifier: AGPL-3.0-or-later
// Copyright 2026 Ogavi Holdings LLC. Commercial license available.
const M = __MODEL__;
const PRESETS = __PRESETS__;
const F = M.factors, ids = F.map(f => f.id), SUBS = Object.keys(M.subscores);
const CLR = {A:'var(--a)',B:'var(--b)',C:'var(--c)',D:'var(--d)'};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $ = id => document.getElementById(id);
const r1 = x => Math.round((x + 1e-9)*10)/10;
let S = {}, A = new Set(), ET = 'company', HJ = '', RM = 'O', hjOther = false;
const HJP = M.home_jurisdiction, MODES = M.rating_modes, LS = 'ctvr-last-v06';
const modeName = c => (MODES.find(m => m.code === c) || {name: ''}).name.toLowerCase();

// S[f] is 0 to 4 for a score, null for X (the evidence can't settle it) and undefined until the factor is answered.
// Only the page treats an unanswered factor differently from X: it shows no class until every factor is answered.
const unanswered = () => ids.filter(i => S[i] === undefined);
const val = (s, f, uv) => s[f] == null ? uv : s[f];
function sub(s, key, uv){
  const spec = M.subscores[key], w = spec.weights;
  let base = 0; for (const f in w) base += w[f]*val(s, f, uv)/4; base *= 10;
  if (spec.method === 'lens'){
    let best = null, bestV = -1;
    for (const [lid, L] of Object.entries(spec.lenses)){
      const v = 10*L.factors.reduce((t, f) => t + val(s, f, uv), 0)/(4*L.factors.length);
      if (v > bestV){ bestV = v; best = lid; }
    }
    return {raw: spec.lens_blend.best*bestV + spec.lens_blend.base*base, lens: best};
  }
  const pf = spec.peak_factors || Object.keys(w), b = spec.blend || M.blend;
  const peak = 10*Math.max(...pf.map(f => val(s, f, uv)))/4;
  return {raw: b.base*base + b.peak*peak};
}
function floors(s, a, uv){
  return M.floors.filter(fl => fl.auto ? Object.entries(fl.auto).every(([f, v]) => val(s, f, uv) >= v) : a.has(fl.id));
}
function score(s, a, uv){
  const hit = floors(s, a, uv), out = {floors: hit.map(f => f.id)};
  for (const k of SUBS){ const r = sub(s, k, uv); out[k] = r1(Math.max(r.raw, ...hit.map(f => f.applies[k] || 0))); if (r.lens) out.lens = r.lens; }
  out.top = Math.max(...SUBS.map(k => out[k]));
  out.drivers = SUBS.filter(k => out[k] === out.top);
  out.driver = out.drivers[0];
  out.cls = M.classes.find(c => out.top >= c.min);
  return out;
}
function margin(){
  const base = score(S, A, M.unknown_point_value).cls.id, hits = [];
  for (const f of ids){
    const cur = S[f], trial = cur == null ? [0, 4] : [cur - 1, cur + 1].filter(v => v >= 0 && v <= 4);
    for (const v of trial){ const s2 = {...S, [f]: v}; const c = score(s2, A, M.unknown_point_value).cls.id; if (c !== base){ hits.push(`${f} ${cur == null ? 'X' : cur}→${v} gives ${c}`); break; } }
  }
  return hits;
}
const etCode = id => (M.entity_types.find(e => e.id === id) || {code: 'C'}).code;
function vector(s = S, a = A, et = ET, hj = HJ, rm = RM){
  let v = M.short + ':' + M.version + '/' + ids.map(i => i + ':' + (s[i] == null ? 'X' : s[i])).join('/');
  if (a.size) v += '/AF:' + [...a].sort().join('+');
  if (et !== 'company') v += '/ET:' + etCode(et);
  if (hj) v += '/HJ:' + hj;
  return v + '/RM:' + rm;
}
// What the browser remembers. An unfinished rating leaves the value of each unanswered factor empty; only restoring accepts that.
const draft = () => unanswered().reduce((v, i) => v.replace('/' + i + ':X', '/' + i + ':'), vector());
function parse(v, unfinished = false){
  const want = M.short + ':' + M.version, parts = v.replace(/\s+/g, '').split('/'), head = parts.shift();
  if (!Object.hasOwn(M.accepted_prefixes, head)) throw new Error(/^C?TVR:/.test(head) ? head + ' is not supported. This calculator reads ' + want + ' vectors only; re-rate the organization under the current version.' : 'A vector must start with ' + want + '.');
  const s = {}, a = new Set(), seen = new Set(), okF = new Set(M.floors.filter(f => !f.auto).map(f => f.id)); let et = 'company', hj = '', rm = '';
  for (const p of parts){
    const i = p.indexOf(':'), k = i < 0 ? p : p.slice(0, i), val = i < 0 ? '' : p.slice(i + 1);
    if (seen.has(k)) throw new Error(k + ' appears more than once');
    seen.add(k);
    if (k === 'AF'){ for (const x of val.split('+').filter(Boolean)){ if (!okF.has(x)) throw new Error('Unknown attested floor ' + x); a.add(x); } continue; }
    if (k === 'ET'){ const e = M.entity_types.find(e => e.code === val); if (!e) throw new Error('Unknown entity type ' + val); et = e.id; continue; }
    if (k === 'HJ'){ if (!/^[A-Za-z]{2}$/.test(val)) throw new Error('HJ must be a two-letter country code, for example HJ:US'); hj = val.toUpperCase(); continue; }
    if (k === 'RM'){ if (!MODES.some(m => m.code === val)) throw new Error('RM must be O (outside-in) or I (inside-out)'); rm = val; continue; }
    if (!ids.includes(k)) throw new Error('Unknown factor ' + k);
    if (unfinished && val === '') s[k] = undefined; else if (/^[0-4]$/.test(val)) s[k] = +val; else if (/^x$/i.test(val)) s[k] = null; else throw new Error('Bad value for ' + k);
  }
  const missing = ids.filter(i => !(i in s));
  if (missing.length) throw new Error('Missing factor(s): ' + missing.join(', ') + '. Use X for a factor that could not be determined.');
  if (!rm) throw new Error('Missing rating mode: add /RM:O (outside-in) or /RM:I (inside-out).');
  return {s, a, et, hj, rm, note: hj ? '' : 'Vector loaded. It records no home jurisdiction (HJ); add it so readers know whose perspective GF, OC and TT use.'};
}

function build(){
  const lv = {both:'organization or product', product:'per product', company:'organization level'};
  const presets = Object.entries(HJP.presets);
  let h = '<p class="q intro">Rate one organization or one product at a time. For an organization, give each <b>per product</b> factor the highest value among its crown-jewel products. To rate an organization and all its products together, use the CTVR scorer.</p>' +
    '<div class="etype"><label for="etsel">Entity type</label><select class="paste" id="etsel">' +
    M.entity_types.map(e => `<option value="${e.id}">${esc(e.name)}</option>`).join('') + '</select></div>' +
    '<div class="etype"><label for="rmsel">Rating mode</label><select class="paste" id="rmsel">' +
    MODES.map(m => `<option value="${m.code}">${esc(m.name)} (RM:${m.code})</option>`).join('') + '</select></div><p class="enote hjnote" id="rmnote"></p>' +
    '<div class="etype"><label for="hjsel">Home jurisdiction</label><select class="paste" id="hjsel"><option value="">Not recorded</option>' +
    presets.map(([c, p]) => `<option value="${c}">${esc(p.name)} (${c})</option>`).join('') + '<option value="other">Another country…</option></select>' +
    '<input class="paste hjcode" id="hjcode" maxlength="2" placeholder="Code, e.g. DE" aria-label="Two-letter country code" hidden>' +
    '<button class="btn" type="button" data-help="1">Which jurisdictions are of concern?</button></div>' +
    `<p class="enote hjnote" id="hjnote"></p>`;
  for (const g of M.groups){
    h += `<div class="grp"><h2>${esc(g.name)}</h2><p class="q">${esc(g.question)}</p>`;
    for (const f of F.filter(f => f.group === g.id)){
      h += `<div class="fac"><div class="fh"><span class="fn">${f.id} ${esc(f.name)}<small>${lv[f.level]}</small></span><div class="seg" role="group" aria-label="${esc(f.name)}">` +
        [0,1,2,3,4,'X'].map(v => `<button type="button" data-f="${f.id}" data-v="${v}" title="${v === 'X' ? 'Not determined' : esc(f.anchors[v])}" aria-pressed="false">${v}</button>`).join('') +
        `</div></div><p class="anc" id="anc-${f.id}"></p><p class="enote" id="en-${f.id}" hidden></p>` +
        (f.group === 'GEO' ? '<button class="linkbtn" type="button" data-help="1">Which jurisdictions are of concern?</button>' : '') + '</div>';
    }
    h += '</div>';
  }
  const autoF = M.floors.filter(f => f.auto).map(f => f.id);
  h += `<div class="grp"><h2>Attested floors</h2><p class="q">Decisive facts that set a minimum score. Tick one only with evidence in hand: public evidence for an outside-in rating; an inside-out rating may also rest on the organization’s own records. The other ${autoF.length} floors (${autoF.join(', ')}) apply automatically from the scores above and show under the results when they do.</p>` +
    M.floors.filter(f => !f.auto).map(f => `<label class="att"><input type="checkbox" data-a="${f.id}"><span><b>${f.id}: ${esc(f.name)}</b><br><span class="anc">${esc(f.rule.replace(/^Attested: (.)/, (m, c) => c.toUpperCase()))} Minimum ${Object.entries(f.applies).map(([k,v]) => k + ' ' + v.toFixed(1)).join(', ')}.</span></span></label>`).join('') + '</div>';
  $('sheet').innerHTML = h;
  buildHelp();
  const tick = '<div class="ticks"><span style="left:0;transform:none">0</span><span style="left:40%">4 C</span><span style="left:60%">6 B</span><span style="left:80%">8 A</span><span style="left:100%;transform:translateX(-100%)">10</span></div>';
  $('meters').innerHTML = SUBS.map(k => `<div class="meter"><div class="top"><span>${esc(M.subscores[k].name)} (${k})</span><b class="num" id="v-${k}"></b></div><div class="bar"><s id="r-${k}"></s><i id="b-${k}"></i></div>${tick}</div>`).join('');
  $('ver').textContent = M.version; $('nf').textContent = F.length;
  $('preset').innerHTML += PRESETS.map((p, i) => `<option value="${i}">${esc(p.name)} (expected ${esc(p.expected_class)})</option>`).join('');
}

function render(){
  for (const f of F){
    const v = S[f.id];
    document.querySelectorAll(`[data-f="${f.id}"]`).forEach(b => b.setAttribute('aria-pressed', String(v !== undefined && b.dataset.v === String(v === null ? 'X' : v))));
    $('anc-' + f.id).textContent = v === undefined ? 'Not answered yet.' : v === null ? 'Not determined from the available evidence.' : f.anchors[v];
    const note = (M.entity_types.find(e => e.id === ET) || {notes: {}}).notes[f.id], en = $('en-' + f.id);
    en.hidden = !note; en.textContent = note ? 'For this entity type: ' + note : '';
  }
  $('etsel').value = ET;
  $('rmsel').value = RM; $('rmnote').textContent = (MODES.find(m => m.code === RM) || {}).meaning || '';
  const isPreset = HJ && HJP.presets[HJ];
  if (HJ && !isPreset) hjOther = true;
  if (isPreset) hjOther = false;
  $('hjsel').value = isPreset ? HJ : hjOther ? 'other' : '';
  $('hjcode').hidden = !hjOther;
  if (HJ && !isPreset) $('hjcode').value = HJ;
  $('hjnote').textContent = !HJ ? 'Set the home jurisdiction: GF, OC and TT, and the export-control factors XC and EXP, are judged from its point of view.' :
    isPreset ? `${HJP.presets[HJ].name}: start from the preset list (${HJP.presets[HJ].list_name}). Add any other jurisdiction only through the three-question test.` :
    `${HJ}: decide each jurisdiction with the three-question test.`;
  document.querySelectorAll('[data-a]').forEach(c => c.checked = A.has(c.dataset.a));
  try { localStorage.setItem(LS, draft()); } catch (e) {}
  const p = score(S, A, M.unknown_point_value), lo = score(S, A, 0), hi = score(S, A, 4), unk = ids.some(i => S[i] == null), left = unanswered();
  $('copy').disabled = left.length > 0;
  $('drv').hidden = left.length === ids.length;
  if (left.length){ renderOpen(left, lo, hi); return; }
  $('letter').style.color = '';
  $('letter').textContent = p.cls.id; $('letter').style.background = CLR[p.cls.id];
  $('clsname').textContent = 'Class ' + p.cls.id + ': ' + p.cls.name + (unk && lo.cls.id !== hi.cls.id ? ` (could be ${hi.cls.id}–${lo.cls.id})` : '');
  $('meaning').textContent = p.cls.meaning;
  for (const k of SUBS){
    $('v-' + k).textContent = p[k].toFixed(1) + (unk && lo[k] !== hi[k] ? ` (${lo[k].toFixed(1)}–${hi[k].toFixed(1)})` : '');
    $('b-' + k).style.width = p[k]*10 + '%';
    const r = $('r-' + k); r.style.left = lo[k]*10 + '%'; r.style.width = (unk ? (hi[k] - lo[k])*10 : 0) + '%';
  }
  const lens = M.subscores.ETV.lenses[p.lens];
  $('drv').innerHTML = `<b>Driven by:</b> ${p.drivers.map(k => esc(M.subscores[k].name)).join(' and ')}${p.drivers.length > 1 ? ' (tied)' : ''}. <b>Strongest espionage lens:</b> ${esc(lens ? lens.name : '–')}.`;
  const m = margin();
  $('sens').textContent = m.length ? 'One point from a class change: ' + m.slice(0, 4).join('; ') + (m.length > 4 ? '; and more' : '') + '.' : 'Class stable: no single one-point change moves it.';
  const fl = M.floors.filter(f => p.floors.includes(f.id));
  $('chips').innerHTML = fl.length ? fl.map(f => `<span class="chip">Floor ${f.id}: ${esc(f.name)}</span>`).join('') : '<span class="chip">No floors applied</span>';
  $('vec').textContent = vector();
}
// The results panel while factors are unanswered: progress and the possible range, but no letter, score or vector.
function renderOpen(left, lo, hi){
  const n = ids.length - left.length;
  $('letter').textContent = '–'; $('letter').style.background = 'var(--zone)'; $('letter').style.color = 'var(--soft)';
  $('clsname').textContent = 'Not rated yet';
  $('meaning').textContent = `${n} of ${ids.length} factors answered. The class appears when every factor has a score or an X.`;
  for (const k of SUBS){
    $('v-' + k).textContent = !n ? '–' : lo[k] === hi[k] ? lo[k].toFixed(1) : `${lo[k].toFixed(1)}–${hi[k].toFixed(1)}`;
    $('b-' + k).style.width = '0%';
    const r = $('r-' + k); r.style.left = lo[k]*10 + '%'; r.style.width = (n ? (hi[k] - lo[k])*10 : 0) + '%';
  }
  $('drv').innerHTML = `<b>Possible so far:</b> Class ${lo.cls.id === hi.cls.id ? hi.cls.id : hi.cls.id + '–' + lo.cls.id}.`;
  $('sens').textContent = n ? 'Still to answer: ' + left.join(', ') + '.' : 'Choose 0 to 4 for each factor, or X when the evidence can’t settle it.';
  $('chips').innerHTML = M.floors.filter(f => lo.floors.includes(f.id)).map(f => `<span class="chip">Floor ${f.id}: ${esc(f.name)}</span>`).join('');
  $('vec').textContent = 'The vector appears here when every factor is answered.';
}

function load(v, unfinished = false){
  try { const r = parse(v, unfinished); S = r.s; A = r.a; ET = r.et; HJ = r.hj; RM = r.rm; hjOther = !!(HJ && !HJP.presets[HJ]); if (!HJ) $('hjcode').value = ''; render(); $('msg').textContent = r.note || 'Vector loaded.'; return true; }
  catch (e) { $('msg').textContent = e.message; return false; }
}

function compare(v2){
  let r;
  const left = unanswered();
  if (left.length){ $('cout').innerHTML = `<p class="msg">Finish your own rating first. Still to answer: ${left.join(', ')}.</p>`; return; }
  try { r = parse(v2); } catch (e) { $('cout').innerHTML = `<p class="msg">${esc(e.message)}</p>`; return; }
  const pa = score(S, A, M.unknown_point_value), pb = score(r.s, r.a, M.unknown_point_value);
  let within = 0;
  const rows = ids.map(f => {
    const a = S[f], b = r.s[f], gap = (a == null || b == null) ? null : Math.abs(a - b);
    if (gap != null && gap <= 1) within++;
    const act = (gap != null && gap >= 2) || ((a == null) !== (b == null)) ? 'Resolve with evidence' : gap === 1 ? 'Keep the better-evidenced score' : 'Agree';
    return `<tr class="${act === 'Resolve with evidence' ? 'gap' : ''}"><td>${f}</td><td class="n">${a == null ? 'X' : a}</td><td class="n">${b == null ? 'X' : b}</td><td>${act}</td></tr>`;
  }).join('');
  const hjNote = HJ && r.hj && HJ !== r.hj ? ` You used home jurisdiction ${HJ} and they used ${r.hj}: agree on it first, then re-check GF, OC and TT.` : (!!HJ !== !!r.hj ? ' Only one of you recorded a home jurisdiction; confirm you used the same one.' : '');
  const rmNote = RM !== r.rm ? ` You rated ${modeName(RM)} and they rated ${modeName(r.rm)}: a gap may come from different evidence, not different judgment.` : '';
  $('cout').innerHTML = `<p class="msg">You: Class ${pa.cls.id} (ETV ${pa.ETV}, CTV ${pa.CTV}, DTV ${pa.DTV}). Second rater: Class ${pb.cls.id} (ETV ${pb.ETV}, CTV ${pb.CTV}, DTV ${pb.DTV}). ${pa.cls.id === pb.cls.id ? 'Same class.' : 'Different class.'} ${within} of ${ids.length} factors within one point.${esc(hjNote)}${esc(rmNote)}</p>` +
    `<table class="ctab"><thead><tr><th>Factor</th><th>You</th><th>Them</th><th>Action</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function buildHelp(){
  const crit = HJP.criteria.map(c => `<tr><th scope="row">${c.id}</th><td><b>${esc(c.name)}.</b> ${esc(c.question)}<br><span class="soft">Yes when: ${esc(c.yes_if)}</span><br><span class="soft">Evidence: ${esc(c.evidence)} Confidence: ${esc(c.confidence)}</span></td></tr>`).join('');
  $('helpbody').innerHTML = `<div id="help-preset"></div><h3>The three-question test</h3><p>${esc(HJP.test_intro)}</p><table class="ctab crit"><tbody>${crit}</tbody></table><p>${esc(HJP.decision)}</p><p class="soft">${esc(HJP.allies_note)}</p><p class="soft">${esc(HJP.explain)}</p>`;
}
function openHelp(){
  const p = HJ && HJP.presets[HJ];
  $('help-preset').innerHTML = p ? `<h3>${esc(p.name)} preset: ${esc(p.list_name)}</h3><ul>${p.entries.map(e => `<li>${esc(e)}</li>`).join('')}</ul><p class="soft">Last amended ${esc(p.last_amended)}; checked against the eCFR as of ${esc(p.as_of)}. <a href="${esc(p.url)}" target="_blank" rel="noopener">Check the current list on eCFR</a>. ${esc(p.use)}</p>` :
    `<p class="soft">${HJ ? 'No preset list for ' + esc(HJ) + '. Use the three-question test for every jurisdiction.' : 'Set the home jurisdiction first. With United States selected, its list appears here.'}</p>`;
  const d = $('help'); if (d.showModal) d.showModal(); else d.setAttribute('open', '');
}

build();
document.addEventListener('click', e => { if (e.target.closest('[data-help]')) openHelp(); if (e.target.id === 'helpclose') $('help').close(); });
$('help').addEventListener('click', e => { if (e.target === $('help')) $('help').close(); });
$('sheet').addEventListener('click', e => {
  const b = e.target.closest('[data-f]'); if (!b) return;
  S[b.dataset.f] = b.dataset.v === 'X' ? null : +b.dataset.v; $('msg').textContent = ''; render();
});
$('sheet').addEventListener('change', e => {
  if (e.target.id === 'etsel'){ ET = e.target.value; render(); return; }
  if (e.target.id === 'rmsel'){ RM = e.target.value; render(); return; }
  if (e.target.id === 'hjsel'){ const v = e.target.value; hjOther = v === 'other';
    if (hjOther){ const c = $('hjcode').value.toUpperCase(); HJ = /^[A-Z]{2}$/.test(c) ? c : ''; } else { HJ = v; $('hjcode').value = ''; }
    render(); if (hjOther) $('hjcode').focus(); return; }
  const c = e.target.closest('[data-a]'); if (!c) return;
  c.checked ? A.add(c.dataset.a) : A.delete(c.dataset.a); render();
});
$('sheet').addEventListener('input', e => {
  if (e.target.id !== 'hjcode') return;
  const v = e.target.value.toUpperCase().replace(/[^A-Z]/g, ''); e.target.value = v;
  if (v.length === 2){ HJ = v; hjOther = !HJP.presets[v]; render(); } else if (HJ && !HJP.presets[HJ]) { HJ = ''; hjOther = true; render(); }
});
$('pform').addEventListener('submit', e => { e.preventDefault(); load($('paste').value); });
$('cform').addEventListener('submit', e => { e.preventDefault(); compare($('cvec').value); });
$('preset').addEventListener('change', e => { if (e.target.value !== '') { const p = PRESETS[+e.target.value]; if (load(p.vector)) $('msg').textContent = 'Loaded calibration case: ' + p.name + ' (expected Class ' + p.expected_class + ').'; } });
$('reset').addEventListener('click', () => { S = {}; A = new Set(); ET = 'company'; HJ = ''; RM = 'O'; hjOther = false; $('hjcode').value = ''; $('preset').value = ''; $('cout').innerHTML = ''; $('msg').textContent = 'Cleared.'; render(); });
$('copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(vector()); $('msg').textContent = 'Vector copied.'; }
  catch (e) { $('msg').textContent = 'Copy was blocked here; select the vector text above instead.'; }
});
const SAMPLE = PRESETS.findIndex(p => p.name.startsWith('40-person'));
const sample = PRESETS[SAMPLE].vector;
let start = sample;
try { start = localStorage.getItem(LS) || start; } catch (e) {}
if (!load(start, true)) load(start = sample);
if (ids.every(i => S[i] == null)){ S = {}; render(); } // nothing scored: show a blank form, not a rating
$('msg').textContent = start === sample ? 'Showing a sample: ' + PRESETS[SAMPLE].name + ' (fictional).' : unanswered().length === ids.length ? '' : unanswered().length ? 'Restored your unfinished rating.' : 'Restored your last rating.';
