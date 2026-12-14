# Join Machine team review · 51905a9

Astra decision **revise**. This review used separate live calls against the same fixed lesson summary. Codex inspected the component and styles and executed its SQL locally. Claude and Gemini received only the summary. No learner outcomes or browser behavior were measured.

## What learners should see
| Order fed | A · rows / sum | B · rows / sum |
| --- | --- | --- |
| Alex | 2 / $200 | 1 / $100 |
| Sarah | 3 / $350 | 2 / $250 |
| James | 4 / $550 | 3 / $450 |

Claude's response repeated the first B step and misstated Reset availability. Reset works after the first feed. Only switching needs all three. Reject those claims. Ask before the first press how many tickets order 101 will print. Keep the prediction visible beside the result, then ask which two tickets refer to the same payment.

Gemini identified that the total appears before the second ticket. The source updates status on the same render as the tickets, with a 260 ms delay on ticket two. Tie the updated sum and announcement to the last ticket's arrival. Keep keyboard focus on Feed. Prevent overlapping feeds during printing, with an immediate path for reduced motion and a fallback if animation is cancelled. Verify with rapid Enter, Space and Reset, and confirm one announcement per order.

## Independent challenge
Keep Claude's new exercise. Mia has one $50 order with three memberships. Leo has one $80 order and no membership. Ask learners to predict the joined row count, reported sum and actual revenue without the press. Require an explanation of Leo's row. The SQL check confirms four rows and $230 including Leo's NULL membership. Actual revenue is $130. Compare unaided explanations on a fresh example before promoting this revision. No release approved.
