# Test method and observations

## Planned execution
Start the static demo in Chrome with a fresh origin and one tab. Assume an authorized operator for the workflow. Execute TC-01, 02, 05, 06, 03 and 04 in that order. Preserve state between checks. On failure record actual data, browser and steps. Restart in a clean context after fixes.
## Observed browser results
| Case | Chrome automation observation |
| --- | --- |
| TC-01 | Save confirmed C1006. |
| TC-02 | ID search returned one row after the name-based edit. The new phone appeared. |
| TC-03 | The selector had three options. Negative input raised rangeUnderflow. The valid save succeeded and the duplicate warning appeared. |
| TC-04 | After reload, filtering showed one row and 12.50 kWh. Clearing showed 366.50 kWh. |
| TC-05 | P106 and Demo Test appeared in the project table. |
| TC-06 | Both status update messages appeared in sequence. |
The six scripted flows passed their assertions. The script did not independently assert every visual state or authorization. All four pages fit the body width at 1024, 1280 and 1440 pixels. MySQL execution, access control, load and staff usability studies remain open.

## Supporting database check
A temporary SQLite adaptation of the three tables returned 60 kWh for the P101 seed query. It accepted zero output and rejected a duplicate day, negative output, an orphan project, an orphan reading, deletion of a referenced customer and zero capacity. The adaptation omitted engine options, secondary indexes, automatic numbering syntax and MySQL triggers. It cannot establish MySQL compatibility, trigger behaviour or concurrency safety.
