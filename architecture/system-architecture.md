# Request and data flow

![Proposed shared system and live browser prototype](system-architecture.svg)
## Production proposal
Staff sign in over HTTPS. Flask checks session and role on every request. Customer staff maintain contacts, project staff update installations and energy staff enter production. Limit cross-module lookups to necessary IDs and labels.
For a reading, the service starts a transaction and locks the project row. It checks completion, validates the date and decimal precision, then inserts. A unique-key conflict rolls back the request and returns a duplicate message.
For reports, apply installation and date predicates before SUM. Show row counts to distinguish an empty period from measured zero.
## Live prototype on GitHub Pages
https://rtachie.github.io/RHSNOVA/

GitHub Pages serves the dashboard, customer directory, installation register and energy records over HTTPS. JavaScript validates entries and stores fictional data in the current browser. Use one tab to avoid conflicting edits. The demo has no login, role enforcement or shared database.
## Automatic deployment
When a change under prototype/ reaches main, GitHub Actions checks the six required files and JavaScript syntax. It packages only that folder and deploys it to Pages. Documentation-only updates skip deployment. Maintainers can also run Deploy SEMS prototype manually from main.
