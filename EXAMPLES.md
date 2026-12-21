# Exemplos sintéticos / Synthetic examples

Todos os valores são fictícios. Casos auditáveis para conferência independente da versão 0.2; não são pareceres ou cálculos líquidos.

| Caso | Entradas principais | Resultado esperado | Observações |
| --- | --- | --- | --- |
| A – rescisão | R$ 3.000; saldo 15 dias; aviso 30 dias; 13º 6/12; férias proporcionais 6/12 | R$ 8.000 brutos (1.500 + 3.000 + 1.500 + 1.500 + 500) | sem descontos, impostos ou outras verbas |
| B – FGTS | base nominal R$ 42.000; depósitos R$ 2.000; base rescisória R$ 3.120 | FGTS devido R$ 3.360; diferença R$ 1.360; multa 40% R$ 1.248 | bases manuais distintas; não somar depósitos já recolhidos |
| C – extras | salário R$ 3.000; divisor 200; 20 horas a 50%; 25 dias úteis e 5 de repouso | hora normal R$ 15; HE R$ 450; DSR R$ 90 | apenas uma competência, quando DSR devido |
| D – aniversário | admissão 01/06/2025; comunicação 01/06/2026 | aviso proporcional sugerido 33 dias | se integralmente indenizado e devido |
| E – virada de ano | admissão 01/12/2026; comunicação 20/12/2026; aviso indenizado | data 19/01/2027; 13º 1/12 em 2026 e 1/12 em 2027 | sem abatimento de 13º já pago |
| F – corte de 15 dias | 16/11/2026 a 30/11/2026; sem projeção | 13º: 1/12 em 2026 | 15 dias inclusive |
| G – corte de 14 dias | 17/11/2026 a 30/11/2026; sem projeção | 13º: 0/12 em 2026 | 14 dias inclusive |

Run `node test.js` to execute the automated checks. See README for legal references, assumptions and limitations. If a result diverges from applicable law in a particular scenario, open an issue using only synthetic inputs.

## Version 0.3: integrated termination example

Fictional salary R$ 3,000; admission 01/06/2025; dismissal communication 20/11/2026; fully indemnified notice; one simple full vacation period unpaid; prior payments R$ 1,000. The projected end is 23/12/2026, 33 days' notice, 20 salary days, 12/12 of 13th salary, 7/12 proportional vacation. Gross R$ 14,633.33 and estimated direct balance R$ 13,633.33, before taxes. Full vacation periods must be verified manually.

Overtime example: R$ 2,200 salary, divisor 220, 20 hours at 50%, 10 hours at 100%, 25 working days and 5 rest days. Overtime R$ 500, DSR R$ 100, total R$ 600.
