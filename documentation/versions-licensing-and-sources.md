# Versions, licensing and sources

CTVR v0.6 is a public draft. The version number in every vector says which rules produced it. Each release also carries a status, Public draft or Stable, which says how settled the rules are. The status appears in the docs and the calculator, not in the vector.

## Versioning

- **Before version 1.0**, every change to weights, anchors or factors raises the minor version (0.5 to 0.6). From 1.0, adding or removing a factor raises the major version.
- **Proposed changes come with calibration evidence:** which worked examples move, and why the new result is closer to expert judgment.
- **Public draft.** A new public version opens a 90-day comment window with a set end date. Comments go to the CTVR repository’s issues and discussions, as [Comment and contribute](comment-and-contribute.md) explains; contributed text is considered for adoption only after its author accepts the Contributor License Agreement.
- **One revision per window.** Comments are answered together in a single revision, published with a list of what was accepted or declined and why, so ratings made under a version are not re-stamped by each comment.
- **Version 1.0** follows when the comment window has closed with every comment answered, the 0.6 changes have passed calibration testing, and at least 10 reference ratings, each by two independent raters, place the organization in the same class.

## Licensing and official source

- **This method is open.** The methodology and model data are licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Anyone may use, teach, translate and adapt CTVR, including commercially, with attribution; adapted versions must be shared under the same license and must not be called CTVR.
- **Templates are public domain** under CC0 1.0, so reports made from them carry no license obligations.
- **The scorer and calculator** are licensed under AGPL-3.0-or-later, with a commercial license available through ctvr.org.
- **Ratings belong to whoever makes them.** A rating, vector or report produced by applying CTVR is not an adaptation of this text.
- **The names are trademarks.** CTVR™ and Common Target Value Rating™ belong to the owner named in the notice on [the first page](README.md). Describe ratings as your own ("rated using CTVR"); only ctvr.org or the trademark owner can certify assessors or call a rating official.
- **Official source:** official CTVR method material and published ratings come only from ctvr.org. Copies or ratings published elsewhere are not official.
- **Contributions** require agreement to the CTVR [Contributor License Agreement](https://github.com/Ogavi-Cyber/ctvr/blob/main/CLA.md).
- **Attribution line:** Common Target Value Rating (CTVR), © 2026 Ogavi Holdings LLC, CC BY-SA 4.0, ctvr.org.

## Change history

| Version | Date | Changes |
| --- | --- | --- |
| 0.6 | 12/30/2026 | First public draft. Exposure by Design (EX) and Privileged Position (PP) levels now cover AI agents, with a matched pair of agent cases added to the worked examples. Build, signing, update and support systems take RB for the combined reach of the products they serve. Technology and Know-How is coded TK (previously TS). Every vector records the rating mode (RM). Inside-out ratings may attest floors from the organization’s own records. Vectors from versions before 0.6 no longer load. No weight, blend, floor threshold or class boundary changed. |
| 0.5 | 12/08/2026 | Exposure by Design (EX) added as factor 17, scored per product. It feeds CTV only and can set its peak; CTV weights rebalanced. The principle now reads: CTVR rates attractiveness, including how reachable a target is by design, never weakness. Eight matched exposure cases added to the worked examples. On 9 December the wording of EX levels 2 and 3 was clarified (restricted versus public physical access, indoors or outdoors); no score changed. On 16 December guidance was added for crown jewels beyond products, products not yet released and vulnerability triage; no score changed. |
| 0.4 | 12/04/2026 | Profile and Symbolic Value (PV) added as factor 16. It feeds CTV and DTV and can set their peaks, but not ETV. Criminal Targeting History (CT) now counts hacktivist incidents. Sustained national news coverage opens a heightened-attention window. Four small, high-profile organizations added to the worked examples. |
| 0.3 | 12/04/2026 | Named CTVR, Common Target Value Rating. Home-jurisdiction test replaces any fixed list of countries of concern, with a US preset. Export-control wording and the EXP floor refer to the home jurisdiction's regime and multilateral lists. Revenue rules for other currencies and private organizations. HJ added to the vector. |
| 0.2 | 12/03/2026 | Disruption Target Value added and counted toward the class. Strongest-lens espionage scoring. Technology-transfer factor (TT). Entity types for academic, public and nonprofit organizations. Sensitivity check, second-rater comparison and heightened-attention window. |
| 0.1 | 12/03/2026 | First version, then named Target Value Rating (TVR): 14 factors, espionage and criminal scores, classes A to D, floors and vector string. |

## Use of AI tools

The author wrote CTVR with help from Claude, an AI model made by Anthropic. Claude drafted and revised text, checked cited sources, and checked the worked-example arithmetic with the CTVR scorer.

The author reviewed every change, made every method decision, and is responsible for the content, including any errors. Claude is not an author or a source of evidence; the Sources below list only original material.

## Sources

CTVR draws on public government reporting, laws and lists, and industry standards. Each factor’s Evidence line names the sources a rater checks for it.

**Threat and targeting reporting.** Who targets which organizations and technologies, and how they get in.

- Defense Counterintelligence and Security Agency, [*Targeting U.S. Technologies: A Report of Threats to Cleared Industry*](https://www.dcsa.mil/Portals/128/Documents/CI/DCSA-TA-26-001%20Targeting%20US%20Technologies%20FY25.pdf) (DCSA-TA-26-001), December 2025.
- Defense Counterintelligence and Security Agency, [*Targeting U.S. Technologies: A Report of Threats to Cleared Industry, 2026 Annual Report*](https://www.dcsa.mil/Portals/128/Documents/CI/DCSA-TA-26-002%20FY26%20Annual%20Report.pdf) (DCSA-TA-26-002), September 2026.
- National Counterintelligence and Security Center, [*Insider Threat Mitigation for U.S. Critical Infrastructure Entities: Guidelines from an Intelligence Perspective*](https://www.dni.gov/files/NCSC/documents/nittf/20240926_Insider-Threat-Mitigation-for-US-Critical-Infrastructure.pdf), September 2024.
- Federal Bureau of Investigation, [*China: The Risk to Corporate America*](https://www.fbi.gov/file-repository/china-risk-to-corporate-america-2019.pdf), 2019.
- National Counterintelligence and Security Center, [*Secure Innovation*](https://www.dni.gov/index.php/ncsc-what-we-do/secure-innovation) booklet, scenarios, travel and due diligence guidance, October 2024 (adapted from UK NPSA guidance).
- National Counterintelligence and Security Center, [*Safeguarding Our Future*](https://www.dni.gov/index.php/ncsc-features/2762) bulletin series.
- Verizon, [*Data Breach Investigations Report*](https://www.verizon.com/business/resources/reports/dbir/), 2025 and 2026 editions.
- Canadian Centre for Cyber Security with CISA, NSA, the UK National Cyber Security Centre and other partners, [*Security Considerations for Edge Devices*](https://www.cyber.gc.ca/en/guidance/security-considerations-edge-devices-itsm80101) (ITSM.80.101), February 2025.
- CISA and FBI, [*#StopRansomware: CL0P Ransomware Gang Exploits CVE-2023-34362 MOVEit Vulnerability*](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-158a) (AA23-158A), June 2023.
- CISA, FBI, NSA, the Environmental Protection Agency and the Israel National Cyber Directorate, [*IRGC-Affiliated Cyber Actors Exploit PLCs in Multiple Sectors, Including U.S. Water and Wastewater Systems Facilities*](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-335a) (AA23-335A), December 2023.
- CISA, NSA and the Multi-State Information Sharing and Analysis Center, [*Protecting Against Malicious Use of Remote Monitoring and Management Software*](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-025a) (AA23-025A), January 2023.

**Lists, laws and rules raters check.** Named in the factors’ Evidence lines and the home-jurisdiction test.

- CISA, [*National Critical Functions*](https://www.cisa.gov/national-critical-functions) set, April 2019.
- Office of Science and Technology Policy, [*National Security Science and Technology Strategy*](https://www.whitehouse.gov/wp-content/uploads/2026/08/NSSTS-082026.pdf), Appendix A: Critical and Emerging Technologies List Update, August 2026.
- [NSTC Critical and Emerging Technologies List Update](https://www.whitehouse.gov/wp-content/uploads/2024/02/Critical-and-Emerging-Technologies-List-2024-Update.pdf), February 2024.
- PRC State Council, [*Made in China 2025*](https://cset.georgetown.edu/publication/notice-of-the-state-council-on-the-publication-of-made-in-china-2025/), May 2015 (English translation by Georgetown University’s Center for Security and Emerging Technology).
- Wassenaar Arrangement, [*List of Dual-Use Goods and Technologies and Munitions List*](https://www.wassenaar.org/control-lists), current edition.
- Bureau of Industry and Security, [Entity List](https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-C/part-744/appendix-Supplement%20No.%204%20to%20Part%20744), Supplement No. 4 to 15 CFR Part 744, eCFR.
- Department of Justice, [Data Security Program, 28 CFR Part 202](https://www.justice.gov/nsd/data-security), in effect since 8 April 2025.
- Securities and Exchange Commission, [*Cybersecurity Risk Management, Strategy, Governance, and Incident Disclosure*](https://www.sec.gov/corpfin/cybersecurity) final rule, adding Form 8-K Item 1.05, July 2023.
- [CISA Known Exploited Vulnerabilities catalog](https://www.cisa.gov/kev).
- Committee on Foreign Investment in the United States, [regulations at 31 CFR Parts 800 and 802](https://home.treasury.gov/policy-issues/international/the-committee-on-foreign-investment-in-the-united-states-cfius/cfius-laws-and-guidance).
- [National Security and Investment Act 2021](https://www.legislation.gov.uk/ukpga/2021/25/contents) (UK).
- [15 CFR 791.4, Determination of foreign adversaries](https://www.ecfr.gov/current/title-15/subtitle-B/chapter-VII/subchapter-E/part-791/subpart-A/section-791.4), eCFR, last amended 6 December 2024.

**Related methods and standards.** CVSS, which CTVR complements, and the standards named in the product security baselines by class.

- Forum of Incident Response and Security Teams (FIRST), [*Common Vulnerability Scoring System v4.0: Specification Document*](https://www.first.org/cvss/v4.0/specification-document), November 2023.
- National Institute of Standards and Technology, [*Secure Software Development Framework (SSDF) Version 1.1*](https://csrc.nist.gov/pubs/sp/800/218/final) (SP 800-218), February 2022.
- Open Source Security Foundation, [*Supply-chain Levels for Software Artifacts (SLSA)*](https://slsa.dev/) specification.
- International Society of Automation and International Electrotechnical Commission, [*ISA/IEC 62443 series: Security for Industrial Automation and Control Systems*](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards).
