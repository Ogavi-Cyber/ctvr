# Scoring

The 17 factor scores are combined into three sub-scores from 0 to 10; each sub-score is raised to any applicable floor, and the class is determined by the highest of the three. The scorer and calculator perform this arithmetic; raters never compute by hand.

## The weighted base

Each sub-score starts with a weighted base: Each factor is converted to a 0-to-10 value, multiplied by its weight, and then summed. The weights below sum to 1.0 for each sub-score. A dash means the factor does not count toward that sub-score.

$$
\text{base} = 10 \times \sum_{f} w_f \cdot \frac{\text{score}_f}{4}
$$

| Factor | ETV base weight | CTV weight | DTV weight |
| --- | --- | --- | --- |
| NC National Consequence | 0.14 | - | 0.28 |
| IC Industry Concentration | 0.03 | 0.08 | 0.14 |
| UC User Consequence | - | 0.12 | - |
| TK Technology and Know-How | 0.15 | - | - |
| XC Export Control and Defense Nexus | 0.12 | - | - |
| IV Intelligence Value of Holdings | 0.14 | - | - |
| ST State Targeting History | 0.10 | - | 0.09 |
| MV Monetization Value | - | 0.18 | - |
| DP Disruption Pressure | - | 0.17 | 0.23 |
| CT Criminal and Hacktivist Targeting History | - | 0.12 | - |
| PP Privileged Position | 0.12 | 0.10 | 0.09 |
| RB Reach Breadth | 0.04 | 0.08 | 0.09 |
| GF Geopolitical Footprint | 0.07 | - | - |
| OC Ownership and Capital | 0.03 | - | - |
| TT Technology Transfer and Partnerships | 0.06 | - | - |
| PV Profile and Symbolic Value | - | 0.07 | 0.08 |
| EX Exposure by Design | - | 0.08 | - |

## Espionage Target Value (ETV): the strongest-lens method

An intelligence service needs only one good reason to target an organization. So ETV is built mostly on the organization's single strongest reason, called its lens, with the weighted base adding the remaining reasons.

$$
\text{ETV} = 0.6 \times \text{strongest lens} + 0.4 \times \text{base}
$$

| Lens | Factors | What it captures |
| --- | --- | --- |
| Technology | TK, XC | Technology, know-how and controlled items a state wants. |
| Intelligence holdings | IV, ST | Data and access an intelligence service wants, and evidence it is already trying. |
| Consequence | NC, IC | National importance and how hard the organization is to replace. |
| Leverage | PP, RB | A privileged position inside many other organizations. |

Each lens is the average of its two factors on a 0-to-10 scale. Geopolitical Exposure (GF, OC, TT) counts only in the base: it makes an organization easier to reach, not more valuable.

**Why this design:** A simple average lets size dominate, so a 40-person defense-technology startup would score far below that of a large retailer. With the strongest lens, a small specialist with frontier technology scores highly on its merits.

**Why intelligence holdings need no extra weight:** IV and ST already form a lens that amplifies them. For example, a fictional global collaboration platform with IV 4 and ST 4 reaches ETV 8.6, Class A on espionage alone. With ST 3 (no documented targeting yet), it scores 7.8, high Class B. Documented targeting is what tips it into A, which matches expert judgment. Raising the IV and ST weights as well would count them twice.

**Why Public Profile is left out of ETV:** Fame gets an organization noticed and approached, but intelligence services choose targets based on what they can gain, and they deliberately seek obscure suppliers. In testing, giving PV a small ETV weight (0.03) moved espionage scores by at most 0.1 and changed no class. Visibility's espionage side is instead handled by the heightened-attention window and by ST when a state's interest is documented.

## Criminal Target Value (CTV)

$$
\text{CTV} = 0.7 \times \text{base} + 0.3 \times \text{peak}
$$

The peak is the highest single CTV factor on a 0-to-10 scale, including PV and EX. Criminals and hacktivists are opportunistic: one standout property, such as large payment flows, high notoriety, or an internet-facing deployment at many customers, attracts them even when the rest is ordinary.

