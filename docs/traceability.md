# Requirements traceability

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
