# Installation Management tests

Assigned to Wan Muhammad Syahir bin Abdul Rahman. Use the shared test plan and fictional seed in a fresh browser context.

## TC-05 / FR-05
| Attribute | Specification |
| --- | --- |
| Description | Register an installation |
| Objective | Check customer linkage and initial state |
| Input | C1006, Lab A, 9 kWp, 2026-11-12 |
| Expected result | P106 appears for Demo Test as Scheduled. |

## TC-06 / FR-06
| Attribute | Specification |
| --- | --- |
| Description | Advance a project |
| Objective | Check ordered transitions |
| Input | On P106 select Start and then Complete. |
| Expected result | Status moves to In Progress then Completed. No further action is available. |