**Why Exposure by Design (EX) can set the peak:** In testing, giving EX only a base weight moved criminal scores by at most 0.3 and changed no class. Letting it set the peak moved each matched product that is internet-facing at many customers up one class, which matches how mass-exploitation and extortion campaigns choose targets, and changed no other worked example or pilot rating. EX stays out of ETV: there it moved a defense consultancy to the wrong class, because states use exposed systems as a path to other targets, which PP and RB already cover.

## Disruption Target Value (DTV)

$$
\text{DTV} = 0.8 \times \text{base} + 0.2 \times \text{peak}_{\,NC,\,DP,\,PV}
$$

The peak uses only National Consequence (NC), Disruption Pressure (DP), and Profile and Symbolic Value (PV), because a state preparing disruption seeks either real damage or a symbolic effect. DTV counts toward the class for every organization, because many organizations that would harm the public if disrupted are not formally designated as critical infrastructure. The lighter peak prevents a single high score from making every regional operator Strategic.

**Why PV can set the peak:** With PV only in the weighted base, a small but widely known organization, such as a national news outlet or a county election office, remained a class below where experts would place it. Letting PV set the peak moved those cases to their expected class and did not change any other case.

## Floors

A floor is a minimum score that applies when a decisive fact is present. It prevents one overriding fact from being averaged away.

| Floor | Applies when | Minimum |
| --- | --- | --- |
| EXP Export-control target | Attested: products are named in or classified under advanced-technology or country-specific export controls, or are on a military list, under the home jurisdiction's regime or a multilateral list it implements. A product class controlled by the regulation's own definition may be attested at Medium confidence. | ETV 7.0 |
| DEF Defense or intelligence contractor | Attested: prime or major subcontractor on defense or intelligence programs, per public award data, or in an inside-out rating the organization’s contract records. | ETV 6.0 |
| SAV Documented state targeting | Automatic when ST is 3 or more. | ETV 6.0 |
| PRV Privileged channel at scale | Automatic when PP is 3 or more and RB is 2 or more. | ETV, CTV, DTV 6.0 |
| CIS Critical-infrastructure chokepoint | Automatic when NC is 3 or more, and IC is 4. On a product, only when NC and IC are scored for that product. | ETV, CTV, DTV 6.0 |
| LSF Life-safety at scale | Automatic when DP is 4 and UC is 3 or more. | CTV, DTV 6.0 |

Attested floors require the rater to cite explicit evidence: public evidence in an outside-in rating. Automatic floors are applied by the scorer.

An inside-out rating may also attest to a floor from the organization’s own records, such as export classifications, licenses, or contracts, under three conditions:

- **Point to the record; do not copy it.** Name the record, its owner (trade compliance, contracts, or the security officer), and its date. Never copy export-controlled technical data, contract details, or anything classified; for classified work, the security officer confirms yes or no.
- **Have it confirmed.** Either the second rater or the record’s owner confirms the attestation.
- **Say so when shared.** If the rating is ever shared, it indicates which floors are based on internal records.

## Classes

| Class | Highest of ETV, CTV, DTV | What it means |
| --- | --- | --- |
| A - Strategic | 8.0 or more | A priority target for capable state services and organized crime. Expect persistent, well-resourced attempts, including insider recruitment and supply-chain attacks. |
| B - High | 6.0 to 7.9 | A likely target of targeted campaigns as well as opportunistic ones. |
| C - Elevated | 4.0 to 5.9 | Attractive to opportunistic criminals and hacktivists, and to state actors as a stepping stone or for a specific asset. |
| D - Baseline | Under 4.0 | Mainly faces opportunistic, untargeted threats. |

An organization's sub-scores are the highest of its own and any rated product's, because adversaries target the most valuable asset.

## Unknowns, ranges and sensitivity

- **X (unknown)** counts as 2 toward the headline score. The scorer also recomputes with every X set to 0 and to 4, and shows that range so readers see how much the gaps could matter.
- **Sensitivity** moves each low-, medium-, or unknown-confidence factor up or down by one point and reports whether any such move would change the class. "Class stable" means the result does not hinge on a single judgment call. If it is not stable, the report names the factor so a rater can look for better evidence.
- **Rounding:** sub-scores are rounded to one decimal place, with halves rounded up, and the class is set from the rounded scores.
