# Rating workflow

A rating moves through six steps and becomes the rating of record only when a second rater, scoring independently, agrees within one point on every factor.

![A rating is final only when two raters agree](.gitbook/assets/ctvr-rating-workflow.png)

1. **Scope.** Record the organization's legal name and parent, entity type, home jurisdiction, the products to rate, the as-of date, the mode (outside-in or inside-out, also recorded in the vector string as RM), and any rater relationship. Rate the top products by revenue or reach, plus every product that runs with privilege in customer environments or involves controlled technology. Three to six is typical.
2. **Gather evidence.** Work factor by factor, using several targeted searches for each. Run the [home-jurisdiction test](home-jurisdiction-test.md) before scoring GF, OC, and TT. Record each piece of evidence as claim, source, link, and date, and note recent public events such as contract awards or funding rounds.
3. **Score.** For each factor, pick the highest anchor the evidence supports, and include a confidence level and a one-sentence rationale. Name one to three crown jewels, looking past the products to the systems that reach customers through them, such as build, signing, and update systems (see [Crown jewels beyond products](crown-jewels-beyond-products.md)). For an inside-out rating, the Crown Jewel Worksheet gathers facts and draft answers from the people who know the products and other high-value assets.
4. **Compute.** Run the scorer or calculator. It returns the three sub-scores, floors, class, range, sensitivity, flags, and vector.
5. **Second rater.** A second rater scores the same evidence without seeing the first rater’s scores, then both vectors enter compare mode. Any factor two or more points apart goes back to the evidence. A one-point gap keeps the better-evidenced score.
6. **Record and hand off.** The vector plus the assessment file constitute the rating of record. It feeds programs, product baselines, and risk tools.

## Challenging a rating

A rater who built the case is biased toward it. Before finishing, check the sensitivity result and look for additional evidence on any factor the class depends on. For every 3 or 4, ask what would make it one point lower; for every 0 or 1, ask what would make it one point higher. Compare the result with the [worked examples](worked-examples.md).

## Re-rating

Ratings carry an as-of date and are updated at least yearly, or sooner if any of the following occurs:

- A new export-control rule, sanction, or entity-list action affecting the organization or its technology.
- A merger, acquisition, major investment, active fundraising, or a pending foreign acquisition offer.
- A publicly disclosed incident, indictment, or government advisory naming the organization or a product.
- A product launch that confers a privileged position or introduces a new critical-infrastructure segment.
- General availability of a product that was rated before release.
- Entering or leaving a market, joint venture, or R&D site in a jurisdiction of concern.
- A major public contract award or addition to a government trusted-supplier list.
- A change to the home jurisdiction's sanctions, export-control groupings, or foreign-adversary list.
- A design change that makes a crown-jewel internet-facing or deploys it at customers' network edge.
