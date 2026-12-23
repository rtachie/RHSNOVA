# installation data dictionary

Module owner: Wan Muhammad Syahir. All fields are NOT NULL.

| Field | SQL type | Constraint | Example |
| --- | --- | --- | --- |
| installation_id | INT UNSIGNED | PK, auto | 101 |
| customer_id | INT UNSIGNED | FK customer | 1001 |
| site | VARCHAR(160) | Nonblank | North roof |
| capacity_kwp | DECIMAL(10,2) | Above zero | 12.00 |
| scheduled_date | DATE | Required | 2026-10-01 |
| status | VARCHAR(16) | Three states | Completed |
## Field use
installation_id — Project key.

customer_id — Account owner.

site — Location label.

capacity_kwp — Peak rating.

scheduled_date — Planned visit.

status — Workflow stage.
## Business rules
FR-05 and FR-06. Resolve the customer first. Schedule each new project, then advance to In Progress and finally Completed. Reject skipped and reverse transitions.
