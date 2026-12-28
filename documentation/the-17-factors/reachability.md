---
description: How easily can attackers reach it, by design?
---

# Reachability

## EX: Exposure by Design

*Scored for each product.* How reachable is the crown jewel, by the way it is built and deployed?

| Score | Anchor |
| --- | --- |
| 0 | Not reachable from outside: internal, air-gapped, or proprietary, with no remote or third-party access paths. |
| 1 | Reachable only by known parties via restricted paths (VPN, private links, restricted premises), or only by the organization's own technicians. |
| 2 | Reachable by authenticated customers or partners over the internet (via a login portal or partner remote access), or installed where physical access is restricted: customer premises, fenced or guarded outdoor sites, or customer data centers. |
| 3 | Reachable by the general public (open sign-up web service or API, consumer app or device), installed where the public can physically reach it (indoors or outdoors), accessible to many third parties, or an AI agent that reads content from outside the organization (email, tickets, web pages, shared files). |
| 4 | An internet-facing edge, gateway, file-transfer, or remote-access product deployed at many customers (for example, VPN, firewall, SD-WAN, managed file transfer, remote management, internet-connected controllers), an AI agent that reads outside content at many customers, or physically accessible devices deployed in public at scale. |

Evidence: Score how the crown jewel is designed to be deployed and reached, using product documentation, architecture descriptions, and deployment guides. For level 4, cite the product category and, where available, aggregate internet-scan counts for that product type from public search engines (Shodan, Censys) viewed passively. Score only crown jewels: a marketing website or a storefront hosted by a third party does not count. Never list an organization’s own exposed hosts, addresses, or services, and never record vulnerabilities or missing controls; those belong in the risk assessment, not in CTVR.

Why: Criminals and hacktivists weigh payoff against effort. A crown jewel that is reachable from the internet by many customers can be attacked at scale, so it draws mass-exploitation and extortion campaigns that an internal system of the same value does not. Exposure by Design comes from architecture: it does not change when a patch is applied; it is visible from outside, and it changes only when the design changes. That is why it counts as attractiveness, while open vulnerabilities and missing controls do not. It counts toward CTV only; testing showed it incorrectly changed espionage classes because states use exposed systems as a path to other targets, which PP and RB already cover.
