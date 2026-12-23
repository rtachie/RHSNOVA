# Project topic and scope

RHSNOVA needs a way to manage energy records and business operations for a solar company. SEMS follows one customer from registration through installation to daily generation reporting.
## The problem
Consider a customer with two rooftops. A reading filed under the customer name alone cannot identify which site produced the energy. If two operators copy the same reading into separate sheets, the total can double-count a day. A changed phone number can also leave a work order pointing to obsolete contact details. These are design scenarios for the proposal.
## Proposed solution
Staff register the customer once. A stable ID connects that customer to each project. A project becomes eligible for daily readings only after staff mark it Completed. Reports sum readings for the selected installation and inclusive dates.
## Objectives
1. Find an account by name or ID and correct its contact information without recreating its projects.
2. Show the next valid step on each work order and preserve the link to its site.
3. Reject duplicate readings and negative generation before they distort a total.
## Boundaries
The proposal covers staff entry, status tracking and historical reporting. Daily production is measured in kWh and rated capacity in kWp. Billing, live inverter control, automated meter ingestion and forecasting are outside this release.
