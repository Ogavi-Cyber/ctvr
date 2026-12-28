# <Organization>: Common Target Value Rating

<!-- Template: to the extent possible under law, Ogavi Holdings LLC has waived all copyright in this template (CC0 1.0), so reports made from it carry no license obligations and belong to whoever prepares them. CTVR(TM) and Common Target Value Rating(TM) are trademarks of Ogavi Holdings LLC: describe ratings as your own, never as official or certified. -->
<!-- Replace every <placeholder>. Keep language neutral: describe target value, never weakness. Exposure by Design (EX) is target value: record how a product is built to be reached, never its open vulnerabilities or exposed hosts. Never name or score individuals. Numbers come from the CTVR calculator or scorer/tvr_score.py, never hand calculation. The order puts the decision first and the evidence last. -->

| Field | Entry |
|---|---|
| Organization | <Legal name> (parent: <parent or none>) |
| As of | <YYYY-MM-DD> |
| Method | CTVR v0.6 |
| Mode | <Outside-in (public evidence only) or Inside-out (includes evidence from the organization)> |
| Entity type | <Company, academic, public body or nonprofit> |
| Home jurisdiction | <Country, ISO code> |
| Package | <Snapshot, Standard, Program design, portfolio, or independent rating> |
| Raters | <Rater 1>; second rater <name or "not yet"> |
| Relationship disclosure | <None, or the rater's tie to the organization> |
| Distribution | <Confidential to the organization, or public> |

## 1. Summary at a glance

**<Organization> is a Class <A/B/C/D> (<Strategic/High/Elevated/Baseline>) target, driven by <espionage/criminal/disruption> value (<outside-in or inside-out> rating).**

<Chart: the three scores as horizontal bars against class bands at 4, 6 and 8, the driver in the accent colour.>

| Measure | Result | What it means |
|---|---|---|
| Class | <B (High)> | <class meaning from Scoring: Classes> |
| Espionage Target Value (ETV) | <x.x> | Value to foreign intelligence services and state-backed competitors |
| Criminal Target Value (CTV) | <x.x> | Value to criminals and hacktivists |
| Disruption Target Value (DTV) | <x.x> | Value to a state preparing disruption or a symbolic attack |
| Driver and strongest lens | <ETV, through Technology> | Which adversary to plan for first |
| Floors applied | <list or none> | Decisive facts that set a minimum |
| Confidence | <High, Medium or Low> | How firm the evidence is |
| Sensitivity | <Class stable, or the one-point change that moves it> | Whether the class hangs on one judgment call |
| Vector | `<CTVR:0.6/.../PV:x/EX:x/HJ:XX/RM:O or RM:I>` | Lets anyone recompute the scores. With RM:I, some scores rest on the organization's own records |

### What this means

<Three plain sentences: who is most likely to come after the organization, what they want, and the single most important step in the next 90 days.>

## 2. Crown jewels and likely approaches

<One to three crown jewels.>

| Crown jewel | Why it drives the rating | Who and what can reach it |
|---|---|---|
| <Product, or a system behind the products such as the build, update or support system> | <Factor and reason> | <Roles, systems, partners> |

| Approach | Why it fits this organization | Source |
|---|---|---|
| <Approach as described in the source> | <Category and driver> | <DCSA, FBI or NCSC> |

<Heightened-attention window, if open: event, date, and the date it closes (90 days).>

## 3. What to do

| Area | Recommended at Class <X> | In place today? |
|---|---|---|
| Insider-risk program | <tier from Reading and using a rating: Program tiers by class> | <Yes, partly, no, unknown> |
| Travel policy | | |
| Partner due diligence | | |
| Product security baseline | | |
| Vulnerability triage (PSIRT) | <Raise urgency one level for a private, reproducible proof of concept against a named crown jewel with EX 3 or 4; Class A or B only> | |

Added for the driver: <ETV, CTV or DTV tilt from Reading and using a rating: Tilt by the driver; PV 3+ and EX 4 additions where relevant>.

First 90 days:
1. <Action tied to a crown jewel>
2. <Action>
3. <Action>

## 4. Products and jurisdictions

| Product | ETV | CTV | DTV | Class | Floors | Exposure (EX) | What drives it |
|---|---|---|---|---|---|---|---|
| <Product> | | | | | | <0-4> | |

Home jurisdiction: <Country>. Tests: T trade restrictions, C official attribution of state collection, L compelled cooperation; for US organizations start from 15 CFR 791.4 and confirm it is current.

| Jurisdiction | Tie to the organization | Tests met | Evidence | Confidence |
|---|---|---|---|---|
| <Country> | <Revenue, facility, supplier, investor or partner> | <T, C, L, home list, or none> | [source](url) | <H/M/L> |

## 5. Factor detail

| Factor | Score | Confidence | Rationale | Sources |
|---|---|---|---|---|
| NC National Consequence | | | | |
| IC Industry Concentration | | | | |
| UC User Consequence | | | | |
| TK Technology and Know-How | | | | |
| XC Export Control and Defense Nexus | | | | |
| IV Intelligence Value of Holdings | | | | |
| ST State Targeting History | | | | |
| MV Monetization Value | | | | |
| DP Disruption Pressure | | | | |
| CT Criminal and Hacktivist Targeting History | | | | |
| PP Privileged Position | | | | |
| RB Reach Breadth | | | | |
| GF Geopolitical Footprint | | | | |
| OC Ownership and Capital | | | | |
| TT Technology Transfer and Partnerships | | | | |
| PV Profile and Symbolic Value | | | | |
| EX Exposure by Design (per product: highest shown) | | | | |

Attested floors: <EXP and DEF with cited evidence, or none; if this report is shared, say which floors rest on internal records>.

## 6. Cross-check and keeping it current

| Check | Result |
|---|---|
| Second rater | <Same class? n of 17 within one point; gaps of 2+ resolved> |
| Sensitivity | <Class stable, or the one-point change that moves it> |
| Score range | <If any factor is X> |
| Open questions | <Evidence that would settle an uncertain factor> |

- Re-rate by: <as-of date + 1 year>, or sooner if a re-rate trigger fires.
- Heightened-attention window: <event and close date, or none>.
- Related-party flag: <if any>.

## About this rating

This rating uses the Common Target Value Rating (CTVR), an open method for rating how valuable an organization and its products are to adversaries. It rates attractiveness, including how reachable products are by design, never weakness, from <public evidence only / public evidence plus information the organization provided>. It does not assess security controls and is not an audit or certification. Official CTVR method material comes only from ctvr.org.
