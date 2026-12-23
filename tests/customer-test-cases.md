# Customer Management tests

Assigned to Abdul Raziq bin Abdul Rashid. Use the shared test plan and fictional seed in a fresh browser context.

## TC-01 / FR-01
| Attribute | Specification |
| --- | --- |
| Description | Register a customer |
| Objective | Check automatic unique ID allocation |
| Input | Demo Test, 000000000, demo@example.com |
| Expected result | C1006 appears once with the entered contacts. |

## TC-02 / FR-02
| Attribute | Specification |
| --- | --- |
| Description | Find and edit a contact |
| Objective | Check name and ID lookup preserve identity |
| Input | Search demo test, edit phone to 000000001, then search C1006 |
| Expected result | One matching row retains C1006 with the new phone. |
