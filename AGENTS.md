# Read before modifying SEMS
BTS4493 Software Engineering, Semester 1 2026/27. RHSNOVA Solar Technologies Sdn. Bhd. proposes a web-based Solar Energy Management System. The lecturer brief in the parent workspace controls assessment. Keep it private. Week 14 submission consists of a single reviewed PDF and a recorded table discussion with 10 minutes speaking and 5 minutes Q&A. Preserve numbering 1–7 and 9–13.
## Owners
| Member | Account | Role | Module |
| --- | --- | --- | --- |
| Abdul Raziq bin Abdul Rashid | rtachie | Project Manager & System Analyst | Customer Management |
| Mohamad Hazim bin Jolkifli | hazim-246 | Database Engineer & Backend Developer | Energy Records |
| Wan Muhammad Syahir bin Abdul Rahman | wsyahey10 | UI/UX Designer & QA Engineer | Installation Management |
Each owner contributes two FRs, one NFR, one table, one UI, two tests, one ethical concern and one publication with personal opinion. Require substantive member edits and approval. Never attribute generated drafts to independent student work.
## Locked baseline
FR-01: The system shall allow authorized staff to register a customer with name, phone and email, and generate a unique customer ID.

FR-02: The system shall allow authorized staff to search customers by name or ID and update their contact information.

NFR-01 (Security): The system shall restrict customer and installation data to authorized staff using role-based access control and HTTPS for all application requests.

FR-03: The system shall allow authorized staff to record daily generated energy in kWh for a completed installation and date, rejecting negative values and duplicate installation-date entries.

FR-04: The system shall allow authorized staff to filter energy records by installation and date range and display total generation in kWh.

NFR-02 (Performance): The system shall return customer searches and energy summaries within 2 seconds for at least 95% of requests under a test load of 20 concurrent users and 10,000 energy records.

FR-05: The system shall allow authorized staff to create an installation project linked to an existing customer, with site, capacity in kWp and scheduled date.

FR-06: The system shall allow authorized staff to view installation projects and update their status from Scheduled to In Progress to Completed.

NFR-03 (Usability): At least 4 of 5 representative staff users shall complete an installation status update within 60 seconds without assistance during usability testing.
## Map and conventions
README.md is the original Task 3 record. docs/ holds tasks 1–4 and traceability. architecture/ explains the two runtimes. database/ contains MySQL 8.4 DDL, seed and ERD. planning/ holds weeks, milestones and RM calculations. designs/ holds frames and links for Task 7. prototype/ is static HTML5, CSS and strict JavaScript. tests/ separates planned pairs from observed checks. evidence/github/ documents Task 10. ethics/, research/ and references/ cover 11–13. presentation/ has Part B. Keep Proposal.md synchronized with source sections.
Use English, APA 7, descriptive headings, figure captions, ISO dates and units. Keep the 1440 × 1024 green navigation, pale surfaces, solar yellow accent, visible labels, keyboard access and text states. Escape user values. Use stable IDs, two decimal places and foreign keys. Keep the demo fictional and separate from production security.
Run six cases in test-plan order. Check duplicates, negative values, inclusive filters, transitions and reloads. Record only observed outcomes. Keep NFR studies separate. Review rendered pages and diagrams after changes.
## Git and privacy
Start a dedicated branch from current main. The submission review branch is finalization/submission-review. Preserve original commits. Inspect staged files and metadata, show diff and await explicit approval before commit and push. Open a review PR after authorized push. Never force-push, impersonate or merge without permission. Keep secrets, private contact details, new student identifiers, original evidence, lecturer files, private reports and full articles outside Git. Track changes in CHANGELOG.md and PROJECT_CHECKLIST.md. Only owners can approve their material.

## Submission conventions
The parent PROJECT folder holds the original brief and authentic evidence. Submission/ beside this repository holds RHSNOVA_SEMS_Proposal_FINAL.docx, its PDF and RHSNOVA_SEMS_Presentation_FINAL.pptx. Local/FinalQA/ contains the manual source snapshot, test captures and audit files. Compare dates and content before editing. Never rebuild over handwritten or manually revised content from an older generator. Preserve the three opinions verbatim unless instructed.
Use the first two pages of the lecturer brief and exclude the question pages. Follow with title, contents, tasks and evidence. Format editable text in black Times New Roman. Use 14 pt bold headings, 12 pt bold subheadings, justified 12 pt body with 1.5 spacing, 10–12 pt tables and 10–11 pt captions. Use A4 and one-inch report margins. Keep original image colours. Export from Word and check all pages, references and clickable links. Use black Times New Roman in the deck and keep IDs in the private edition only.
Keep public Markdown synchronized with confirmed corrections and exclude sensitive evidence. Do not publish private PDFs, Word files, student contact details or restricted materials. Review the staged file list, diff and proposed deletions. Await explicit approval for publication, merge and permanent cleanup. Only prototype/ changes should trigger Pages. Verify live tests separately from deployment. Do not mark attendance or submission complete without evidence.
