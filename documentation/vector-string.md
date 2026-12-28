# The vector string

A vector is a one-line code that holds a complete rating: the method version, all 17 factor scores, and a few tags. Anyone can paste it into the calculator or scorer to get the same result, which is what makes ratings comparable and checkable.

```plain
CTVR:0.6/NC:3/IC:3/UC:0/TK:3/XC:1/IV:2/ST:2/MV:3/DP:2/CT:2/PP:3/RB:3/GF:2/OC:1/TT:2/PV:1/EX:4/HJ:US/RM:O
```

| Part | Meaning |
| --- | --- |
| `CTVR:0.6` | Method and version. Changes to weights, anchors or factors bump the version. |
| `NC:3` … `EX:4` | The 17 factor scores, always in this order, each 0 to 4 or X. |
| `/AF:EXP+DEF` | Optional. Attested floors the rater has evidence for. |
| `/ET:P` | Optional. Entity type: A academic, P public body, N nonprofit or health system. Companies omit it. |
| `/HJ:US` | The home jurisdiction as a two-letter ISO country code. Always include it, so readers know whose perspective GF, OC and TT use. |
| `/RM:O` | The rating mode: O outside-in (public evidence only, so anyone can recheck every score) or I inside-out (some scores may rest on the organization’s own records). Always include it. |

A vector carries scores but not evidence. The rating of record is the vector together with its assessment file, which contains the rationale and sources for each factor.

## What the assessment file holds

The assessment file shows how to check each rating; another rater should be able to trace every score back to its source. Use the [JSON assessment template](https://github.com/Ogavi-Cyber/ctvr/blob/main/templates/assessment-template.json), which includes a field for each part below, and fill it in as you rate, not afterward, so the attestation link stays clear.

| Part | What to record | Why it matters |
| --- | --- | --- |
| Organization and scope | Name, entity type and home jurisdiction; the products rated and why; one to three crown jewels. | Readers see what was rated and what was left out. |
| Who, when and how | The rater, any tie to the organization, the rating date and the rating mode (outside-in or inside-out). | A tie flags the rating as related-party, so it needs an independent second rating before publication. The date and mode show how current the rating is and what evidence it could use. |
| Home-jurisdiction test | Each jurisdiction checked, the criteria it meets (trade restrictions, documented state collection, compelled cooperation), the evidence and a confidence. For US organizations, the date the 15 CFR 791.4 list was checked. | GF, OC and TT depend on the test, and the lists behind it change. |
| Factor scores | For each factor: the score (0 to 4, or X when the evidence cannot settle it), a confidence (H, M or L), a one-sentence rationale and the evidence. Organization-level factors are recorded once; UC, TK, IV, PP, RB and EX for each product. | The rationale says why the score is this level and not the next. Each X widens the range the calculator reports. |
| Evidence entries | For each piece of evidence: the claim it supports, the source, a link and the date. | Anyone can recheck an outside-in rating from public sources alone. |
| Attested floors | Each floor claimed (EXP or DEF), with its confidence and evidence. The scorer applies automatic floors itself. | An attested floor stands only on explicit evidence. |
| Likely approaches and recent events | The collection methods that fit the crown jewels, and dated events such as contract awards, launches, funding rounds or trusted-list additions. | They feed the report, and a recent event such as a contract award can open a 90-day heightened-attention window. |

Leave out anything CTVR never records: vulnerabilities, missing controls, the organization’s own exposed hosts, and scores or judgments about individuals. An outside-in file holds public evidence only so it can travel with the rating. An inside-out file may cite the organization’s own records, so it stays with the organization; a shared inside-out rating says which scores rest on internal evidence. Use these distinctions to decide which evidence and scores belong in each file.
