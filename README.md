# RHSNOVA Solar Technologies Sdn. Bhd.

## Solar Energy Management System (SEMS)

BTS4493 Software Engineering Project

## Task 3: Functional and Non-Functional Requirements

### Abdul Raziq bin Abdul Rashid (TG24007)

**Role:** Project Manager & System Analyst

**Module:** Customer Management

#### Functional Requirements

- **FR-01:** The system shall allow authorized staff to register a customer with name, phone and email, and generate a unique customer ID.

- **FR-02:** The system shall allow authorized staff to search customers by name or ID and update their contact information.

#### Non-Functional Requirement

- **NFR-01 (Security):** The system shall restrict customer and installation data to authorized staff using role-based access control and HTTPS for all application requests.
---

### Mohamad Hazim bin Jolkifli (TG24012)

*Role:* Database Engineer & Backend Developer

*Module:* Energy Records

#### Functional Requirements

- *FR-03:* The system shall allow authorized staff to record daily generated energy in kWh for a completed installation and date, rejecting negative values and duplicate installation-date entries.

- *FR-04:* The system shall allow authorized staff to filter energy records by installation and date range and display total generation in kWh.

#### Non-Functional Requirement

- *NFR-02 (Performance):* The system shall return customer searches and energy summaries within 2 seconds for at least 95% of requests under a test load of 20 concurrent users and 10,000 energy records.
