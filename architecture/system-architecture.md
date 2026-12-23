# Request and data flow

![Proposed production path and isolated demonstration](system-architecture.svg)
## Production proposal
Staff sign in over HTTPS. Flask checks session and role on every request. Customer staff maintain contacts, project staff update installations and energy staff enter production. Limit cross-module lookups to necessary IDs and labels.
For a reading, the service starts a transaction and locks the project row. It checks completion, validates the date and decimal precision, then inserts. A unique-key conflict rolls back the request and returns a duplicate message.
For reports, apply installation and date predicates before SUM. Show row counts to distinguish an empty period from measured zero.
## Demonstration
The browser stores fictional records in localStorage. A loopback server serves static files. There is no login, shared database, server authorization or secure transport demonstration. Concurrent edits across tabs may overwrite changes. Use one tab.
