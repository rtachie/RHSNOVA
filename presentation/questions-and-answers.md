# Discussion prompts
## Why not store energy directly under the customer?
Two rooftops can produce different amounts on the same day. The project key preserves the site and lets one owner have multiple installations.
## Can two people save the same date?
Different sites can. For one site the proposed unique pair allows only one row. The local demo has no cross-tab concurrency guarantees.
## Why allow zero?
An outage can produce a measured zero. Missing data has no row. Neither implies a negative value.
## What prevents fake readings?
Range and uniqueness checks cannot establish authenticity. Restrict write access and compare disputed entries against source records using a reviewed audit trail.
## Why Flask and MySQL?
The workflow needs a small set of guarded transactions with relational constraints. Flask can coordinate those requests and MySQL can enforce keys even if two requests race.
## What did the team actually test?
All six Chrome workflows passed on the live site using fictional records. Production security, load, usability and live MySQL remain separate checks.
## How would you measure the performance target?
Run 20 users against 10,000 records, measure search and summary separately and count failures against the 95% within two seconds threshold.
## Is the budget a quotation?
No. The rate and hosting allowance are modelling assumptions. Local delivery removes RM 120 plus RM 12 contingency.
## How do changes reach the website?
GitHub Actions checks and publishes prototype/ to https://rtachie.github.io/RHSNOVA/ when prototype files change on main. Run 51322825356 deployed b4831cd successfully. All six public files matched the source.
## What does Git prove?
The history establishes three separate requirements commits. Those commits verify requirements authorship only.
## What if generation predates commissioning?
FR-03 checks current completion. A historical cutoff would need an actual completion date and an agreed backfill policy. A scheduled date alone cannot establish commissioning.

## How do the publications affect the design?
Raziq proposes role checks, HTTPS and data minimization. Hazim proposes comparing production against PVWatts estimates while keeping meter data separate. Syahir proposes labels, keyboard control and status text alongside colour. These are design commitments. Production testing remains open.
