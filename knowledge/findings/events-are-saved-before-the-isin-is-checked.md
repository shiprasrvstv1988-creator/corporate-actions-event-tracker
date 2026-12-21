---
type: finding
date: 2026-12-10
status: open (known issue, not fixed yet)
---

## The problem

When someone creates a cash dividend event (`POST /api/cash-dividend-events`
in `backend/server.js`) with an ISIN that is not in the `securities` table:

- the API returns `400 "Security not found for provided ISIN"`, **but**
- the event has already been saved in `cash_dividend_events`.

If the user then corrects the ISIN and tries again with the same event ID,
they get `409 "Event ID already exists"`, because the first attempt was saved.

**What should happen (confirmed by the product owner):** check the ISIN (it
must exist in `securities`) and all other required information _before_
saving. If anything is wrong, save nothing and tell the user clearly what to
fix. This follows the "Accuracy over speed" principle in PRODUCT.md.

Do not fix this without being asked: it is recorded for later.

## What was investigated (2026-12-16)

Nothing was changed. Line numbers are from `backend/server.js` on that date
and may change.

### What the code does, in order

1. Reads the fields from the request (lines 44–60).
2. Checks the required fields are filled in: `event_id`, `event_type`,
   `isin`, `announcement_date`, `source`, `event_status` (lines 62–79).
3. Checks the event type is `CASH_DIVIDEND` (lines 81–85).
4. Checks the ISIN is 12 characters long. It only counts characters
   (lines 87–91).
5. Checks currency, dates, dividend amount and total holding (lines 93–134).
6. Sets the processing status: `EVENT_CREATED` or `PENDING_INFORMATION`
   (lines 136–146).
7. **Saves the event:** `INSERT INTO cash_dividend_events ... RETURNING *`
   (lines 148–185).
8. **Looks up the ISIN:** `SELECT security_name FROM securities WHERE isin = $1`
   (lines 187–192).
9. If the ISIN is not found, returns the 400 error (lines 194–198).
10. Otherwise returns `201` with the event and the security name
    (lines 200–203).

### Why it happens

- Steps 2–6 only check that the input _looks_ right. None of them checks
  that the ISIN exists, so a made-up 12-character ISIN passes.
- The event is saved (step 7) **before** the ISIN is looked up (step 8).
- The error in step 9 does **not** undo the save. There is no transaction
  ("save everything or nothing"), no rollback and no delete.
- The database does not stop it either. A foreign key (a database rule that
  every `isin` must match a row in `securities`) would make step 7 fail.
  Since the row is saved, there is probably no such rule. This is inferred,
  not checked: the database schema is not in the repo.

## Proposed fix (not implemented)

Look up the ISIN **before** saving:

1. Run the other checks (steps 2–6).
2. Look up the ISIN in `securities`.
3. If it is not found, return the error straight away. Nothing is saved.
4. If everything passes, save the event and return `201` with the security
   name.

Only this route in `backend/server.js` needs to change for the main fix.

The error should say which field is wrong, for example: "ISIN XX0000000000
was not found in the securities list. Check the ISIN and try again." If the
API also returns the field name (`isin`), the form can show the message under
the ISIN field, as DESIGN.md asks.

## Extra safeguard (not checked, not implemented)

Add a foreign key from `cash_dividend_events.isin` to `securities.isin`. Then
the database itself refuses unknown ISINs, even if the code changes later or
another route saves events. The route should turn the database error code
`23503` into a clear message, as it already does for `23505`
("Event ID already exists").

Nobody has checked yet whether this rule already exists, and no database
change has been made.

## Other things to consider

- **Bad events already saved:** older events may have ISINs that are not in
  `securities`. Find them and decide whether to correct or delete each one.
  The foreign key cannot be added until they are dealt with.
- **Capital letters and spaces:** the lookup needs an exact match.
  `us0378331005` does not match `US0378331005`, and extra spaces at the start
  or end also cause a miss. Consider removing those spaces and converting to
  capitals first.
- **Weak format check:** the code only counts 12 characters. A real ISIN is
  2 letters (country code), 9 letters or digits, and 1 check digit. Checking
  this would catch more typos. This is a separate improvement.
- **No tests yet:** `npm test` fails with "no test specified", and AGENTS.md
  requires running tests before work is done. Set up tests as part of the fix.

## Tests for the fix

1. **Unknown ISIN saves nothing:** send an event with a 12-character ISIN
   that is not in `securities`. Expect a 400 error naming the ISIN, and no
   saved row for that `event_id`.
2. **Retry works after correcting the ISIN:** then send the same event, with
   the same `event_id` and a valid ISIN. Expect `201`, not `409`.
3. **Valid ISIN saves:** send an event with an ISIN that is in `securities`.
   Expect `201`, a saved row, and the correct `security_name` in the response.
