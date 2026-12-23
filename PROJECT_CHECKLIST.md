# BTS4493 review status

| Task | Status | Evidence or remaining action |
| --- | --- | --- |
| 1 | Completed | Solar scope |
| 2 | Completed | Roles assigned |
| 3 | Completed | Original requirements integrated, verify report copy |
| 4 | Pending Review | Review proposed Flask and MySQL stack separately from the live demo |
| 5 | Pending Individual Contribution | Owners refine tables and execute SQL |
| 6 | Pending Review | Confirm effort and rate assumptions |
| 7 | Pending Individual Contribution | Three revised Figma frames exported and applied to Task 7. Owner approval pending. |
| 9 | Pending Individual Contribution | Six live checks passed. Each owner must review and rerun their pair. |
| 10 | Completed | Original history preserved. PR #2 enabled automatic GitHub Pages deployment. |
| 11 | Pending Individual Contribution | Personalize one concern each |
| 12 | Pending Individual Contribution | Read sources and replace draft opinions |
| 13 | Pending Review | Review sources and add genuine drafts if available |
| Part B | Pending Review | Rehearse the live demo, nine slides and Q&A |

Task 8 is not applicable. The brief skips it. PR #1 merged and the prototype is live on GitHub Pages. Local PDF and Word review copies await team approval before submission.

## Figma revision
The local website and Task 7 use the revised forms. All six Chrome cases passed locally, including checks for the new labels and guidance. Confirm the updated release on GitHub Pages after deployment.
## Live deployment and verification

**[Open SEMS](https://rtachie.github.io/RHSNOVA/)** · [Workflow run](https://github.com/rtachie/RHSNOVA/actions/runs/51301400949) · [Detailed observations](tests/test-plan.md)

| Check | Status | Evidence |
| --- | --- | --- |
| Automatic GitHub Pages deployment | Completed | Changes in prototype/ on main trigger GitHub Actions. The first attempt could not locate the uploaded files. Attempt 2 succeeded for 4ff4502. |
| Published files | Completed | All four pages, CSS and JavaScript matched the merged source. HTTPS is enabled. |
| TC-01 and TC-02 | Completed | Registered C1006, edited the contact and found it by ID. |
| TC-03 and TC-04 | Completed | Negative and duplicate readings rejected. The filtered total was 12.50 kWh and reset restored 366.50 kWh. |
| TC-05 and TC-06 | Completed | Created P106 and advanced it from Scheduled through In Progress to Completed. |
| Production verification | Pending Review | Native MySQL, authorization, transport, performance and timed staff usability remain open. |

These results cover the static prototype with fictional browser-local data. Individual assessment work still requires member approval.
