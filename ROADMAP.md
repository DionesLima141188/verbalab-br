# Roadmap / Plano de desenvolvimento

This roadmap describes planned work, not claims of existing features or guaranteed delivery. It is intentionally scoped for an initial six-month development cycle.

| Phase | Deliverable | Evidence of completion |
| --- | --- | --- |
| 1 | Independent legal and accounting review of current formula assumptions | Reviewed synthetic examples; documented legal references and corrections |
| 2 | Date-aware employment history and salary variations | Testable rules for calendar boundaries, unpaid intervals, salary changes and effective dates |
| 3 | Overtime and rest by competence, configurable collective rules | Explicit versioned parameters, coverage of atypical schedules and test matrix |
| 4 | Safeguards against overlapping amounts and configurable FGTS bases | Reconciled examples and separately identified direct vs. fund deposits |
| 5 | Accessible UI, bilingual docs and structured exports | Mobile usability and keyboard tests, readable results, local export |
| 6 | Community validation, regression coverage and versioned release | Public issue triage, contributor review, changelog and reproducible tests |

## Current state (v0.3)

Working browser calculator; separate termination, FGTS and overtime modules; integrated calendar-based termination estimate with notice, annual 13th-salary and proportional-vacation fractions; responsive tabbed interface, two overtime rates, local CSV/copy/print; MIT license; bilingual documentation; 49 automated synthetic checks. No confirmed external adoption or contribution metrics yet.

## Community needs

We seek genuine practitioner feedback and open-source contributions. We especially welcome independently calculated synthetic cases and reviews of statutory or collective-agreement assumptions. No client or real proceeding data should be posted.
