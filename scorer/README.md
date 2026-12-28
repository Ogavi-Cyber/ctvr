# CTVR scorer

A command-line scorer for the Common Target Value Rating. It reads the model from `model/tvr-model.json`, the same file the calculator uses, so both always give the same result. It needs Python 3.9 or later and no other packages.

Rate an assessment file (see `templates/assessment-template.json` and the filled-in `templates/example-assessment.json`):

```bash
python3 scorer/tvr_score.py templates/example-assessment.json
python3 scorer/tvr_score.py templates/example-assessment.json --format json
```

Decode and score a vector string:

```bash
python3 scorer/tvr_score.py --vector "CTVR:0.6/NC:2/IC:2/UC:1/TK:1/XC:1/IV:2/ST:2/MV:1/DP:2/CT:2/PP:4/RB:3/GF:0/OC:0/TT:0/PV:0/EX:4/HJ:US/RM:O"
```

Compare two raters' vectors and list the factors that differ by 2 or more:

```bash
python3 scorer/tvr_score.py --compare "CTVR:0.6/..." "CTVR:0.6/..."
```

The scorer reads CTVR 0.6 vectors only. Every vector ends with its rating mode: `RM:O` for outside-in or `RM:I` for inside-out. Vectors from earlier versions don't load; re-rate the organization under the current version.

Copyright 2026 Ogavi Holdings LLC. Licensed under AGPL-3.0-or-later, or under a commercial license from Ogavi Holdings LLC. See [LICENSE.md](../LICENSE.md).
