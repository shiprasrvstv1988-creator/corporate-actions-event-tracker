# Knowledge bank: start here

This folder keeps what we have learned about the project, so people and AI
agents don't have to work it out again. It has three parts: `decisions/` for
choices we made, `rules/` for things we must always or never do, and
`findings/` for things we observed, such as known issues. Each file covers one
topic and is named after its main point, so you can find it quickly.

Lessons that survive between sessions. One fact per file, ~150–250 words,
with front matter so stale facts can be found and replaced.

- **The file name is the claim**, so `ls knowledge/rules` already reads as a summary.
- Copy the folder's `_template.md` to start a new file.
- When a fact is no longer true, set `status: superseded` and link the file that replaces it, or delete it.

## Current files

Add a row here whenever you add a knowledge file.

| File                                                                                                      | About                                        | Status |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------- | ------ |
| [Events are saved before the ISIN is checked](findings/events-are-saved-before-the-isin-is-checked.md)    | An event with an unknown ISIN is still saved | Open   |
| [Total holding accepts decimals](findings/total-holding-accepts-decimals-but-v1-requires-whole-shares.md) | Version 1 should accept whole shares only    | Open   |

No decisions or rules have been recorded yet.
