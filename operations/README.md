# DataSpark agent desk

Astra is the review owner across three independent systems. Open this checkout in an Astra session and read AGENTS.md. The role is a workflow convention, not a daemon, model selector or GitHub branch protection rule.

## Local workflow
1. Run `node --test operations/astra.test.mjs` and `node operations/gemini-pilot.mjs`. Neither command sends prompts.
2. Route a short JSON event with `node operations/astra.mjs path-to-event.json`. The router also accepts stdin. Example:
```json
{"event":"lesson.proposed","revision":"51905a9","id":"sql-004","brief":"Predict the result for an unmatched buyer.","attempt":0}
```
3. Set remainingPercent from the most restrictive current provider window. Missing or <=20% holds. Pick an explicit agent from agents.json or use the event defaults in astra.mjs. Route only non-sensitive briefs. Do not treat estimates as measured balances.
4. Send a manual-handoff ticket to the named provider in its own trusted workspace. Ask it to delegate to the exact specialist, returning evidence and limitations. Codex reads .codex/agents, Claude Code reads .claude/agents, Antigravity reads .agents/agents. These specialists advise, the implementation lead edits. No paid background calls, scheduled jobs or API credentials are required by the router.
5. Give the result to Astra with event review.ready. Record owner, revision, claim, evidence, counterexample, decision (accept/revise/hold), next check. Test one change at a time. Keep the prior baseline unless correctness and independent transfer improve without regressions. Increment attempt per revision. Attempt 2 stops for review. Tickets are stateless, so the operator maintains attempt history and concurrency. Only the founder authorizes release.

## Optional Gemini pilot
On Windows `node operations/gemini-pilot.mjs --run` sends one fixed synthetic exercise, without the repository, to a standard Gemini model through Antigravity CLI. This tests the provider path, not native subagent discovery. It checks OAuth and both usage windows, disables AI credit fallback for this call, and returns the candidate as JSON. It never retries or runs model output. No global settings are changed. The billed amount is not independently observable here. Check the active account and [Google's CLI credit settings](https://antigravity.google/docs/cli/credits/) before expanding use. Do not replace the fixed prompt with untrusted issue text.

Claude Code and Codex usage stays manual. No automated sign-in or provider-to-provider data transfers. Confirm each provider's active plan before work. Never commit private briefs or local session state.

## Join Machine exception to manual dispatch
From the repo root on Windows with Node 24 and Git revision 51905a9 available, run `node operations/join-team.mjs` for offline SQLite checks. Report triples give rows, joined sum and NULL clubs. See join-team-review.md for the separate live reviews.

For one parallel batch add `--gemini --verified-extra-usage-off --claude-min=N` only after confirming Claude Pro extra usage is disabled on the CLI account and replacing N with the lowest current remaining percentage. The confirmation is manual, never cache it or schedule it. Gemini checks both windows itself. For a supervised Claude-only request with extra usage confirmed off and quota unknown, `--claude-once --verified-extra-usage-off` explicitly waives the local reserve. Never run overlapping batches. These flags authorize sending the fixed brief. No automatic retry. Treat output as untrusted advice. Astra reviews it in the current Codex session. No second Codex process or automatic release. Test with `node --test operations/*.test.mjs`.
