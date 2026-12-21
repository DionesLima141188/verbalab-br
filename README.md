# VerbaLab BR

**Demo:** https://dioneslima141188.github.io/verbalab-br/ · **v0.3**

[Português](#português) | [English](#english)

## Português

Projeto experimental de código aberto para estimativas transparentes de verbas trabalhistas brasileiras. Desenvolvido para apoiar a compreensão dos cálculos por profissionais e trabalhadores, sem coleta de dados.

### Como usar

Abra `index.html` no navegador (mantenha `calc.js` na mesma pasta). Não é necessário instalar dependências nem utilizar servidor. Os campos começam vazios; cada aba tem um botão para abrir um exemplo totalmente fictício.

- **Rescisão:** informe remuneração, modalidade (dispensa sem justa causa, rescisão indireta reconhecida ou pedido de demissão), datas e aviso. O sistema estima saldo salarial, aviso, 13º por ano e férias proporcionais, com ajustes manuais para períodos integrais, dias, avos e valores pagos.
- **FGTS:** depósitos nominais de 8%, diferença e multa sobre base rescisória informada, independentemente das verbas diretas.
- **Horas extras:** dois adicionais configuráveis e DSR, em uma competência.
- **Resultados:** memória de cálculo por aba, cópia, CSV e impressão/PDF. Layout adaptável, sem cadastro, dependências ou transmissão dos dados preenchidos.

### Premissas e limites

Esta é uma estimativa preliminar, não um sistema de liquidação judicial. O usuário escolhe a modalidade; a ferramenta não reconhece rescisão indireta ou determina direitos. Considera contrato contínuo, remuneração uniforme e mês salarial de 30 dias (sugestão de saldo ajustável). A data indicada é a comunicação para aviso integralmente indenizado e o último dia efetivo para aviso trabalhado ou quando informados dias indenizados restantes. O aviso proporcional, quando integralmente indenizado, usa anos completos na comunicação e é limitado a 90 dias. A projeção exclui a data inicial e inclui a final; em aviso misto, informe os dias restantes devidos. Pedido de demissão não gera aviso indenizado a favor do empregado neste modelo; eventuais descontos devem ser informados manualmente. Não cobre justa causa, acordo, experiência ou regimes especiais.

O 13º é estimado no ano da saída e, havendo projeção, no ano seguinte, por meses com ao menos 15 dias de vínculo. Não apura 13º atrasado de anos anteriores; deduza pagamentos comprovados (inclusive adiantamentos) no campo único de pagamentos, sem duplicidade. As férias proporcionais usam meses completos do ciclo aquisitivo e fração residual de pelo menos 15 dias; a data final é inclusiva. No aniversário de 29 de fevereiro em ano comum usa-se 28 de fevereiro como convenção computacional a confirmar. Valores de períodos integrais são lançados pelo usuário após análise de gozo e concessão; a contagem de períodos adquiridos não indica saldo pendente. Férias em dobro somente quando juridicamente devidas. A ferramenta aceita ajuste de dias e avos, não avalia faltas, suspensões, afastamentos ou histórico salarial.

Os três módulos são independentes para evitar dupla contagem. FGTS de 8% e multa sobre base manual distinta, observada a exclusão da projeção do aviso indenizado (Tema 255/TST); não confunda saldo da conta, diferença de depósitos e base para multa. Horas extras e DSR utilizam uma competência e divisor e adicionais informados. Não calcula automaticamente INSS, IRRF, juros, atualização, prescrição, multas 467/477, reflexos completos, CCT ou estabilidade. Confira todas as bases e valores antes de usar em peças ou negociações.

### Referências

- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm
- Constituição Federal: https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm
- Lei 4.090/1962: https://www.planalto.gov.br/ccivil_03/leis/l4090.htm
- Lei 8.036/1990: https://www.planalto.gov.br/ccivil_03/leis/l8036compilada.htm
- Lei 12.506/2011: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm
- TST, Súmula 380: https://www.tst.jus.br/documents/10157/63003/Livro-Internet.pdf
- TST, Tema 255: https://jurisprudencia-backend.tst.jus.br/rest/documentos/a902e3fcfa58e661b429794484419a17

### Testes

Execute `node test.js` (Node.js 18+). Há 49 verificações automatizadas: cálculos anteriores, projeção, virada de ano, períodos de férias, cortes de 15 dias, saldo do mês, modalidades, ajustes, FGTS e dois adicionais de horas extras. Consulte [casos de teste](EXAMPLES.md) para reproduzir resultados.

### Próximos passos

O [plano de desenvolvimento](ROADMAP.md) prioriza validação jurídica e contábil independente, cálculos por competência com variação salarial, reflexos sem duplicidade e acessibilidade. Consulte o [guia de contribuição](CONTRIBUTING.md). Não envie dados reais de processos ou clientes.

## English

VerbaLab BR is an early-stage, privacy-conscious, open-source Brazilian labor entitlement estimator. The prototype runs locally in any modern browser, without dependencies or user-data collection. It models termination pay, FGTS deposits and termination penalties, and monthly overtime/rest estimates as separate modules with transparent inputs and outputs. It does not replace legal or accounting advice. Version 0.3 integrates notice projection, 13th-salary fractions by year, and proportional vacation estimates into the termination workflow, adds adjustable fields, a responsive layout, two overtime rates, local copying/CSV/printing, and 49 synthetic checks. Actual adoption and external contributors are not yet established.

Our next priorities are independent legal validation, date-aware entitlement calculations, salary-history support, reliable statutory and collective-agreement rules, a comprehensive test suite, and accessible documentation. Please contribute only synthetic or anonymized examples.

License: MIT (see LICENSE).
