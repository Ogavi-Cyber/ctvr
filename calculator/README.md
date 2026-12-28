# CTVR calculator

A single-page calculator for the Common Target Value Rating. It runs entirely in the browser: nothing you enter leaves your device.

- `src/template.html`: page layout and styles
- `src/calc.js`: scoring logic and interface
- `build.py`: embeds the model data and calibration cases from `model/` and writes `site/index.html`
- `site/index.html`: the built page that GitHub Pages serves at calculator.ctvr.org

Rebuild after changing the source or the model:

```bash
python3 calculator/build.py
```

Copyright 2026 Ogavi Holdings LLC. The calculator code is licensed under AGPL-3.0-or-later, or under a commercial license from Ogavi Holdings LLC. The model data embedded in the page is CC BY-SA 4.0. See [LICENSE.md](../LICENSE.md).
