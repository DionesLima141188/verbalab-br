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
