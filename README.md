# Corporate Actions Event Tracker

A web application to help banking operations teams record, check and track corporate action events, starting with cash dividends.

The project is being developed with Claude Code as an AI coding agent, as part of my learning journey in AI-assisted software development.

## Project Overview

A corporate action is an event started by a company that affects its shareholders, such as a dividend payment, a stock split or a merger.

Operations teams at banks and financial institutions receive information about these events from different sources. For each event, they need to check that the details are complete and correct, follow it through several stages, and notify the clients who are affected. When information is missing or wrong, such as an incorrect ISIN or payment date, it can cause problems later in the process.

The Corporate Actions Event Tracker is designed to bring this work into one place. Its objective is to help an operations officer see what stage each event has reached, what information is missing or invalid, and what still needs to be done.

## Project Purpose

The project aims to turn a real banking operations process into a clear and simple application. It focuses on three things:

- **Accuracy:** checking event information before it is used
- **Visibility:** making the status of each event easy to see
- **Control:** guiding each event from receipt to client notification and completion

It also shows how business analysis can be carried through to working software, from understanding a process to designing and building an application for it.

## AI-Assisted Development & Learning

I started this project with a basic working cash dividend application and my knowledge of banking operations. I am now learning AI-assisted software development, using Claude Code as my AI coding agent.

So far, I have set up the project context and documentation that Claude Code uses:

- [AGENTS.md](AGENTS.md) gives the project summary, commands and rules.
- [CLAUDE.md](CLAUDE.md) loads AGENTS.md when Claude Code starts.
- [PRODUCT.md](PRODUCT.md) describes the requirements and scope.
- [DESIGN.md](DESIGN.md) describes how the interface should look.
- The [knowledge](knowledge/README.md) folder records findings from earlier work.

This documentation provides Claude Code with the project context, requirements, design guidelines and findings it needs when working on the project across different sessions.

My next step is to continue developing the application with Claude Code: using it to investigate issues, plan changes, write and review code, and test improvements. My goal is to build my AI skills while making sure I understand each change and take ownership of the development process.

## Scope

Version 1 covers cash dividends only. The intended workflow follows an event from the time it is received, through review and validation, to preparing the client notification letter and completing the event.

Starting with one event type keeps the first version focused. Other types, such as stock splits, rights issues, tender offers and mergers, may be added later.

The full scope and requirements are described in [PRODUCT.md](PRODUCT.md).

## Current Development Status

The project is in development. At this stage, a cash dividend event can be entered through a web form, checked and saved to a database. The later steps of the workflow, including event tracking and client notification letters, have not been built yet.

## Technology Stack

| Area          | Technology                                    |
| ------------- | --------------------------------------------- |
| Frontend      | HTML, CSS and JavaScript, without a framework |
| Backend       | Node.js and Express                           |
| Database      | PostgreSQL, using the `pg` package            |
| Configuration | `dotenv`                                      |

## Project Structure

```
├── backend/
│   ├── server.js        Express server, validation and API routes
│   ├── package.json     Dependencies and scripts
│   └── public/          Web page: index.html, style.css and app.js
├── docs/
│   ├── terms.md         Project terms (to be completed)
│   └── handovers/       Notes for continuing work between sessions
├── knowledge/           Findings, decisions and rules
├── README.md            Introduction to the project (this file)
├── PRODUCT.md           Scope, users, workflow and principles
├── DESIGN.md            Current and target design of the interface
├── AGENTS.md            Instructions for AI coding assistants
├── CLAUDE.md            Loads AGENTS.md for Claude Code
└── .gitignore           Files that Git should not include
```

## Getting Started

### What you need

- Node.js 18 or later
- npm
- PostgreSQL

### 1. Get the code and install the dependencies

```bash
git clone https://github.com/shiprasrvstv1988-creator/corporate-actions-event-tracker.git
cd corporate-actions-event-tracker/backend
npm install
```

### 2. Prepare the database

**The repository does not include a database setup script yet**, so the tables have to be created by hand in a PostgreSQL database. The application uses these tables and columns:

| Table                  | Columns used by the application                                                                                                                                                                                                  |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `securities`           | `isin`, `security_name`                                                                                                                                                                                                          |
| `cash_dividend_events` | `event_id`, `isin`, `event_type`, `announcement_date`, `ex_date`, `record_date`, `payment_date`, `dividend_amount`, `currency`, `event_status`, `total_holding`, `holding_date`, `holding_source`, `processing_status`, `source` |

`event_id` must be unique, because the application relies on this to reject duplicate events. The `securities` table must contain the ISIN of any security you want to use.

### 3. Add your database settings

Create a file named `.env` in the `backend` folder and fill in your own values:

```
DB_HOST=
DB_PORT=
DB_NAME=
DB_USER=
DB_PASSWORD=
```

Git ignores this file. Do not commit it, because it contains your password.

### 4. Start the application

From the `backend` folder, run:

```bash
npm start
```

Then open <http://localhost:3000> to see the form. To check the database connection, open <http://localhost:3000/db-test>.

## Learning Project

This is a learning and portfolio project, based on practical experience in corporate actions operations in banking. It shows how knowledge of a business process can be combined with business analysis and software development.

It is not a production system and should not be used to process real client or financial data.
