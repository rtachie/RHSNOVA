# Approved requirements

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
