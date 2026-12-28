# Worked examples

Twenty-seven fictional cases illustrate how the method performs across organization sizes, sectors, and entity types, including five matched pairs that differ only in Exposure by Design. Raters use these cases as a reasonableness check: A rating that places a local bakery above a water utility indicates that something has gone wrong.

## One rating, step by step

A fictional company with 40 employees sells remote management software that operates with administrator privileges across more than 10,000 organizations, primarily through managed service providers. Remote management software lets an IT team install updates and fix computers remotely, so it runs with full control on every computer it manages. A managed service provider is a company that runs IT for other businesses, such as dental offices, law firms and schools. The rater scored all 17 factors from public information only (an outside-in rating) and recorded them in this vector:

```
CTVR:0.6/NC:2/IC:2/UC:1/TK:1/XC:1/IV:2/ST:2/MV:1/DP:2/CT:2/PP:4/RB:3/GF:0/OC:0/TT:0/PV:0/EX:4/HJ:US/RM:O
```

Each pair is a factor code and its score (0-4). For example, PP:4 is the highest Privileged Position, and EX:4 means the product is built to be reached over the internet at many customers. HJ:US says the company’s home jurisdiction is the US, so the rating takes a US point of view, and RM:O says it used only public evidence. The scorer turns these scores into the results below.

1. **Lenses.** A spy service needs only one good reason to target an organization, so CTVR looks for the strongest of four reasons, called lenses: technology, intelligence holdings, consequence and leverage. Each lens averages two factor scores on a 0-to-10 scale, where a 4 counts as 10 and a 3 as 7.5. Leverage (PP 4, RB 3) averages 8.75. Technology scores 2.5, and intelligence holdings and consequence score 5.0 each. Leverage is the strongest lens. What makes this company valuable to a spy service is the access its software already has inside thousands of other organizations.
2. **ETV.** The espionage score takes 60% from the strongest lens and 40% from the base, a weighted average of all the factors that count toward espionage. Here, that is 0.6 × 8.75 plus 0.4 × a weighted base of 4.2, which gives 6.9 out of 10.
3. **CTV and DTV.** Criminals and hacktivists are drawn by one standout feature, so the criminal score (CTV) blends its own weighted base with the single highest criminal factor. The criminal formula gives 6.5, including the product’s Exposure by Design (EX 4: a remote-management product reachable at many customers). The disruption score (DTV), which shows how attractive the company is to a state preparing to cause damage, comes to 5.2.
4. **Floors.** Some facts are decisive enough to set a minimum score, called a floor, so that averaging cannot hide them. Administrator or update control over 1,000 or more organizations is one. PP 4 and RB 3 trigger the privileged-channel floor (PRV), which sets every score to at least 6.0. That lifts DTV from 5.2 to 6.0; the other two scores were already higher.
5. **Class.** The class comes from the highest of the three scores, so one strong reason is enough. The highest score is ETV 6.9, so the class is B (High), driven by espionage through leverage. Class B covers scores from 6.0 to 7.9 and means a likely target of targeted campaigns as well as opportunistic ones.

The reading: a small company is a Class B target because breaking into it opens thousands of other networks. Attackers want it less for its own data than for the master key its software holds to its customers’ computers: whoever controls its update channel can push their own code to every computer the software manages. Criminals and state actors already use remote-management tools as a way in (CISA advisory AA23-025A). Its program should focus on its update channel and on insider risk around it.

## Calibration cases

