# energy_record data dictionary

Module owner: Mohamad Hazim. All fields are NOT NULL.

| Field | SQL type | Constraint | Example |
| --- | --- | --- | --- |
| record_id | INT UNSIGNED | PK, auto | 1 |
| installation_id | INT UNSIGNED | FK installation | 101 |
| generation_date | DATE | Unique per installation and date | 2026-11-01 |
| kwh | DECIMAL(10,2) | Zero or more | 32.00 |
## Field use
record_id — Reading key.

installation_id — Completed site.

generation_date — Local production day.

kwh — Daily output.
## Business rules
FR-03 and FR-04. The SQL key is `UNIQUE (installation_id, generation_date)`. Reject a second value for a project on the same day even if the value differs. Sum daily production across inclusive boundaries. Validate precision before SQL conversion.
