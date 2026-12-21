# Contributing to VerbaLab BR / Como contribuir

VerbaLab BR welcomes developers, Brazilian labor-law practitioners, accountants, accessibility testers and translators. This is an early-stage project: review and feedback are as valuable as code.

## Safe contribution workflow

1. Open an issue describing an actual calculation problem, missing feature or accessibility barrier. For calculation bugs, include fictional inputs, expected output, observed output, applicable dates and legal source (statute, precedent or collective agreement).
2. Discuss the proposed interpretation and scope before changing a formula.
3. Create a fork, make a small change and add or update synthetic regression tests in `test.js`.
4. Run `node test.js` (Node.js 18+) and verify `index.html` in a modern browser at desktop and mobile widths.
5. Open a pull request. Explain the assumptions, test coverage and outstanding legal uncertainty. Do not claim that a formula covers cases that have not been validated.

Maintain existing privacy properties: no analytics, accounts, personal data persistence or server-side transmission. Do not embed secrets, client documents, real case files, names, payroll data, or information from confidential proceedings. Use synthetic or irreversibly anonymized examples only. Avoid dependencies unless justified.

## Revisão jurídica

Contribuições sobre regras de cálculo devem indicar hipótese de incidência, base, período de vigência e fonte oficial. Divergências jurídicas relevantes devem permanecer documentadas, em vez de ser ocultadas por uma regra automática. A ferramenta é indicativa, não substitui análise individual ou liquidação profissional.
