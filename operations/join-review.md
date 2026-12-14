# Astra review of join-transfer

Revision 51905a9, attempt 0. Gemini via direct Antigravity CLI, synthetic data only. Astra decision **revise**.

The arithmetic passes. A LEFT JOIN emits $100 twice, $150 once and $200 once with a missing membership. The joined sum is $550. The original sales total is $450.

Before revealing either sum, ask learners to predict how many rows each sale creates. Show the two matches separately and leave the unmatched sale visible. Ask which table has one row per sale. For sales revenue alone, sum that table directly. Avoid an ambiguous instruction to deduplicate. Two different $100 sales must both count.

Independent check adapted from Gemini's response: an $80 order has three shipments and a $120 order has none. Ask for the joined row count, joined sum and true revenue. Instructor key: four rows, $360 and $200. Require an explanation of why the unshipped order survives. No learner outcomes have been measured yet.
