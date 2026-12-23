# Energy Records tests

Assigned to Mohamad Hazim bin Jolkifli. Use the shared test plan and fictional seed in a fresh browser context.

## TC-03 / FR-03
| Attribute | Specification |
| --- | --- |
| Description | Enter a daily reading |
| Objective | Enforce completion, sign and uniqueness |
| Input | P106, 2026-11-13. Try −1, then 12.50, then 4 for the same key. |
| Expected result | Only completed projects are offered. Reject −1, accept 12.50 once and reject 4 as duplicate. |

## TC-04 / FR-04
| Attribute | Specification |
| --- | --- |
| Description | Filter and total |
| Objective | Verify inclusive boundaries and reset |
| Input | Select P106 and 2026-11-13 for both dates, then clear. |
| Expected result | One row totals 12.50 kWh. Clearing restores 366.50 kWh. |
