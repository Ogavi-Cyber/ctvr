# How a rating works

A rater scores 17 factors from available evidence: public evidence only for an outside-in rating, plus the organization’s own records for an inside-out one. The scoring tool turns them into three sub-scores, applies any floors that apply, and takes the highest sub-score as the class.

![Seventeen factors feed three scores; the highest sets the class](.gitbook/assets/ctvr-how-a-rating-works.png)

Each factor contributes only to the sub-scores it affects: market share affects all three, revenue affects only the criminal score, and export controls affect only espionage. The [Scoring](scoring.md) page provides the exact weights and the rationale for each design choice.

The class follows the single highest score because an adversary needs only one strong reason. An organization that is ordinary to criminals but prized by intelligence services remains a priority target.
