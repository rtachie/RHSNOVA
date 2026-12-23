# customer data dictionary

Module owner: Abdul Raziq. All fields are NOT NULL.

| Field | SQL type | Constraint | Example |
| --- | --- | --- | --- |
| customer_id | INT UNSIGNED | PK, auto | 1001 |
| full_name | VARCHAR(100) | Nonblank | Lumen Studio |
| phone | VARCHAR(24) | Nonblank | 000-000-0000 |
| email | VARCHAR(254) | Nonblank | lumen@example.com |
## Field use
customer_id — Stable account key.

full_name — Display and search name.

phone — Contact number.

email — Contact address.
## Business rules
FR-01 and FR-02. Generate the ID once. Validate email and phone before saving. Duplicate names are allowed. Confirm identity by ID before editing. A leading wildcard search may require a scan.