| Case (fictional) | PV | EX | ETV | CTV | DTV | Class | Driver | Strongest lens | Floors |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Frontier AI-chip leader | 4 | 3 | 9.3 | 8.3 | 8.7 | A | ETV | Technology | EXP, SAV, PRV, CIS |
| Global collaboration platform | 3 | 3 | 8.6 | 8.7 | 7.9 | A | CTV | Intelligence holdings | SAV, PRV |
| Regional hospital system (nonprofit) | 2 | 3 | 3.9 | 7.0 | 6.0 | B | CTV | Intelligence holdings | LSF |
| Consumer genomics company | 3 | 3 | 6.2 | 6.9 | 4.5 | B | CTV | Intelligence holdings | none |
| 40-person remote-management vendor | 0 | 4 | 6.9 | 6.5 | 6.0 | B | ETV | Leverage | PRV |
| Photonics lab with ITAR work | 0 | 1 | 7.0 | 1.3 | 3.2 | B | ETV | Technology | EXP |
| Photonics lab without controlled items | 0 | 1 | 5.2 | 1.3 | 3.2 | C | ETV | Technology | none |
| Regional bakery chain | 1 | 2 | 0.0 | 3.2 | 2.1 | D | CTV | none | none |
| Regional water utility (public body) | 1 | 3 | 5.4 | 6.7 | 7.1 | B | DTV | Consequence | LSF |
| Mid-size port operator | 1 | 3 | 6.1 | 6.9 | 7.4 | B | DTV | Consequence | none |
| Seed-genetics firm with documented state theft | 1 | 2 | 6.0 | 4.6 | 4.8 | B | ETV | Consequence | SAV |
| 15-person defense consultancy | 0 | 2 | 5.9 | 3.0 | 3.4 | C | ETV | Intelligence holdings | none |
| University defense research lab (academic) | 2 | 3 | 6.6 | 5.3 | 4.1 | B | ETV | Technology | none |
| Small advocacy nonprofit under sustained campaigns | 3 | 2 | 2.7 | 4.3 | 2.8 | C | CTV | Intelligence holdings | none |
| National news outlet | 4 | 3 | 3.8 | 6.5 | 5.3 | B | CTV | Intelligence holdings | none |
| County election office (public body) | 3 | 3 | 4.0 | 5.3 | 6.0 | B | DTV | Intelligence holdings | none |
| Viral 30-person consumer app | 3 | 3 | 2.0 | 4.9 | 3.3 | C | CTV | Intelligence holdings | none |
| Mid-market file-transfer product, internal deployment only | 1 | 1 | 4.4 | 4.7 | 4.8 | C | DTV | Intelligence holdings | none |
| Mid-market file-transfer product, internet-facing at many customers | 1 | 4 | 4.4 | 6.7 | 4.8 | B | CTV | Intelligence holdings | none |
| Small-clinic practice software, installed on clinic networks | 0 | 1 | 3.0 | 4.9 | 3.5 | C | CTV | Intelligence holdings | none |
| Small-clinic practice software, internet-facing remote access at many clinics | 0 | 4 | 3.0 | 6.1 | 3.5 | B | CTV | Intelligence holdings | none |
| Building-automation controllers, isolated building networks | 0 | 1 | 4.3 | 5.2 | 5.6 | C | DTV | Consequence | none |
| Building-automation controllers, internet-connected at many sites | 0 | 4 | 4.3 | 6.4 | 5.6 | B | CTV | Consequence | none |
| Point-of-sale vendor, back-office installs | 1 | 1 | 0.9 | 3.4 | 2.3 | D | CTV | Intelligence holdings | none |
| Point-of-sale vendor, cloud-connected terminals at many merchants | 1 | 4 | 0.9 | 5.4 | 2.3 | C | CTV | Intelligence holdings | none |
| AI support agent acting with customer credentials at about 2,000 companies, staff-only content | 1 | 1 | 4.5 | 4.1 | 4.0 | C | ETV | Intelligence holdings | none |
| AI support agent acting with customer credentials at about 2,000 companies, reads incoming email and web content | 1 | 4 | 4.5 | 6.0 | 4.0 | B | CTV | Intelligence holdings | none |

## What the cases show

- **Size does not decide the class.** The 40-person vendor and the ITAR photonics lab rate B alongside a regional hospital system.
- **Export controls are decisive.** The same photonics lab moves from C to B when its products are export-controlled.
- **Disruption finds essential services.** DTV drives the ratings of the water utility, the port, and the county election office. For the election office, it decides the class: without DTV, it would rate C.
- **Documented targeting counts.** The seed-genetics firm rates B because a state has already stolen from it.
- **Visibility catches small but famous targets.** The news outlet and election office rate B, and the advocacy nonprofit rates C, through PV. Without it, each would sit a class lower.
- **Exposure by Design catches mass-exploitation targets.** Each of the five matched products moves up one class, C to B or D to C, when outsiders can reach it at many customers rather than only on restricted networks. For the AI support agent, the difference is whether it reads content from outside. Its espionage and disruption scores do not change.

The expected classifications are based on expert judgment. Four settings (the disruption peak, the documented-targeting floor, PV's role in the peaks, and EX's role in the criminal peak) were calibrated to align these cases with expert assessments. The county election office (DTV 6.0) and the AI support agent that reads outside content (CTV 6.0) lie exactly on the B boundary, so minor changes to their evidence could alter their classification. Assessments of actual organizations by independent raters provide the definitive test of the method.
