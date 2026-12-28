# Organizations, products and entity types

Organization-level factors (MV, GF, OC, TT, PV) are scored once and inherited by every product. Product-level factors (UC, TK, IV, PP, RB, EX) are scored for each product. A product is anything customers buy, use, or run: hardware, software, firmware, or a cloud or managed service. The rest are scored at the organization level unless a product clearly differs.

The math is the same for every kind of organization. For non-companies, a few anchors are interpreted differently:

| Entity type | Vector code | How anchors are read |
| --- | --- | --- |
| Company | none | As written. |
| Academic or research institution | ET:A | MV: research expenditure or operating budget instead of revenue. RB: students, researchers, sponsored programs, and partners instead of customers. TK: the research portfolio, including sponsored defense, energy, and intelligence research. PP: research systems, shared computing, and lab networks that partners connect to. |
| Public-sector body | ET:P | MV: operating budget, plus tax, benefit, and payment flows handled. RB: residents or constituents served. NC: public services that depend on it, such as water, emergency services, elections, and benefits. |
| Nonprofit or health system | ET:N | MV: operating budget, plus patient billing and donor payment flows. RB: patients, members or beneficiaries served. |
