# Common Target Value Rating (CTVR)

An open method for rating how valuable an organization and its products are to adversaries: foreign intelligence services, criminals and hacktivists, and state actors preparing disruption.

CTVR rates attractiveness, including how reachable a target is by design, never security weaknesses. It relies on public evidence by default and never scores people. A rating gives three scores from 0 to 10, a class from A (Strategic) to D (Baseline), and a vector string anyone can recheck.

- **Introduction:** [ctvr.org](https://ctvr.org)
- **Method documentation:** [docs.ctvr.org](https://docs.ctvr.org)
- **Calculator:** [calculator.ctvr.org](https://calculator.ctvr.org)

CTVR 0.6 is a public draft, open for comment. [Comment and contribute](documentation/comment-and-contribute.md) explains how.

## What's in this repository

| Folder | What it holds | Published at |
|---|---|---|
| `documentation/` | The methodology, one page per topic. Synced with GitBook. | docs.ctvr.org |
| `calculator/` | The browser calculator: source, build script and the built page. | calculator.ctvr.org |
| `model/` | The model data (factors, weights, lenses, floors, classes) and the calibration cases. | |
| `scorer/` | A command-line scorer: rates an assessment file, decodes a vector, or compares two raters' vectors. | |
| `templates/` | Report and assessment templates, an example assessment, and the Crown Jewel Worksheet. | |

The calculator and the scorer read the same model data, `model/tvr-model.json`, so they always agree. After changing the model or the calculator source, rebuild the page:

```bash
python3 calculator/build.py
```

Pushing to `main` deploys `calculator/site/` to GitHub Pages. Edits to `documentation/` sync to GitBook, and edits made in GitBook come back here as commits.

## Licensing

- **Method** (documentation, model data, calibration cases): CC BY-SA 4.0
- **Templates** (report and assessment templates, Crown Jewel Worksheet): CC0 1.0
- **Code** (calculator, scorer): AGPL-3.0-or-later, or a commercial license from Ogavi Holdings LLC
- **Names:** CTVR™ and Common Target Value Rating™ are trademarks of Ogavi Holdings LLC. See [TRADEMARKS.md](TRADEMARKS.md).

[LICENSE.md](LICENSE.md) says which license covers which file.

## Comment and contribute

[Comment and contribute](documentation/comment-and-contribute.md) explains where to comment and what makes a useful comment. [CONTRIBUTING.md](CONTRIBUTING.md) has the full rules, and [SECURITY.md](SECURITY.md) covers security flaws in the tools. Text, cases and code are considered for adoption only after their author accepts the [Contributor License Agreement](CLA.md), using the checkbox on each issue form. Pull requests are limited to project collaborators for now.

Official CTVR method material and published ratings come only from ctvr.org. CTVR is stewarded by Ogavi Holdings LLC.
