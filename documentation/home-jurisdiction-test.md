# The home-jurisdiction test

CTVR maintains no list of adversary countries because one country’s adversary is another’s ally. Instead, three geopolitical factors (GF, OC and TT) are assessed based on the rated organization’s home jurisdiction, using a three-question test that anyone can apply and verify.

## Why the perspective follows the organization

The home jurisdiction is the country where the organization is headquartered or the country a public body serves. The rater’s own country never matters. So a US rater and a German rater looking at a Dutch company both apply the Netherlands’ point of view, and their ratings converge.

The home jurisdiction is recorded in every rating and appears at the end of the vector, for example, HJ:US. A reader can always see whose perspective the geopolitical factors reflect.

## The three questions

A jurisdiction is “of concern” to the rated organization if any one of the questions in the table below is true.

| Code | Question | Counts as yes when | Where to look | Confidence |
| --- | --- | --- | --- | --- |
| T | Does the home country restrict trade with it? | It is on the home country's sanctions lists, in a restricted export-control country grouping, or its state entities are on the home country's entity or end-user lists. | The home country's sanctions and export-control publications. | High |
| C | Has an official source attributed collection or theft against the home country or this sector to its government? | A government advisory, indictment, court record, or security-service report names that government’s espionage, theft, or cyber operations against the home country or the organization's sector. | Government advisories, indictments, security-service annual reports (for example, Germany's BfV, the UK's MI5, the Netherlands' AIVD). | Medium with one official source, High with two or more. Press reports alone: Low. |
| L | Does a law there require organizations or people to assist intelligence work? | A statute requires organizations or citizens to support or cooperate with state intelligence activities (for example, China’s 2017 National Intelligence Law). | The statute itself, or an official or legal analysis of it. | High |

## How to apply it

1. **List the jurisdictions.** Every country where the organization has revenue, facilities, staff, suppliers, investors, or technology partners. Filings, websites, and press releases usually show these.
2. **Answer the three questions for each jurisdiction.** Any one yes makes that jurisdiction of concern for this organization.
3. **Handle uncertainty.** If no criterion is clearly met but one may be, score the lower anchor and mark the factor as Low confidence. The sensitivity check then shows whether that uncertainty could change the class.
4. **Record the result** in a table in the report: jurisdiction, criteria met (T, C, L, or none), evidence, and confidence. Keep rows where nothing was met; they show the rater checked.
5. **Score GF, OC, and TT** using the anchors, now that "of concern" has a clear meaning.

## Presets

When a home country publishes its own list of foreign adversaries, CTVR can use it as a preset. For US organizations, the preset is the Commerce Department’s foreign adversaries list, [15 CFR 791.4](https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-E/part-791/subpart-A/section-791.4). As last amended on 6 December 2024, the list names six: China (including Hong Kong and Macau), Cuba, Iran, North Korea, Russia, and Venezuelan politician Nicolás Maduro (the Maduro regime).

- For US organizations, these six are the starting point. Confirm the list is current on the assessment date.
- Add any other jurisdiction only through the three questions, with cited evidence.
- The calculator's home-jurisdiction selector shows the list in a helper window when United States is chosen, and the three questions for any other country.

Other countries' presets can be added as they are reviewed. Until then, the three questions apply universally.

## Why it is designed this way

- **It works for any country** without CTVR maintaining or defending a political list.
- **Every judgment traces to evidence** anyone can check: a sanctions list, an official attribution, or a statute.
- **It treats allies honestly.** DCSA reports that allies collect too. Question C can make an allied jurisdiction a concern for one sector when an official source documents it, without labeling the whole country an adversary.
- **It never touches people.** The test focuses on the jurisdictions tied to an organization's money, operations, and partners. A person's nationality is never evidence of anything.
