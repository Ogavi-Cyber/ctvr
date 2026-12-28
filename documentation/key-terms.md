# Key terms

These terms appear throughout the method. Each is defined here in plain language, explaining what it means for someone reading a rating.

| **Term** | **What it means** | **Why it matters to a reader** |
| --- | --- | --- |
| Target Value | How much an adversary stands to gain by compromising the organization or product. | The thing CTVR measures. High target value means more effort will be spent trying to get in. |
| Factor | One observable property, such as market share or export controls. There are 17. | Each is scored separately so raters can compare exactly where they differ. |
| Anchor | The written description of what each score (0 to 4) on a factor looks like. | Raters pick the highest anchor the evidence supports, which keeps scores consistent. |
| X | "Could not be determined from the evidence." | Honest about gaps. The score then shows a range instead of hiding the uncertainty. |
| Confidence | H (High), M (Medium) or L (Low), recorded for every factor score. | Tells the reader how firm each score is and drives the sensitivity check. |
| ETV, Espionage Target Value | Value to foreign intelligence services and state-backed competitors, 0 to 10. | High ETV calls for insider-risk, export-compliance, and partner due diligence controls. |
| CTV, Criminal Target Value | Value to criminals and hacktivists, such as ransomware groups, fraudsters, and groups seeking publicity, 0 to 10. | High CTV calls for backups, recovery, payment-fraud controls and, for well-known organizations, DDoS and leak-response plans. |
| DTV, Disruption Target Value | Value to a state preparing to disrupt essential services or stage a symbolic attack, 0 to 10. | High DTV calls for operational resilience and manual fallbacks. |
| Lens | One of four angles on espionage value: technology, intelligence holdings, consequence, leverage. | ETV builds on the organization's strongest lens so that a small specialist can score high. |
| Profile and Symbolic Value (PV) | How much attention, leverage, or symbolism an attack would bring, as judged by observable coverage, campaigns, and claims. | Explains why a small but famous organization can be a serious target for extortion, hacktivism, or symbolic disruption. |
| Exposure by Design (EX) | How reachable a crown jewel is by the way it is built and deployed, from internal only (0) to an internet-facing edge or remote-access product at many customers (4). | Mass-exploitation and extortion campaigns pick what they can reach at scale. EX is architecture, not a weakness: patching does not change it. |
| Floor | A minimum score that applies when a decisive fact is present, such as export-controlled products. | Stops a single overriding fact from being averaged away. |
| Attested Floor | A floor that needs explicit evidence (public in an outside-in rating; the organization’s own records may also count in an inside-out rating). | The rater must cite the evidence; the scorer cannot infer it. |
| Class | A (Strategic), B (High), C (Elevated) or D (Baseline), from the highest of ETV, CTV and DTV. | The headline result: it sets program tiers and product baselines for protection and mitigation measures. |
| Driver | The sub-score that set the class. | Tells the reader which kind of adversary to plan for first. |
| Sensitivity | A check of whether moving any uncertain factor by one point would change the class. | "Class stable" means the result does not hang on one judgment call. |
| Vector | A one-line code holding the version used and every factor score and its tags, such as `CTVR:0.6/NC:3/…/PV:2/EX:3/HJ:US/RM:O`. | Lets anyone recompute the rating or compare two raters line by line. |
| Assessment File | The record behind a rating: scope, crown jewels, and for each factor, its score, confidence, rationale, and evidence. | With the vector, it is the rating of record, so anyone can check how each score was reached. |
| Entity Type | Which kind of organization is rated: company, academic or research institution, public body, or nonprofit or health system. | Changes how a few anchors are read; for example, budget instead of revenue. |
| Home Jurisdiction (HJ) | The country where the organization is headquartered, or the country a public body serves. | Geopolitical factors are judged from its point of view, not the rater's. |
| Jurisdiction of Concern | A country that meets at least one of three tests from the home jurisdiction's point of view. | Decides how the geopolitical factors (GF, OC and TT) are scored. See [the home-jurisdiction test](home-jurisdiction-test.md). |
| Crown Jewels | The one to three assets that drive the score. | Focuses protection and insider-risk effort where it counts. |
| Heightened-Attention Window | 90 days after a public event such as a contract award, funding round, or a burst of national news coverage. | Collectors watch these moments. Raise monitoring without changing the class. |
| Outside-In, Inside-Out | Rated from public evidence only, or also from the organization’s own records. The mode follows the evidence used, not who does the rating. | Either kind can be shared. An inside-out rating’s internal evidence stays internal, and a shared rating says which scores rest on it. The vector’s RM tag records which kind it is. |
