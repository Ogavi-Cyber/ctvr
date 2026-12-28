# Contributing to CTVR

CTVR is a public draft, and comments are welcome. This file holds the full rules. For a short guide written for readers, see [Comment and contribute](documentation/comment-and-contribute.md) on the docs site.

## Where things are

| Place | What it holds |
| --- | --- |
| `documentation/` | The methodology, one page per topic, published at docs.ctvr.org |
| `model/` | The model data (factors, weights, lenses, floors, classes) and the calibration cases |
| `calculator/` and `scorer/` | The reference tools |
| `templates/` | Report and assessment templates and the Crown Jewel Worksheet |
| Issues | Method comments, calibration cases, tool bugs and wording fixes, each with its own form |
| Discussions | Questions and ideas that aren't yet proposals |
| [SECURITY.md](SECURITY.md) | How to report a security flaw in the tools privately |

## Ways to take part

1. **Comment.** Open an issue and choose the form that fits. Name the section, factor or tool, say what should change, and give the reason.
2. **Discuss.** Use Discussions for questions, and for ideas you want to test before proposing them.
3. **Propose a change.** Put your replacement wording, case or fix in the issue form. Pull requests are limited to project collaborators for now.

## Rules for everything you post

- **Follow the rater rules.** Post no personal data about individuals, and never treat nationality, ethnicity or a name as evidence. Post no security weaknesses in any organization's products or systems, and no leaked or improperly obtained material.
- **Don't rate named organizations.** Describe calibration cases without naming the organization.
- **Back scoring changes with evidence.** A proposed change to weights, anchors or factors needs calibration evidence: which worked examples move, and why the result is closer to expert judgment.
- **Say when you used AI tools.** If an AI tool drafted or changed text, code or a calibration case you submit, name the tool and say what it did in the form. You stay responsible for what you submit: check its facts and sources yourself, and cite the original sources, not the AI tool.

Posts that break these rules are removed.

## The Contributor License Agreement

Text, cases and code are considered for adoption only after their author accepts the Contributor License Agreement in [CLA.md](CLA.md). You keep ownership of what you submit.

- **Issue forms:** each form has a required box to tick. That is how you accept.
- **Replies and Discussions:** there is no box to tick, so these are treated as feedback. To have your wording, case or code considered, submit it through an issue form.
- **Pull requests:** only project collaborators can open them for now.
- **Large contributions:** ask in Discussions before you write a new section, a set of cases or a substantial piece of code. These may be held while the terms for them are confirmed.

If you contribute as part of your job, make sure your employer allows it. If you need an agreement in your employer's name, email [contact@ctvr.org](mailto:contact@ctvr.org) before you submit.

## Licenses

Method contributions are distributed under CC BY-SA 4.0 and template contributions under CC0 1.0. Code contributions are distributed under AGPL-3.0-or-later and under the commercial license available through ctvr.org. [LICENSE.md](LICENSE.md) says which license covers which file.

## How comments are handled

Each public version opens a 90-day comment window with a set end date. When it closes, every comment gets a published answer: accepted, accepted with changes, or declined with the reason. Accepted changes ship together in one revision.

Official CTVR method material comes only from ctvr.org.
