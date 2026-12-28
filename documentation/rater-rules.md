# Rater rules

These rules keep CTVR fair, safe to share, and reproducible. A rating that violates any of them is not a CTVR rating.

1. **Passive evidence, public by default.** Filings, official advisories and counterintelligence publications, regulations, reputable press, product documentation, and passive search-engine data. No scanning, probing, pretextual contact with staff, or leaked material. Another rater must be able to retrace every score. In an inside-out rating, the organization’s own records may also be used: cite each by name, owner, and date without copying it, so a second rater with access can retrace the score.
2. **Attractiveness, never weakness.** Never record vulnerabilities, control gaps, or misconfigurations. Score Exposure by Design (EX) based on how a product is built for deployment, not on an inventory of the organization's own exposed systems. When a product is exploited in the wild, record only that fact and its date.
3. **Organizations, not people.** Never score individuals, and never treat nationality, ethnicity, citizenship, or a name as evidence of anything.
4. **Disclose relationships.** A rater with any tie to the organization (employer, customer, investor, vendor) must disclose it. The rating is then flagged as related-party and requires an independent second rating before it is published.
5. **Use neutral language.** Describe the target value. Do not call an organization negligent, compromised, or "a security risk". For PV, record observable attention, not whether a controversy is justified or which side is right.
6. **Unknown is allowed.** Mark X rather than guess. The range shows what the gap could indicate.

## Confidence levels

| Level | When to use it |
| --- | --- |
| H - High | Settled by a government record, an official counterintelligence product, or the organization's own filings; specific and current (within about two years for status facts). |
| M - Medium | Credible, reputable reporting; a primary source that is vague or dated; a floor attested by regulatory definition. |
| L - Low | Estimates, run rates, unattributed exploitation, inference from adjacent facts, or a single thin source. |

## Never evidence

- Nationality, ethnicity, citizenship, accent, or names of employees, founders, applicants, or executives.
- Vulnerabilities, misconfigurations, missing controls, or a list of the organization's own exposed hosts, or services. EX scores how a product is designed to be deployed, not what is exposed today.
- Leaked, stolen or improperly obtained documents, or anything behind authentication that the rater was not given.
- Rumors, anonymous forum posts, or uncorroborated claims.

## Special evidence rules

- **Unattributed exploitation:** When an organization's product was exploited in the wild with no publicly identified attacker, ST and CT each score 2 at Low confidence.
- **Illicit procurement:** Documented state-directed smuggling or illicit procurement of the organization's products counts as ST 3. A hacktivist claim reported by a reputable security firm or outlet counts toward CT and PV; an official attribution to a state counts as ST.
- **Collectors include allies** seeking to circumvent export controls (DCSA). That informs XC and ST reasoning, never scores people.
