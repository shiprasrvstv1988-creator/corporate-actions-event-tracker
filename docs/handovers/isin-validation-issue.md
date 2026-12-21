# ISIN validation issue (events saved before the ISIN is checked): start here

Project overview: Corporate Actions Event Tracker is a web application for banking operations teams to track cash dividend events, validate event information, and manage client notifications.

Written 2026-12-21. What may be stale: line numbers in `backend/server.js`,
and git state (branch `ai-context-setup` has no commits, and every project
file is untracked). Re-check these against the code before trusting them.

## What the human asked for (their words)

1. > "What are this project's rules, and how do I run the tests?"
2. > "Investigate the known ISIN validation issue documented in
   > knowledge/findings/events-are-saved-before-the-isin-is-checked.md. […]
   > Do not modify any files. Do not write or change application code. Do not
   > implement the fix. Explain everything in simple language, step by step."
3. > "Add a detailed section titled 'Investigation results'. […] Keep its
   > status as open. Do not modify application code, database structure, or
   > any other files."
4. > "Please simplify the existing file […] Keep all important findings,
   > explanations, proposed changes, considerations and suggested tests. Use
   > simple, everyday English. […] Keep the distinction between what has been
   > investigated, what is proposed and what has not yet been implemented."
5. > "Write a handover for the work completed so far using the template in
   > docs/handovers/_template.md. […] Do not make any code changes."

## Where things stand

Done:

- Explained the project rules (from `AGENTS.md`). There are no tests:
  `npm test` in `backend/` fails with "no test specified".
- Investigated the ISIN issue by reading `backend/server.js`. The route
  `POST /api/cash-dividend-events` saves the event first and looks up the
  ISIN afterwards, and nothing undoes the save when the ISIN is not found.
- Wrote the investigation into the finding file, then rewrote it in simpler
  English. It now covers the problem, why it happens, the proposed fix, an
  extra safeguard (foreign key), other things to consider, and three tests.

Files changed:

- Updated: `knowledge/findings/events-are-saved-before-the-isin-is-checked.md`
- Created: `docs/handovers/isin-validation-issue.md` (this file)

No application code, database structure or other files were changed.
Nothing was committed.

## Decisions and instructions to follow

- **Do not fix the issue until the human asks.** The finding says so too.
- The finding's status stays `open`.
- Intended behaviour (confirmed by the product owner): check that the ISIN
  exists in `securities` **before** saving. If it doesn't, save nothing and
  show a clear error.
- Keep "investigated", "proposed" and "not implemented" clearly separate.
  The foreign key safeguard is **not checked and not implemented**.
- Use simple, everyday English in documents and explanations.
- Project rules (`AGENTS.md`): run the tests before saying you're done;
  never commit `.env` or any secret.

## What has not been done yet

1. The fix itself (look up the ISIN before saving).
2. Checking the database: whether a foreign key on
   `cash_dividend_events.isin` already exists, and whether any saved events
   have ISINs that are not in `securities`.
3. Setting up a test runner and writing the three tests in the finding.
4. Updating `PRODUCT.md` ("Known issue" line) and the finding's status once
   the fix is done.

## Next step

Decide whether to start the fix. Before writing any code, check the two
unknown database facts (item 2 above), because they decide whether the
foreign key can be added.

## Where to look

- `knowledge/findings/events-are-saved-before-the-isin-is-checked.md`
  (the full finding, proposed fix and tests)
- `backend/server.js` (the `POST /api/cash-dividend-events` route)
- `PRODUCT.md` (the "Accuracy over speed" principle and the "Known issue" line)
- `DESIGN.md` (how error messages should look: error summary and field error)
- `AGENTS.md` (project rules)
