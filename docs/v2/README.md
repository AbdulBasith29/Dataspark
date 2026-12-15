# DataSpark • Learning experience audit
Review baseline 3ae5ca6 · 13 December 2026 · No production changes

## Decision
Fix continuity and assessment validity before increasing lesson volume. Keep the scratchpad, confidence signal, interview branching and error-specific drills. Compare three teaching models on the same join problem. Select one before changing SQL.

## Inventory
Run node scripts/audit-learning.mjs against trusted repository source. It extracts the catalog, imports practice banks and resolves each listed lesson. Counts measure structure, not factual correctness or observed learner performance.

Course | Lessons | Practice | Checks
---|---:|---:|---:
Python |19|40|103
SQL |14|40|39
Statistics |18|40|43
ML |19|5|57
Deep learning |9|10|27
GenAI |22|13|144
Product |11|4|33
Systems |8|3|24
MLOps |12|3|36
Specialized |12|3|40
Total |144|161|546

All 144 have authored modules. No catalog lesson needs the generic fallback. 143 have interview graphs (ml-f2 absent). Investigate unlisted sq-b2 and 14 SQL practice references to sql-foundations vs sql-revision before remapping. README counts and Next.js description are stale. App.jsx and package.json show Vite and React Router.

## Learning quality
- 469/546 uniquely longest options are correct. 268 correct answers sit first, including SQL 39/39, statistics 43/43, Python 102/103, versus GenAI 1/144. LessonModule maps options in authored order. Blind-review plausible alternatives of similar specificity, record misconception and corrective hint per choice, then randomize by stable IDs per attempt. Preserve analytics and keyboard order. Check positional and length bias in CI. Never treat shuffling alone as a fix.
- Example in src/data/lesson-modules.js asks what signals senior pandas judgment. A detailed validation pipeline competes with merely listing methods. Give two plausible pipelines and ask which fails on a concrete counterexample. Keep real tasks like revenue by segment in questions-sql.js. Grade an unseen dataset separately.
- LessonModule.jsx rounds 70% to nearest integer (1/2 passes). Written participation can be satisfied by 20 characters. Separate activity from mastery. Require a correct prediction, independent attempt and explanation of the data grain for mastery. Give one actionable hint before showing the solution.
- Interview validator reports 435 issues. Fix unreachable recovery nodes ga-f1/f1_recovery1 and f1_recovery2, sd-m1/scope_recovery and ps-e3/ps_e3_rec_novelty. Test termination from every node. Triage 431 empty code_snippet findings by stage type before requiring code on conceptual prompts.

## Journey and interface
1. Acquisition. App.jsx routes landing, preview, pricing, thank-you, legal, contact and certificate pages. PreviewPage is a static sample. Offer a two-minute attempt with feedback, then resume that exact attempt after sign-in. Keep plan limits visible.
2. Return. Protected /platform leads with counts, intent, Python milestones and catalog. dataspark-full-platform.jsx slices navigation to six abbreviated courses. Lead with one resume action and a reason to revisit a mistake. Use full course names in a searchable switcher. Keep all ten reachable.
3. Study. Replace stacked competing panels with one problem, evidence and response. Make video, reference and tutor optional. Keep controls close to the data. Navigation stores view only and can push after popstate. Encode course, lesson and task in URL. Test reload, back and forward with an unfinished draft.
4. Accessibility. DS.dim on DS.bg is about 3.47:1 for small text. Target 4.5:1. Use fieldset and radios with selected state, text feedback and announcements. Preserve LiveRegion. Check 300px grid minimum inside 288px available at 320px. Verify keyboard flow, zoom and reduced motion. Test tutor close, Escape, focus return and on-screen keyboard.
5. PracticeQuestion.jsx marks submitted before evaluation resolves, disabling edits and exposing the solution after failure. Use idle, pending, failed and scored states. Force timeout, preserve draft, retry once and verify one attempt.
6. AIChatbot.jsx receives course and optional drill context. Offer consent to share the current attempt. Ask for a prediction, then a specific hint, then a worked example on request. Evaluate on misconceptions and answer leakage. Insights should distinguish independent from assisted work.

