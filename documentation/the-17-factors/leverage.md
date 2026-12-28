---
description: How far does a compromise travel downstream?
---

# Leverage

## PP: Privileged Position

*Scored for each product.* Does it sit in a privileged position inside customers' systems?

| Score | Anchor |
| --- | --- |
| 0 | Nothing runs in customer environments. |
| 1 | Runs in customer environments with ordinary user privileges. |
| 2 | Runs with elevated privileges on endpoints or servers, or manages customer credentials, including an AI agent that acts with a customer’s credentials. |
| 3 | Holds administrative control over many customer assets: remote management, identity, security agents, firmware, network infrastructure, CI/CD, an automatic update channel, or an AI agent with administrative tools. |
| 4 | Is the control plane or root of trust for the whole customer estate (identity provider, code-signing or certificate authority, cloud control plane, chip or firmware root of trust) with automatic updates to customers. |

Evidence: Product documentation (install privileges, update mechanism, management architecture) and public architecture descriptions.

## RB: Reach Breadth

*Scored for each product.* How many organizations, users, or devices would a compromise affect?

| Score | Anchor |
| --- | --- |
| 0 | Fewer than 100 customer organizations or 10,000 users or devices. |
| 1 | 100-1,000 organizations, or up to 1M users or devices. |
| 2 | 1,000-10,000 organizations, or 1M-10M users or devices. |
| 3 | 10,000-100,000 organizations, or 10M-100M users or devices, or present across several critical sectors. |
| 4 | More than 100,000 organizations or 100M users or devices, or ubiquitous in a critical sector. |

Evidence: Customer counts in filings and marketing; app-store installs; internet-exposure counts passively viewed in public search engines (Shodan, Censys); market-share reports.
