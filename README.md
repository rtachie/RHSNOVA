# RHSNOVA Solar Technologies Sdn. Bhd.

## Solar Energy Management System (SEMS)

BTS4493 Software Engineering Project

**[Open the live SEMS prototype](https://rtachie.github.io/RHSNOVA/)**

Use fictional data only. Records stay in the current browser.

The [Pages workflow](https://github.com/rtachie/RHSNOVA/actions/workflows/pages.yml) publishes only `prototype/` when changes to that folder reach `main`. Documentation-only changes skip deployment. To redeploy manually, run **Deploy SEMS prototype** from GitHub Actions on `main`.

## Task 3: Functional and Non-Functional Requirements

### Abdul Raziq bin Abdul Rashid

**Role:** Project Manager & System Analyst

**Module:** Customer Management

#### Functional Requirements

- **FR-01:** The system shall allow authorized staff to register a customer with name, phone and email, and generate a unique customer ID.

- **FR-02:** The system shall allow authorized staff to search customers by name or ID and update their contact information.

#### Non-Functional Requirement

- **NFR-01 (Security):** The system shall restrict customer and installation data to authorized staff using role-based access control and HTTPS for all application requests.
---

### Mohamad Hazim bin Jolkifli

*Role:* Database Engineer & Backend Developer

*Module:* Energy Records

#### Functional Requirements

- *FR-03:* The system shall allow authorized staff to record daily generated energy in kWh for a completed installation and date, rejecting negative values and duplicate installation-date entries.

- *FR-04:* The system shall allow authorized staff to filter energy records by installation and date range and display total generation in kWh.

#### Non-Functional Requirement

- *NFR-02 (Performance):* The system shall return customer searches and energy summaries within 2 seconds for at least 95% of requests under a test load of 20 concurrent users and 10,000 energy records.

### Wan Muhammad Syahir bin Abdul Rahman

*Role:* UI/UX Designer & QA Engineer

*Module:* Installation Management

#### Functional Requirements

- *FR-05:* The system shall allow authorized staff to create an installation project linked to an existing customer, with site, capacity in kWp and scheduled date.

- *FR-06:* The system shall allow authorized staff to view installation projects and update their status from Scheduled to In Progress to Completed.

#### Non-Functional Requirement

- *NFR-03 (Usability):* At least 4 of 5 representative staff users shall complete an installation status update within 60 seconds without assistance during usability testing.

## Interface designs

Compare the [three editable Figma frames](designs/figma-links.md) with the [customer](designs/customer-management/), [energy](designs/energy-records/) and [installation](designs/installation-management/) screens. Asterisks mark required fields. Each form keeps the guidance visible alongside validation messages.

## SEMS project materials
[Public proposal](Proposal.md) · [Checklist](PROJECT_CHECKLIST.md) · [Editable screens](designs/figma-links.md) · [Tests](tests/test-plan.md) · [Discussion](presentation/presentation-outline.md)

From the repository root run `python -m http.server 8743 --bind 127.0.0.1 --directory prototype` and open http://127.0.0.1:8743/ in one tab. Use fictional data only. A new private browser session provides fresh seed data. Do not open the files individually because local storage depends on origin.

For the proposed database, use the MySQL 8.4 client in an empty disposable schema. Source database/schema.sql then database/sample-data.sql. The example query should return 60.00. This is separate from the browser demo.

The team manually reviewed the AI-assisted materials. Original screenshots and unredacted submission files remain private. [Presentation](presentation/SEMS.pptx) · [Verified Pages deployment](https://github.com/rtachie/RHSNOVA/actions/runs/51322825356)

All six functional checks passed on the live prototype at b4831cd. To repeat them in PowerShell, set `$env:SEMS_URL="https://rtachie.github.io/RHSNOVA/"` before running the browser test. The prototype uses fictional data and browser storage. Production acceptance is still open.

With Node.js, Chrome and Playwright available, run `node tests/browser.cjs` while the loopback server is running. The checks use an isolated browser context.
