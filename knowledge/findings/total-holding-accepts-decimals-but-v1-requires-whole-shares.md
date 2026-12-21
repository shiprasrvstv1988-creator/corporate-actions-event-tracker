---
type: finding
date: 2026-12-14
status: open (known issue, not fixed yet)
---
**Known issue:** Total Holding is the number of shares the client holds. For
Version 1 it must be a whole number of shares, but the app currently accepts
decimals:

- `backend/public/index.html`: the Total Holding input has `step="0.01"`.
- `backend/server.js` (`POST /api/cash-dividend-events`): `total_holding` is
  only checked to be a number that is not negative. Decimal values such as
  `100.5` are accepted and saved.

**Intended behaviour for Version 1 (confirmed by the product owner):** accept
only whole numbers of shares. If a decimal is entered, don't save the event,
and explain the problem clearly next to the field (see DESIGN.md, Components).

**Not permanent:** fractional shares may be supported in a future version, so
keep the whole-number check easy to relax (e.g. a single validation rule),
not built into the database type or the layout.

Do not fix this without being asked: it is recorded for a future code change.
