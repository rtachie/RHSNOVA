# Technology decisions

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
