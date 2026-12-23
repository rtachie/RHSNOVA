# Test method and observations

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

## Supporting database check
A temporary SQLite adaptation of the three tables returned 60 kWh for the P101 seed query. It accepted zero output and rejected a duplicate day, negative output, an orphan project, an orphan reading, deletion of a referenced customer and zero capacity. The adaptation omitted engine options, secondary indexes, automatic numbering syntax and MySQL triggers. It cannot establish MySQL compatibility, trigger behaviour or concurrency safety.
