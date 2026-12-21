# Corporate Actions Event Tracker

## Platform

Web application, used in a desktop browser. Mobile support is not a priority for Version 1.

## Stack

- Backend: Node.js, Express, PostgreSQL (`pg`), `dotenv` for configuration.
- Frontend: plain HTML, CSS and JavaScript, served by Express from `backend/public/`.

## Users

**Intended users:** Corporate Actions Operations Officers at banks and financial institutions. They use it on a desktop or laptop in an office, as part of their daily work: entering, reviewing, validating and tracking corporate action events, spotting missing or invalid information, and managing client notifications.

**In practice:** this is a learning and portfolio project, built on the owner's experience in Corporate Actions operations in banking. It shows how banking domain knowledge can be combined with technical skills.

## Product purpose

Track corporate action events through their lifecycle, so operations officers always know what stage each event is at and what still needs attention.

**Event types:** Version 1 covers **cash dividends only**. The structure should make it possible to add other types later (rights issues, tender offers, stock splits, mergers, exchange offers), but cash dividends must work properly first.

**Workflow:**
Event received → Review → Validate → Generate client notification letter → Review letter → Mark as sent → Complete

### Already built

- A form to enter a cash dividend event (event, security, key dates, dividend and holding details).
- Backend validation of mandatory fields (event ID, event type, ISIN, announcement date, source and event status), event type, ISIN format, currency format, dates, and non-negative dividend and holding values.
- An automatic processing status when the event is saved: `EVENT_CREATED` if all dividend and holding details are present, otherwise `PENDING_INFORMATION`.
- Rejection of duplicate event IDs.
- Known issue: the event is saved before the ISIN is checked against the securities table. See `knowledge/findings/events-are-saved-before-the-isin-is-checked.md`.

### Planned for the MVP (Version 1)

1. View corporate action events.
2. Search and filter events.
3. View event details.
4. See the event status.
5. Update the status to track progress through the workflow.
6. Identify missing or invalid information (partly built through the checks above).
7. Generate and review client notification letters.
8. Mark client letters as sent.

### What "done" means

**For one event:** an event is complete when all required information has been entered and validated, nothing is missing or invalid, the client notification letter has been generated and reviewed, the letter is marked as sent, and the status is set to Complete. The event status must be updated to Complete only after the required information is validated and the client letter is marked as sent.

**For Version 1:** all eight MVP features work for cash dividend events. It must be possible to demo the full workflow, from entering an event to completing it, with clear statuses and validation messages.

## What it is not

- **Not an email sender.** It generates and shows the letter for review. The user sends it through their normal channel and then marks it as sent in the app.
- **Not connected to external data.** Events are entered by hand. No data vendor feeds and no SWIFT message processing in Version 1.
- **Not a payments system.** No payment calculations and no payment processing.
- **No logins or user accounts in Version 1.** These may come in a later version.
- **Not multi-event-type yet.** Only cash dividends in Version 1.

## Principles

- **Accuracy over speed:** never save an event silently when required information is missing or invalid. Validate first, and if validation fails, don't save. Clearly show the problem.
- **Transparency:** always show which information is missing or invalid, and explain why it needs attention.
- **Simplicity:** keep the app simple, clear and easy to use. Focus on the core corporate actions workflow and leave out extra features.
- **Business accuracy:** use correct corporate actions terms (ISIN, ex-date, record date, payment date, event status) in the same way banking operations does.
- **Traceability:** record the date and time of every status change. If user accounts are added later, also record who made the change.

## Accessibility

- Text and colours have enough contrast to read easily (WCAG AA).
- Everything works with the keyboard alone (Tab, Enter), no mouse required.
- Every form field has a clear, visible label.
- Errors are always explained in words, never shown with colour alone.
