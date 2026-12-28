# Tools and templates

Every rating requires two items, a computation tool and an assessment file; the worksheet and report template are optional helpers.

| Item | What it does | Needed? | Workflow steps |
| --- | --- | --- | --- |
| [Calculator](https://calculator.ctvr.org) (web) or [scorer](https://github.com/Ogavi-Cyber/ctvr/tree/main/scorer) (Python) | Turns factor scores or a vector into sub-scores, floors, class, range and sensitivity; compares two raters’ vectors. | Yes, one of them | 4 Compute, 5 Second rater |
| [Assessment file](https://github.com/Ogavi-Cyber/ctvr/blob/main/templates/assessment-template.json) (JSON template) | Records the scope, jurisdictions, products and crown jewels, and for each factor its score, confidence, rationale, and evidence. With the vector, it is the rating of record. | Yes | 1 to 6 |
| [Crown Jewel Worksheet](https://github.com/Ogavi-Cyber/ctvr/blob/main/templates/crown-jewel-worksheet.xlsx) (spreadsheet) | Gathers the inside view from the people who know the products: facts about each candidate jewel, suggested answers, a draft vector, and a protection ranking. | Optional; recommended for inside-out ratings and Crown Jewel workshops | 1 to 3 |
| [Report template](https://github.com/Ogavi-Cyber/ctvr/blob/main/templates/report-template.md) | Lays out the report with the decision first and the evidence last. | Optional | 6 |

- **The methodology governs.** The tools implement it. When a tool and this methodology disagree, the methodology wins, and the tool is corrected.
- **Any tool may compute CTVR scores** if it exactly reproduces the calibration cases in the [worked examples](worked-examples.md). The CTVR calculator and scorer are the reference implementations, and each specifies the CTVR version it implements.
- **Helpers suggest; raters decide.** A suggested answer, such as one from the worksheet, is a starting point. The factor’s anchors determine the score, and the rater records the evidence supporting it.

An inside-out rating typically flows from the worksheet (facts, answers, and a draft vector) to the calculator (confidence, range, sensitivity, and compare mode) to the assessment file and report. An outside-in rating skips the worksheet. Each tool has its own instructions.
