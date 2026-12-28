# Reading and using a rating

A rating is useful when it changes what an organization does. The class sets the level of protection effort that is proportionate, the driver indicates which adversary to plan for first, and the crown jewels indicate where to focus. The mappings below are recommendations, not obligations.

## What a CTVR report contains

1. **Headline:** Class, the three sub-scores (with ranges if any factor is X), the driver and strongest espionage lens, floors applied, confidence, sensitivity, the mode, and the vector.
2. **Home jurisdiction and jurisdictions reviewed:** The table from the home-jurisdiction test.
3. **Crown jewels:** The one to three assets that drive the score.
4. **Products:** Sub-scores and class for each rated product.
5. **Likely approaches:** How collectors typically approach organizations in this technology category, based on official sources (DCSA, FBI, NCSC). These describe patterns, not specific people.
6. **Factor table:** Score, confidence, rationale and source links for all 17 factors.
7. **Cross-check and open questions:** What a second rater or the sensitivity check found, and what evidence would resolve any uncertain factor.
8. **Implications:** The program tiers and product baselines below, adjusted by the driver.
9. **Flags:** Related-party ratings and heightened-attention windows.

## How to read the three scores together

Take an organization rated outside-in (RM:O) with ETV 6.2 (range 5.4 to 7.0), CTV 5.8, and DTV 3.9. It is Class B, driven by espionage. Its criminal score sits just under the Class B line, and its ETV range crosses that line. Each point below explains one of these readings.

- **The class** answers "how seriously?" It is set by the single highest sub-score because one strong reason is enough for an adversary.
- **The driver** answers "Against whom?" An ETV-driven Class B requires different controls than a CTV-driven Class B.
- **The other two scores** still matter. A Class B organization with a CTV of 5.8 is close to needing criminal-threat controls at the Class B level.
- **A range** (for example, 6.2, with a range of 5.4 to 7.0) indicates that some factors are X. If the range crosses a class boundary, additional evidence could change the class.
- **The mode** answers “who can check it?” With RM:O, anyone can recheck every score using public evidence. With RM:I, some scores may rely on the organization’s own records, so an inside-out and an outside-in rating of the same organization can differ in evidence, not in judgment.

## Program tiers by class

| Class | Insider-risk program (NCSC nine elements) | Travel policy | Partner due diligence |
| --- | --- | --- | --- |
| A | All nine, with a senior official, user activity monitoring, and red-team exercises | Clean devices for all travel to jurisdictions of concern; pre-trip and post-trip briefings | Full ownership chain to the ultimate owner, sanctions, military ties, IP accumulation |
| B | Dedicated program, cross-functional team, crown-jewel focus | Clean devices for high-risk destinations; briefings for key staff | Ownership, sanctions and military ties for all partners with access |
| C | Policy, reporting channel, role-based risk assessment | Travel policy and device guidance | Basic identity and sanctions checks |
| D | Security culture and awareness | General guidance | Sanctions screening for investors |

## Product security baselines by class

The class sets the minimum security level that a product’s security posture should meet.

| Class | Baseline |
| --- | --- |
| A - Strategic | Independent penetration test twice a year plus red-team exercise; code signing in a hardware security module (HSM) with two-person control; build provenance at Supply-chain Levels for Software Artifacts (SLSA) Level 3; counterintelligence awareness for engineering; IEC 62443 security level (SL) 3 to 4 for OT products. |
| B - High | Annual independent penetration test; HSM-backed signing; SLSA Level 2 to 3; published software bill of materials (SBOM) and Vulnerability Exploitability eXchange (VEX) data; monitoring for targeted threats; IEC 62443 SL 3 for OT products. |
| C - Elevated | Annual penetration test for privileged or internet-facing products; SBOM; signed updates verified on install; IEC 62443 SL 2. |
| D - Baseline | National Institute of Standards and Technology (NIST) Secure Software Development Framework (SSDF) core practices; vulnerability disclosure policy; patch timelines; IEC 62443 SL 1 to 2 where applicable. |

## Tilt by the driver

The class determines how much protection effort is proportionate; the driver indicates where to spend it first. Each sub-score represents a different adversary with its own aims and methods, so an organization adds the controls below for its driver on top of the program tiers and baselines above. If a second sub-score is close behind, its controls are worth adding as well.

