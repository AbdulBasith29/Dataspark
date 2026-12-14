# DataSpark screen audit · dafd0e6

Source review of the routes in src/App.jsx and the views mounted under /platform. No signed-in sessions or learner analytics were used. These are design hypotheses. Test the four core screens first.

| Screen | Current implementation and friction | Proposed change |
|---|---|---|
| / | landing-page-v2.jsx combines nebula, grid, ticker, count-up and scripted demo loops. Motion competes with the first task. | Let the visitor manipulate one real order before signup. |
| /preview | Separate panel-based preview and full platform. | Carry the visitor's last prediction into the lesson with consent. |
| /pricing | Plan panels and labels appear outside the learning flow. | Show exactly where free access ends using a sample lesson and comparison table. |
| AuthModal, ProtectedRoute, loading and error views | Account and route boundaries interrupt an in-memory learning flow. | Show the intended destination and preserve a safe return path on login or retry. |
| /platform and /dashboard redirect | renderHome and the course sidebar both offer course selection. | Lead with the unfinished decision and its context. Secondary path to the full catalog. |
| Course Learn | renderCourse groups lesson rows by module. Duration and title cannot show whether a learner understands a skill. | Map the four SQL chapters and preview a specific task on selection. |
| Lesson | LessonModule combines intent, explanation, lab, checks and reflection. A dark shell surrounds the warm Join Machine. | Let the experiment take the main stage. Put explanations within reach. |
| SQLScratchpad and visualization lab | Query execution and conceptual manipulation use different controls. | Keep table names, example data and reset behavior consistent. Compare rows before totals. |
| Course Practice and question view | Practice is a sibling tab and renderQuestion is a separate view. | After a mistake, link to one relevant exercise and a clear way back. |
| Tutor and confidence prompts | Self-assessment and help share a dense instructional flow. | Offer a hint after a prediction and compare confidence with independent work. |
| /platform/insights | LvsDashboard uses shared glass surfaces for data. | Use a legible table, cohort definitions and explicit empty states. Keep operational metrics out of student navigation. |
| /certificate/:certId | Credential and sharing actions occupy a separate screen. | Lead with verification and a concrete example of the earned skill. |
| /thank-you | Confirmation is a standalone destination. | Resume the intended task with access state visible. |
| /contact, /privacy, /terms | PageShell wraps support and long-form policies. | Give support a clear response path and policies a readable measure, headings and anchors. |
| Account and security | UserMenu and account controls live outside lesson progression. | Keep a stable account location and distinguish sign-out from leaving a lesson. |
| Unknown routes | Wildcard redirects home without context. | Offer recovery to the last valid lesson. |

## Prototype boundary

All three use the real JoinMachine component and the same 14 SQL lesson topics. Only the fourth lesson opens a full lab. Other stops offer a short sample exercise. Dashboard history is illustrative and local to the page. No backend writes, accounts, purchases or analytics. The proof of concept does not change any production route.

Compare with a first-time learner. Ask them to explain the extra $100, resume the lesson from the dashboard, find the following skill and solve the Mia and Leo case. Record misclicks and explanations. Check recall with different amounts the next day before choosing a direction.
