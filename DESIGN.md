---
name: Corporate Actions Event Tracker
description: Clean, calm and professional desktop tool for banking operations. Navy brand colour, light grey page, white cards, and colour used only for meaning.
colors:
  background: "#f3f5f7"
  surface: "#ffffff"
  text: "#1f2933"
  text-muted: "#52606d"
  accent: "#1f3b57"
  border-input: "#7b8794"
  focus: "#2f6fb0"
  status-progress-text: "#1f4e79"
  status-progress-bg: "#e3edf7"
  status-warning-text: "#7a4b00"
  status-warning-bg: "#fdf1d6"
  status-error-text: "#a12622"
  status-error-bg: "#fbe4e4"
  status-success-text: "#1e6b34"
  status-success-bg: "#e1f2e6"
fonts:
  body: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif
  heading: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif
---

# Design

The users are Corporate Actions Operations Officers who use the app all day on a desktop. Readability, clarity and accuracy come before decoration. Every screen should look like part of the same calm, professional banking tool.

Each section below separates **Existing today** (what is in `backend/public/` now) from **Target design** (agreed, not yet built). When you change UI, move it towards the target design.

## Colors

**Existing today:** navy heading (`#1f3b57`), a soft blue gradient background with decorative radial circles, a white semi-transparent form card, light grey input borders (`#ccc`), and a browser-default button. Success and error results look the same.

**Target design:**

| Token                     | Use it for                                                                           |
| ------------------------- | ------------------------------------------------------------------------------------ |
| `background` `#f3f5f7`    | Page background. Flat, with no gradient or decorative shapes.                        |
| `surface` `#ffffff`       | Cards, tables, forms, dialogs.                                                       |
| `text` `#1f2933`          | All normal text.                                                                     |
| `text-muted` `#52606d`    | Helper text, table column headers, secondary info.                                   |
| `accent` `#1f3b57` (navy) | Top navigation bar, headings, primary buttons, outlines of secondary buttons, links. |
| `border-input` `#7b8794`  | Input borders, so fields are clearly visible (3:1 contrast).                         |
| `focus` `#2f6fb0`         | Keyboard focus outline on every interactive element.                                 |

**Status colours: colour by meaning, not by workflow stage.** Use each as a light background with dark text, in a small badge, and always show the status text as well.

| Meaning                    | Colour                     | Statuses                                                    |
| -------------------------- | -------------------------- | ----------------------------------------------------------- |
| In progress, nothing wrong | Blue (`status-progress-*`) | Received, Review, Validate, Letter generated, Letter review |
| Needs attention            | Amber (`status-warning-*`) | Pending Information, and warning messages                   |
| Problem                    | Red (`status-error-*`)     | Validation errors, error messages                           |
| Step or event finished     | Green (`status-success-*`) | Sent, Complete, success messages                            |

**Sent** is green because the notification step is finished, even though the event isn't Complete yet.

Text and background colours must meet WCAG AA contrast requirements. Borders and focus outlines must also be clearly visible.

## Typography

**Existing today:** Arial for everything. Heading 32px, inputs 14px, button 16px, labels bold.

**Target design:**

- **Font:** the system font stack in the front matter. No web fonts to download.
- **Sizes:** body and form text 15px. Table text 14px. Page title (h1) about 24px, section headings (h2) about 18px. Labels semi-bold (600).
- **Line height:** about 1.5 for body text.
- **Numbers:** use same-width digits (`font-variant-numeric: tabular-nums`) for amounts, rates, holdings, IDs and dates, so columns line up.
- **Dates:** always ISO format `YYYY-MM-DD`, e.g. `2026-12-14`. Never `DD/MM/YYYY` or `MM/DD/YYYY`.
- **Money amounts:** three-letter currency code before the amount, thousands separator, e.g. `USD 1,250.00`.
- **Dividend rates:** keep every decimal place entered (e.g. `0.1875`). Never round or pad to 2 decimals.
- **Total holding:** the number of shares the client holds, not a money amount. For Version 1, show it as a whole number, with no currency code and no decimals. This is a Version 1 rule, not a permanent one: fractional shares may be supported in a future version, so don't build layouts or components that only work for whole numbers.
- **Tables:** right-align money amounts. Left-align text.

## Layout

**Existing today:** a single page with a centred column up to 1000px wide and 50px top padding. The form is a 2-column grid with each label to the left of its input, and section headings spanning the full width.

**Target design:**

- **Desktop first.** Designed for desktop and laptop screens. Mobile is not a priority for Version 1.
- **Top navigation bar:** slim, navy, full width. App name on the left, then links: **Events** and **New Event**. The current page's link is marked by more than colour (e.g. underline or bold).
- **Content width:** centred, up to about **1280px**, so tables have room.
- **Event list:** a **table**, not cards. One row per event, so users can compare many events. Search and filter controls go above the table.
- **Forms:** **label above each input**, with fields in **two columns**. Section headings (Event Information, Security Information, Important Dates, Dividend & Holding Information) span the full width.
- **Spacing:** use a 4px-based scale (4, 8, 12, 16, 24, 32px). About 24px padding inside cards, and 16px between form fields.

## Components

**Existing today:** there is no design system or component library. The UI is plain HTML elements (`form`, `label`, `input`, `button`, `h1`, `h2`) styled in one file, `backend/public/style.css`. Labels are not linked to their inputs (no `for`/`id` pairing). The result message is plain text in `#result`.

**Target design:** keep plain HTML, CSS and JavaScript, with no framework or component library. Put shared styles in `backend/public/style.css` and reuse them across pages:

- **Status badge:** small rounded pill with the status text, coloured by meaning (see Colors).
- **Primary button:** solid navy with white text. One per screen, for the main action (e.g. Create Event).
- **Secondary button:** white with a navy outline and navy text (e.g. Cancel, Back).
- **Required fields:** marked with an asterisk (_). One line at the top of each form explains: "Fields marked _ are required."
- **Error summary:** a red box at the top of the form, starting with the word "Error" and the number of problems, then a list of every problem.
- **Field error:** a red message directly below each wrong field, saying exactly what to fix (e.g. "ISIN must be 12 characters").
- **Message boxes:** green for success, amber for warnings (e.g. "Saved, but information is pending: payment date"), red for errors. Each starts with a word such as "Success", "Warning" or "Error", and may add an icon.
- **Data table:** white surface, muted column headers, 14px text, right-aligned amounts, a status badge column.

## Do's and don'ts

- Do keep the interface clean, simple and professional, suitable for daily banking operations.
- Do use colour only for meaning: blue in progress, amber needs attention, red error, green finished.
- Do always pair colour with words. Never show a status, error or warning through colour alone.
- Do explain errors precisely: which field is wrong and how to fix it.
- Do link every label to its input, and make everything work with the keyboard (Tab, Enter) with a visible focus outline.
- Do use correct corporate actions terms (ISIN, ex-date, record date, payment date) as banking operations uses them.
- Don't add gradients, decorative shapes, heavy shadows or animations.
- Don't give each workflow stage its own colour.
- Don't use ambiguous date formats such as `03/04/2026`.
- Don't round dividend rates.
- Don't add a UI framework or component library without agreeing it first.
- Don't design for mobile first. Desktop is the priority in Version 1.
