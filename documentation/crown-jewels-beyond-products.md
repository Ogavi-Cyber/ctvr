# Crown jewels beyond products

A crown jewel can also be a system behind the products, such as the build pipeline, the signing or update service, or the support system that holds customer access. Attackers target these systems because a single breach can affect every customer the products reach. The SolarWinds Orion attack, described in an NCSC Safeguarding Our Future bulletin (October 2021), went through the build system.

Score UC, TK, and IV based on what it holds, and EX based on how it is reached, as you would for any product. For example, a support portal that customers log into over the internet scores higher on EX than a build server that only staff can reach. PP and RB come from the products it serves, as the table shows. The factors scored for the organization remain the same.

| Kind of crown jewel | How to score it |
| --- | --- |
| Build, signing or update system | Takes the highest PP among the products it builds, signs, or updates, and RB for their combined reach: compromising it reaches everything they reach. |
| Support or entitlement system holding customer access | Takes the highest PP among the products whose customer credentials, tokens, or device access it holds, and RB for their combined reach. |
| Source code, models, or design know-how | Scored mainly on TK. |
| Corporate system (finance, HR, email, ERP, deal files) | A crown jewel only when its data or operations drive a factor, for example records of cleared or government staff (IV), merger and pricing plans (TK), or a system operations stop without (DP). |

For example, a vendor’s update service pushes signed updates to two of its products: an endpoint agent (PP 4) used by 6,000 organizations and a reporting app (PP 1) used by 5,000 others. Each product alone is RB 2, but together they reach 11,000 organizations, so the update service scores PP 4 and RB 3. It runs on the vendor’s internal network, reachable only by its own engineers, so its EX is 1.

Count distinct customers. When only per-product figures are public, add them and mark RB Low confidence if the total falls into a band that the largest product alone does not.

**Products not yet released.** Score TK on the technology and know-how as they stand: unreleased technology is often most valuable to collectors. Score RB and EX on what is deployed now, not on launch plans, and re-rate at general availability.

**AI agents** may constitute a crown jewel or form part of one. Assign an EX score based on who can provide content to the agent, as anyone able to submit content may attempt to influence it. Content that is closed or restricted to staff corresponds to EX 0 or 1; content from authenticated customers or partners corresponds to EX 2; and content originating outside the organization corresponds to EX 3, or EX 4 when the agent processes such content for many customers.

Assign a PP score based on the actions the agent can perform on behalf of its customers: operating with a customer’s credentials corresponds to PP 2, while access to administrative tools spanning many customer assets corresponds to PP 3. This characterizes the design, not a vulnerability. Do not document whether a specific agent can be manipulated.

**Choosing the crown jewels.** A rating identifies one to three crown jewels, the assets that drive its scores. When more candidates are rated, as in the Crown Jewel Worksheet, rank them by their highest sub-score, then by revenue share, then by how much depends on them, and select the top one to three.
