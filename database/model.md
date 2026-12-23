# Relational model

![Customer, installation and daily reading relationships](erd.svg)
## Why three tables?
A contact change affects one customer row even if that customer owns several projects. Each project carries its own capacity and schedule. A daily reading belongs to one project. The customer can therefore be found without repeating contact details in the energy history.
## Integrity rules
Foreign keys restrict deletion of referenced accounts and projects. The constraint `UNIQUE (installation_id, generation_date)` prevents duplicate readings for one installation on the same day, including concurrent inserts. Separate sites can report on the same date. A missing row means no reading was entered. Zero means staff recorded no production.
SQL triggers guard status transitions and reading eligibility. Operational roles should have insert and report access only for readings. A reviewed correction process would preserve the original and record who changed it.
## Implementation boundary
The schema and seed script target a fresh MySQL 8.4 database. Browser IDs display C or P before the numeric key. The demo stores hundredths of kWh as integers to avoid fractional addition errors.