## Release and data risks
- Review authContext.jsx boot and failed MFA lookup paths with ProtectedRoute and server policies. Verify a pending challenge cannot access protected data on refresh. This is a source review, not a demonstrated server bypass.
- api/stripe/checkout.js should stop on subscription lookup errors and deduplicate retries. Keep webhook verification. Test only with fixtures or sandbox accounts.
- Platform loads progress IDs without checking status and ignores write errors. Scope adaptive-drills.js storage by user, surface pending and failed saves, use atomic best-score writes. Test two users and two devices. Freeze the first two free lesson IDs per course before reordering. Preserve completion, attempts, certificates and entitlements.
- Build succeeds with duplicate sq-a1 key and a 5.50 MB platform chunk (1.64 MB gzip). Split by course and lazy-load labs. Lint baseline 227 errors and 5 warnings. No package test script. Establish regression checks before expanding.
- Dependency install used unlocked versions for a temporary review environment. npm reported two advisories. Recheck the committed lockfile before any upgrade.

## Sequencing and acceptance
First fix retry, progress persistence and graph termination. In parallel verify auth and billing safeguards. After design selection, pilot sql-found-04, sql-found-02 and sq-a1 with stable IDs. Preserve sql-capstone-01 as a transfer test. Compare time to first attempt, unassisted accuracy on a new dataset and seven-day recall. Observe novices and returning analysts separately before scaling.
Next map prerequisites to shared skills. Analyst path adds spreadsheet reconciliation, BI and stakeholder communication. Engineering adds warehouse grain, dbt tests and pipeline reliability. Science adds experimentation and causal inference. AI adds retrieval evaluation and monitoring. Prioritize sparse practice banks before new course titles. Require objective, counterexample, executable fixture or rubric, feedback and independent review for every new module.

## Scope
Structural census, sampled editorial review and code inspection. No production billing, authentication, analytics, learner interviews, screen-reader certification or individual factual review of every exercise.


## Design decision
Open index.html locally and switch concepts at the top. The examples use fixed sample data. All three passed Chrome checks at 1280, 390 and 320 CSS pixels for horizontal overflow, response feedback and the lab reset where applicable.

### A · Field Notes
A finance discrepancy gives the learner a reason to look. Strongest for the product identity and storytelling. Keep prose short on phones.

![Field Notes](A.png)

### B · Query Lab
Predict the total, then inspect the extra row. Best for independent practice. The prototype simulates a single join. Production should use the SQL runner.

![Query Lab](B.png)

### C · Match Studio
Trace one order into two membership rows. Best for first exposure. Fade the diagram before assessing independent transfer.

![Match Studio](C.png)

Recommendation: A for the overall identity, C when a mental model is new, B when the learner is ready to test it. Keep one shared type and colour system after selection.

## Motion studies · second review

Open motion.html locally. Each study uses the same three orders. The goal is to explain why four joined rows can represent only three sales. The visual form changes with the work a learner does.

- Side B Records — track a physical copy, then identify the repeated order by ID. Amber marks Alex, pale blue Sarah and lilac James. The two copies retain their artwork and number.
- Join Machine — control the matching process and inspect its output.
- Morning Edition — investigate a discrepancy before correcting a public claim.

### Design evidence and limits
[Ozcelik et al.](https://www.sciencedirect.com/science/article/pii/S0360131509000712) found improved retention and transfer with corresponding colour cues. [A separate eye tracking study](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2021.736922/full) found that visible labels mattered and colour alone did not significantly improve scores. Use redundant cues and preserve identity as an object moves. These findings do not prescribe a specific hue. [Animation segmentation research](https://www.sciencedirect.com/science/article/pii/S0360131511003411) motivates pausing at meaningful changes. The proposed palettes and pacing need learner testing.

Transfer test: present two different orders worth the same amount and one order with three matches. Hide the visual scaffolding. Ask the learner to reconcile revenue and explain why SUM(DISTINCT amount) would fail. Compare independent accuracy and recall after seven days before choosing a style.
