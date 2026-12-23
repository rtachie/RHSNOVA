# Solar Energy Management System (SEMS)

RHSNOVA Solar Technologies Sdn. Bhd. • BTS4493 Software Engineering • 2026/2027, Semester 1

[Live demonstration](https://rtachie.github.io/RHSNOVA/) · [Repository](https://github.com/rtachie/RHSNOVA)

Public edition. The lecturer’s front pages, student IDs and private evidence remain in the local submission.

# Task 1 / Project topic and scope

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

# Task 2 / Company, Product Name and Team Responsibilities

RHSNOVA Solar Technologies Sdn. Bhd. proposes the Solar Energy Management System (SEMS). Staff can trace a reported total back to the site and then to the responsible customer account.
## Work allocation
| Member | Role | Module and responsibilities |
| --- | --- | --- |
| Abdul Raziq bin Abdul Rashid | Project Manager & System Analyst | Customer Management. Confirm scope, contact fields and traceability. Coordinate acceptance. |
| Mohamad Hazim bin Jolkifli | Database Engineer & Backend Developer | Energy Records. Define relational constraints, daily entry and totals. Review query performance. |
| Wan Muhammad Syahir bin Abdul Rahman | UI/UX Designer & QA Engineer | Installation Management. Design project transitions and accessible controls. Coordinate test evidence. |
## Handoffs
Raziq supplies the stable customer key to Syahir. Syahir supplies the completed project key to Hazim. Hazim returns the project identifier with each summary so staff can reconcile the result against the installation register.
## Review and authorship
The original Git commits verify each member’s requirements. The team reports manual review of the proposal. AI assistance supported drafting, interface design, implementation, testing and formatting. Other individual contributions are not independently established by those commits.

# Task 3 / Functional and Non-Functional Requirements

## Raziq / Customer Management
FR-01: The system shall allow authorized staff to register a customer with name, phone and email, and generate a unique customer ID.

FR-02: The system shall allow authorized staff to search customers by name or ID and update their contact information.

NFR-01 (Security): The system shall restrict customer and installation data to authorized staff using role-based access control and HTTPS for all application requests.

## Hazim / Energy Records
FR-03: The system shall allow authorized staff to record daily generated energy in kWh for a completed installation and date, rejecting negative values and duplicate installation-date entries.

FR-04: The system shall allow authorized staff to filter energy records by installation and date range and display total generation in kWh.

NFR-02 (Performance): The system shall return customer searches and energy summaries within 2 seconds for at least 95% of requests under a test load of 20 concurrent users and 10,000 energy records.

## Syahir / Installation Management
FR-05: The system shall allow authorized staff to create an installation project linked to an existing customer, with site, capacity in kWp and scheduled date.

FR-06: The system shall allow authorized staff to view installation projects and update their status from Scheduled to In Progress to Completed.

NFR-03 (Usability): At least 4 of 5 representative staff users shall complete an installation status update within 60 seconds without assistance during usability testing.

# Task 3 / Requirements traceability

| ID | Screen and action | Table or boundary | Verification |
| --- | --- | --- | --- |
| FR-01 | Customers / register | customer | TC-01 |
| FR-02 | Customers / search and edit | customer | TC-02 |
| FR-03 | Energy / add | installation, energy_record | TC-03 |
| FR-04 | Energy / filter and sum | energy_record | TC-04 |
| FR-05 | Installations / create | customer, installation | TC-05 |
| FR-06 | Installations / advance | installation | TC-06 |
| NFR-01 | Customer and project access | HTTPS and role checks | Access review |
| NFR-02 | Search and totals | Name and reading indexes | Load study |
| NFR-03 | Project next step | Status workflow | Timed study |
## Acceptance work still required
Access review. Exercise every protected route as anonymous, unauthorized and authorized staff. Verify denial without disclosure for the first two groups and inspect transport for all requests.
Load study. Seed 10,000 readings, run 20 simultaneous users and record wall time including errors. For each operation divide successful responses within two seconds by all attempts. Require at least 95%.
Timed study. Give five representative staff a project ID and requested status change. Time from prompt to correct saved state. Require four unaided completions within 60 seconds. Obtain permission before recording observations.

# Task 4 / Technology Stack and Justification

| Technology | Purpose and reason for selection | Limitation and response |
| --- | --- | --- |
| HTML5 | Native forms and tables give staff labelled inputs and keyboard controls. | Repeat validation on the server because browser checks can be bypassed. |
| CSS3 | Flexible layouts align fields at desktop widths. | Long site names need wrapping and width tests. |
| JavaScript | Immediate search, totals and inline feedback simplify entry. | Storage is local and editable. Use fictional data only. |
| Python / Flask | Request handlers can enforce roles and project rules in one place. | Requires secure session configuration and deployment. |
| MySQL 8.4 / InnoDB | Foreign keys, decimals and unique keys protect shared records. | Requires backups, migrations and concurrency tests. |
| Git / GitHub | Individual commits and pull requests preserve review history. | Public history persists. Inspect staged changes. |
| Figma | Editable frames let owners revise tasks together. | Screens alone cannot demonstrate validation. Exercise the prototype. |
## Styling decision
Bootstrap provides ready-made form components. The four screens share a small stylesheet, so a second styling system would require extra overrides. Reconsider Bootstrap if the component set expands.

# Task 4 / Request and data flow

![Proposed shared system and live browser prototype](architecture/system-architecture.svg)
## Production proposal
Staff sign in over HTTPS. Flask checks session and role on every request. Customer staff maintain contacts, project staff update installations and energy staff enter production. Limit cross-module lookups to necessary IDs and labels.
For a reading, the service starts a transaction and locks the project row. It checks completion, validates the date and decimal precision, then inserts. A unique-key conflict rolls back the request and returns a duplicate message.
For reports, apply installation and date predicates before SUM. Show row counts to distinguish an empty period from measured zero.
## Live prototype on GitHub Pages
https://rtachie.github.io/RHSNOVA/

GitHub Pages serves the dashboard, customer directory, installation register and energy records over HTTPS. JavaScript validates entries and stores fictional data in the current browser. Use one tab to avoid conflicting edits. The demo has no login, role enforcement or shared database.
## Automatic deployment
When a change under prototype/ reaches main, GitHub Actions checks the six required files and JavaScript syntax. It packages only that folder and deploys it to Pages. Documentation-only updates skip deployment. Maintainers can also run Deploy SEMS prototype manually from main.

# Task 5 / Database Design and Data Models

![Customer, installation and daily reading relationships](database/erd.svg)
## Why three tables?
A contact change affects one customer row even if that customer owns several projects. Each project carries its own capacity and schedule. A daily reading belongs to one project. The customer can therefore be found without repeating contact details in the energy history.
## Integrity rules
Foreign keys restrict deletion of referenced accounts and projects. The constraint `UNIQUE (installation_id, generation_date)` prevents duplicate readings for one installation on the same day, including concurrent inserts. Separate sites can report on the same date. A missing row means no reading was entered. Zero means staff recorded no production.
SQL triggers guard status transitions and reading eligibility. Operational roles should have insert and report access only for readings. A reviewed correction process would preserve the original and record who changed it.
## Implementation boundary
The schema and seed script target a fresh MySQL 8.4 database. Browser IDs display C or P before the numeric key. The demo stores hundredths of kWh as integers to avoid fractional addition errors.

# Task 5 / customer data dictionary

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

# Task 5 / installation data dictionary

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

# Task 5 / energy_record data dictionary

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

# Task 6 / Gantt Chart and Cost Estimation

![Proposed activity windows across 14 weeks](planning/gantt-chart.svg)
## Milestones and dependencies
Week 2. Raziq confirms scope and all nine statements with module owners.
Week 4. Hazim reviews the keys and data examples before frontend and backend work diverge.
Week 6. Syahir checks three screens against the agreed field list. Both development tracks use the same fictional examples.
Week 11. Integrate the customer-to-reading flow. If the service slips, retain the browser demo and report integration as open.
Week 12. Reconcile totals and record defects. Repeat affected checks after fixes.
Week 13. Review owners’ edits, references and the exported report. Rehearse at the table.
Week 14. Submit one approved PDF and present. This schedule estimates a full development cycle. Backend work is proposed and the presentation date needs confirmation.

# Task 6 / Cost estimate

All figures are planning assumptions in Malaysian ringgit. No prior budget was supplied. Labour is valued at RM 25 per person-hour across all three roles. Weeks overlap.

| Work item | Weeks | Quantity | RM |
| --- | --- | --- | --- |
| Requirements analysis | 2 | 18 h | 450 |
| System planning | 2 | 12 h | 300 |
| Database design | 2 | 18 h | 450 |
| UI and UX design | 3 | 24 h | 600 |
| Frontend development | 4 | 36 h | 900 |
| Backend development | 5 | 45 h | 1125 |
| System integration | 2 | 18 h | 450 |
| Testing | 2 | 24 h | 600 |
| Documentation | 12 | 30 h | 750 |
| Final presentation | 2 | 15 h | 375 |
| Hosting allowance | 12 | 3 × RM 40 | 120 |
| Subtotal |  | 240 h + hosting | 6120 |
| Contingency |  | 10% | 612 |
| Estimated total |  |  | 6732 |
Existing computers and education or free software access are assumed. The team averages 5.7 hours per person per week. The hosting allowance covers a proposed backend and excludes the static Pages demo. Labour represents effort value, not a payroll commitment. Each additional 10 hours adds RM 275 including contingency.

# Task 7 / Customer Management

Module owner: Abdul Raziq. Editable frame at https://www.figma.com/design/v76bnbdsjaxroDb9CV8Aix/SEMS?node-id=1-2
![Customer Management at 1440 × 1024](designs/customer-management/frame.png)
## Interaction and acceptance
FR-01 and FR-02. “Register New Customer” marks all three required fields with an asterisk. “Next Customer ID (Auto-generated)” previews the ID assigned on save. Use “Search by customer name or ID” to find and edit a contact without changing its ID.

# Task 7 / Energy Records

Module owner: Mohamad Hazim. Editable frame at https://www.figma.com/design/v76bnbdsjaxroDb9CV8Aix/SEMS?node-id=1-202
![Energy Records at 1440 × 1024](designs/energy-records/frame.png)
## Interaction and acceptance
FR-03 and FR-04. “Record Daily Energy Generation” requires a completed installation, date and energy in kWh. Zero is valid. Negative values and a second reading for the same installation and day are blocked. Use the installation and inclusive date filters to recalculate the total.

# Task 7 / Installation Management

Module owner: Wan Muhammad Syahir. Editable frame at https://www.figma.com/design/v76bnbdsjaxroDb9CV8Aix/SEMS?node-id=1-93
![Installation Management at 1440 × 1024](designs/installation-management/frame.png)
## Interaction and acceptance
FR-05 and FR-06. “Register New Installation Project” requires an existing customer, site, positive capacity and scheduled date. The form shows the status flow from Scheduled to In Progress to Completed. Start and Complete advance the project one step at a time.

# Task 9 / Customer Management tests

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

# Task 9 / Energy Records tests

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

# Task 9 / Installation Management tests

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

# Task 9 / Test method and observations

## Live verification • 6 of 6 passed

[Live prototype](https://rtachie.github.io/RHSNOVA/) · [GitHub Pages run 51322825356](https://github.com/rtachie/RHSNOVA/actions/runs/51322825356)

Chrome ran all six cases against the deployed Figma revision b4831cd with fictional data in a fresh session. The browser checks verified the headings, ten required field markers, ID preview, search prompt, guidance and body widths of 1024, 1280 and 1440 pixels. Cases ran in the order TC-01, 02, 05, 06, 03 and 04. The private submission contains six screenshots in Appendix B. The Actions run verifies publication. The separate browser run verifies the application.

| Case | Observed result on the live site |
| --- | --- |
| TC-01 | Pass. Saving Demo Test created C1006 and a sixth customer row. |
| TC-02 | Pass. Name search found the record. After editing, ID search returned one row with phone 000000001. |
| TC-03 | Pass. The selector listed only P101, P102 and P106. The form rejected −1, accepted 12.50 kWh and blocked a second value for the same site and day. |
| TC-04 | Pass. After reload, P106 on 13 November 2026 showed one row totalling 12.50 kWh. Clearing the filters restored 366.50 kWh. |
| TC-05 | Pass. Creating Lab A for C1006 registered P106 as Scheduled. |
| TC-06 | Pass. Start and Complete advanced P106 to In Progress and then Completed. The row offered no further transition. |

## Additional checks
All four pages fit widths of 1024, 1280 and 1440 pixels. Navigation, invalid contact feedback, reversed date ranges, zero generation and persisted edits passed. No failed network requests were observed during the run.
## Verification limits
A separate SQLite adaptation checked basic constraints. Native MySQL triggers and concurrency, production roles and transport, load performance and the timed staff study remain unverified.

# Task 10 / Repository and version control

https://github.com/rtachie/RHSNOVA
## Baseline
The public repository uses main. README.md contains the original requirements. The supplied evidence document covers creation, invitations, collaborator setup and individual edits. A fresh clone confirmed the following history in chronological order.
| Commit | Account | Change |
| --- | --- | --- |
| fd1df8e | rtachie | Initial commit |
| 8013d86 | rtachie | Add customer management requirements |
| 0652522 | hazim-246 | Add energy records requirements |
| f820cb7 | wsyahey10 | Add installation management requirements |
## Review boundary
Commit subjects and authors were checked against local Git history. The account mapping follows the supplied team record. GitHub also confirmed admin access for rtachie and write access for hazim-246 and wsyahey10 at review time.

## Release history

PR #1 added the project materials. PR #2 enabled automatic Pages deployment. PR #3 updated the documentation. [PR #4](https://github.com/rtachie/RHSNOVA/pull/4) merged the revised Figma forms and browser tests at [b4831cd](https://github.com/rtachie/RHSNOVA/commit/b4831cd16534fdc3d72a0142d1adbbb5ec6410b8).

## Deployment evidence

[GitHub Actions run 51322825356](https://github.com/rtachie/RHSNOVA/actions/runs/51322825356) succeeded on the push to main. All four HTML pages, CSS and JavaScript matched the published prototype. Documentation-only changes skip deployment. The original GitHub screenshots remain private in Appendix A.

## Live site
https://rtachie.github.io/RHSNOVA/

# Task 11 / Ethical Concerns

## Raziq — Contact Privacy
Reusing service phone numbers for promotions without permission changes the purpose of collection. Customers risk unwanted contact and staff could expose home locations.

Explain service use at registration. Separate optional marketing choices. Restrict access by role, encrypt transport and review retention. The analyst must document each field’s purpose and escalate disclosures.

## Hazim — Energy Integrity
An operator could replace a low reading with a plausible higher value. Customers and managers could make maintenance decisions on a false total even with a valid unique key.

Separate entry from correction approval. Preserve the old value, operator, timestamp and reason in an audit trail. Reconcile exceptions with meter evidence. The engineer must disclose uncertainty and investigate anomalies.

## Syahir — Accessible Status Controls
Colour-only badges or inaccessible buttons could exclude keyboard users and staff with limited colour perception. A false completion can expose a site to premature entry and mislead technicians.

Pair colour with text, retain visible focus and announce changes. Test with keyboard users and representative staff. The designer should document failed tasks and revise ambiguous controls before sign-off.

These ethical safeguards are proposed for the production version of SEMS to ensure responsible, secure and accessible system operations.

# Task 12 / Customer confidentiality

McCallister, E., Grance, T., & Scarfone, K. (2010). Guide to protecting the confidentiality of personally identifiable information (PII) (NIST SP 800-122). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-122
## Publication objective
Guide agencies in identifying and protecting personally identifiable information.
## Main contribution
The guidance links protection to disclosure impact and context. It recommends incident planning alongside safeguards. It does not determine Malaysian legal obligations.
## Application to SEMS
A phone number linked to a solar installation can identify both a person and a location. Review the combination when specifying fields for project staff.
## Individual Opinion
I believe that protecting customer information is essential for the Solar Energy Management System (SEMS). Based on this publication, I would incorporate role-based access control, secure data transmission using HTTPS and data minimization into the Customer Management module. Only authorized staff should be allowed to access and modify customer contact information. These measures would reduce the risk of unauthorized access and improve customer trust in the system.

# Task 12 / Interpreting solar production

Dobos, A. P. (2014). PVWatts version 5 manual (NREL/TP-6A20-62641). National Renewable Energy Laboratory. DOI 10.2172/1158421. https://www.osti.gov/biblio/1158421
## Publication objective
Explain how PVWatts estimates grid-connected photovoltaic production from limited inputs.
## Main contribution
The model combines several submodels and built-in assumptions. The same rated capacity can produce different estimates as conditions change. An estimate cannot establish an actual meter reading.
## Application to SEMS
Keep measured daily kWh separate from rated kWp. A future comparison would need site and weather inputs and consistent time intervals.
## Individual Opinion
I believe that the PVWatts energy estimation approach could enhance the Energy Records module of SEMS in future development. I would use estimated solar energy generation as a reference for comparing actual recorded energy production. Significant differences between estimated and actual generation could be flagged for further investigation. However, estimated values should remain separate from actual meter readings to maintain data accuracy and integrity. This approach could help staff identify potential performance issues and make better maintenance decisions.

# Task 12 / Accessible project updates

Campbell, A., Adams, C., Bradley Montgomery, R., Cooper, M., & Kirkpatrick, A. (Eds.). (2023, October 5). Web content accessibility guidelines (WCAG) 2.2. World Wide Web Consortium. https://www.w3.org/TR/2023/REC-WCAG22-20231005/
## Publication objective
Define testable web accessibility criteria applicable to a staff-facing installation register.
## Main contribution
The recommendation covers colour dependence, keyboard operation, visible focus and status messages in criteria 1.4.1, 2.1.1, 2.4.7 and 4.1.3. It provides guidance rather than measured SEMS usability results.
## Application to SEMS
Use explicit action labels and announce saved status. Test focus after a table refresh, especially when Complete disappears.
## Individual Opinion
I believe that implementing accessibility guidelines would improve the usability of the Installation Management module in SEMS. Based on WCAG 2.2, I would incorporate clear text labels, sufficient colour contrast, keyboard navigation and visible status indicators into the user interface. Installation statuses such as Scheduled, In Progress and Completed should be displayed using both text and colour. These improvements would help users understand project progress, reduce operational errors and provide a more accessible user experience.

# Task 13 / References

Campbell, A., Adams, C., Bradley Montgomery, R., Cooper, M., & Kirkpatrick, A. (Eds.). (2023, October 5). Web content accessibility guidelines (WCAG) 2.2. World Wide Web Consortium. https://www.w3.org/TR/2023/REC-WCAG22-20231005/

Dobos, A. P. (2014). PVWatts version 5 manual (NREL/TP-6A20-62641). National Renewable Energy Laboratory. DOI 10.2172/1158421. https://www.osti.gov/biblio/1158421

Figma. (n.d.). SEMS desktop review [AI-assisted design]. https://www.figma.com/design/v76bnbdsjaxroDb9CV8Aix/SEMS

Git. (n.d.). Git reference. https://git-scm.com/docs

GitHub. (n.d.). GitHub Docs. https://docs.github.com/

MDN contributors. (n.d.). Web technology for developers. MDN Web Docs. https://developer.mozilla.org/en-US/docs/Web

McCallister, E., Grance, T., & Scarfone, K. (2010). Guide to protecting the confidentiality of personally identifiable information (PII) (NIST SP 800-122). National Institute of Standards and Technology. https://doi.org/10.6028/NIST.SP.800-122

Microsoft. (n.d.). Playwright documentation. https://playwright.dev/

Oracle. (n.d.). MySQL 8.4 reference manual. https://dev.mysql.com/doc/refman/8.4/en/

Pallets. (n.d.). Flask documentation. https://flask.palletsprojects.com/

RHSNOVA project team. (n.d.). RHSNOVA [Requirements and commit history]. GitHub. https://github.com/rtachie/RHSNOVA

The Bootstrap Authors. (n.d.). Bootstrap documentation. https://getbootstrap.com/docs/
## Project materials
The architecture, ERD, schedule, interfaces and prototype code are AI-assisted project materials. The local report also uses the BTS4493 project brief (2026/27, Semester 1) and supplied GitHub Repository and Version Control document. No handwritten drafts were supplied.

## Appendix — Supporting evidence

[Design exports](designs/figma-links.md) · [Test observations](tests/test-plan.md) · [GitHub history](evidence/github/README.md)