- **ETV-driven:** Insider-risk controls, long-dwell detection, source-code access controls, export compliance, travel and elicitation briefings, and partner due diligence.
- **CTV-driven:** Immutable backups, tested recovery times, payment-verification controls against business email compromise, and data minimization; with PV 3 or more, DDoS protection, leak-response and public-communications plans.
- **DTV-driven:** Segmentation of operational systems, manual fallback for essential services, OT monitoring, crisis exercises with government partners, supplier access controls; with PV 3 or more, plans for hack-and-leak and influence operations timed to symbolic dates.

## Mitigations by area, sized to the class

Drawn from the NCSC *Secure Innovation* guidance and DCSA’s most-reported collection methods. Class D covers the basics; Class C adds the middle column; Classes B and A apply all three, and Class A adds red-team exercises and a senior accountable official.

| Area | Basics (all classes) | Class C and above | Class B and A |
| --- | --- | --- | --- |
| Environment | Identify crown jewels; MFA; patching; offline backups | Access restricted to need; removable-media policy | Monitoring for large downloads and unusual access; tested incident plan with national-authority contacts |
| Products | Secure by design and default; IP register | Signed updates; SBOM | HSM-backed signing; build provenance; red-team of the update channel |
| Partnerships | Sanctions screening; NDAs | Due diligence on investors, suppliers and collaborators | Ownership chain to the ultimate owner; data-sharing limits until deals close; foreign-investment screening review |
| Growth and travel | Travel guidance; export-control awareness | Travel policy; pre-trip and post-trip reporting | Clean devices; briefings; research on local national-security laws |
| People | Security culture; reporting channel | Pre-employment screening sized to role; role-based risk assessment; a reporting rule for unsolicited expert, consulting and job approaches to crown-jewel staff | Insider program per NCSC's nine elements; extra support for high-risk roles |

## Insider-risk scorecards and workforce tools

CTVR is an organization-level input. It never becomes a score for a person.

- **Scorecards:** For Class A or B, employees with access to the named crown jewels warrant one additional level of scrutiny in the scorecard's access or target-value factor. For Class A, faster response times for elevated cases are proportionate.
- **Workforce risk tools:** Class and crown jewels provide the context layer. A role's exposure is determined by the organization's target value and the role's access to crown jewels, keeping role tiers comparable across organizations of different sizes.
- **Never attribute** the geopolitical factors (GF, OC, TT) to individuals.

## Vulnerability triage (PSIRT)

Attractive targets tend to have functional exploits developed sooner. In a triage model that distinguishes severity (the impact of the flaw) from urgency (the need for immediate action), the CTVR rating informs urgency. It does not alter severity, and no vulnerability information is fed back into the rating.

- **Urgency rule:** A private, reproducible proof of concept targeting a named crown jewel with EX 3 or 4 in an organization rated Class A or B raises the urgency level by one. Treat it as if a public exploit were expected soon. It does not reach the highest level, which remains reserved for active exploitation and statutory deadlines.
- **Driver:** When CTV drives the class, widespread exploitation should be expected soon after public disclosure. Accordingly, deploy mitigations or workarounds before issuing the advisory. When ETV drives it, anticipate quiet, targeted use; maintain a strict embargo and monitor for signs of exploitation affecting sensitive customers. When DTV drives it, anticipate disruption or sabotage rather than theft. Before disclosure, prepare guidance that enables customers to continue operating safely without the affected function, such as isolating it, disabling remote access, or operating manually. Coordinate the advisory with the national computer emergency response team (CERT) or sector Information Sharing and Analysis Center (ISAC).
- **Raise only.** A Class C or D rating does not indicate that a flaw will remain unexploited, and an unrated product receives no adjustment.

For example, Northwind Remote Tools (fictional, Class B) receives a private report of an authentication bypass in its remote management console, a designated crown jewel with EX 4, and a standard patch is feasible. The rule advances the fix from the next patch cycle to an expedited release, with mitigation implemented first. The same flaw in its billing portal (EX 2) receives no adjustment.

## Heightened-attention window

Collectors monitor public announcements. The Defense Counterintelligence and Security Agency (DCSA) reported more than 23 million port scans targeting a single contractor following a contract announcement. For 90 days after a public contract award, launch, trusted-list addition, funding round, or a period of sustained national news coverage (such as a public dispute with a government or a viral controversy), increase monitoring and briefing priority. The classification remains unchanged.
