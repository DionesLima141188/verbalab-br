# VerbaLab BR

**Demo:** https://dioneslima141188.github.io/verbalab-br/ · **v0.2**

[Português](#português) | [English](#english)

## Português

Projeto experimental de código aberto para estimativas transparentes de verbas trabalhistas brasileiras. Desenvolvido para apoiar a compreensão dos cálculos por profissionais e trabalhadores, sem coleta de dados.

### Como usar

Abra `index.html` no navegador (mantenha `calc.js` na mesma pasta). Não é necessário instalar dependências nem utilizar servidor. Os campos começam com um exemplo totalmente fictício.

- Rescisão: saldo salarial, aviso indenizado, 13º, férias simples/em dobro/proporcionais com 1/3 e abatimento de pagamentos informados;
- FGTS: estimativa nominal de depósitos de 8%, diferença e multa sobre a base rescisória informada pelo usuário;
- Jornada: horas extras e DSR estimado para uma única competência.
- Auxiliar de datas: aviso proporcional, projeção do aviso integralmente indenizado e avos de 13º por ano.
- Exportação CSV dos resultados (local, sem envio de dados).

### Premissas e limites

A ferramenta não determina a modalidade de ruptura, nem quais parcelas são devidas; os dias, avos, médias, períodos de férias em dobro, divisor, adicional e bases devem ser conferidos pelo usuário conforme o contrato, a legislação vigente, a CCT e os documentos. Os três módulos são independentes para evitar dupla contagem. Não agrega FGTS a valores de pagamento direto. A mesma remuneração mensal é aplicada a todas as verbas: se bases legais forem diferentes, faça simulações independentes. O salário-hora é mantido sem arredondamento intermediário e os resultados monetários são arredondados em centavos. Férias em dobro são consideradas somente quando juridicamente devidas; não por mero atraso do seu pagamento. Avos de 13º e férias devem incluir a projeção do aviso, quando cabível. O módulo FGTS usa base manual e taxa de 8%, não cobre regimes especiais; multa usa base independente, inclusive depósitos já feitos e exclusão da projeção do aviso indenizado. Não calcula atualização, juros, INSS, IRRF, adicionais especiais, CCT automaticamente, descontos legais, multas 467/477, prescrição ou todos os reflexos. DSR: fórmula simplificada (valor de extras / dias úteis × dias de repouso e feriados) para uma competência; respeite a regra aplicável.

O auxiliar de datas considera apenas contrato contínuo: não analisa suspensão, ausências, aviso misto, regras especiais ou modalidade de ruptura. O aniversário de 29 de fevereiro é tratado como 28 de fevereiro em anos comuns, uma convenção computacional a confirmar no caso concreto. Calcule separadamente 13º já pago. A projeção exclui a data inicial e inclui a final (Súmula 380/TST). O auxiliar retorna avos do ano da comunicação e do ano da projeção, não apura férias automaticamente e não atualiza os módulos financeiros.

### Referências

- CLT: https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm
- Constituição Federal: https://www.planalto.gov.br/ccivil_03/constituicao/constituicaocompilado.htm
- Lei 4.090/1962: https://www.planalto.gov.br/ccivil_03/leis/l4090.htm
- Lei 8.036/1990: https://www.planalto.gov.br/ccivil_03/leis/l8036compilada.htm
- Lei 12.506/2011: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12506.htm
- TST, Súmula 380: https://www.tst.jus.br/documents/10157/63003/Livro-Internet.pdf
- TST, Tema 255: https://jurisprudencia-backend.tst.jus.br/rest/documentos/a902e3fcfa58e661b429794484419a17

### Testes

Execute `node test.js` (Node.js 18+). Há 24 verificações automatizadas: caso fictício, pagamentos, depósitos excedentes, multa alternativa, férias, limites, anos bissextos, projeção e corte de 15 dias do 13º. Consulte [casos de teste](EXAMPLES.md) para reproduzir resultados.

### Próximos passos

O [plano de desenvolvimento](ROADMAP.md) prioriza validação jurídica e contábil independente, cálculos por competência com variação salarial, reflexos sem duplicidade e acessibilidade. Consulte o [guia de contribuição](CONTRIBUTING.md). Não envie dados reais de processos ou clientes.

## English

VerbaLab BR is an early-stage, privacy-conscious, open-source Brazilian labor entitlement estimator. The prototype runs locally in any modern browser, without dependencies or user-data collection. It models termination pay, FGTS deposits and termination penalties, and monthly overtime/rest estimates as separate modules with transparent inputs and outputs. It does not replace legal or accounting advice. Version 0.2 includes a calendar helper for indemnified notice and annual 13th-salary fractions, local CSV export, and 24 synthetic checks; actual adoption and external contributors are not yet established.

Our next priorities are independent legal validation, date-aware entitlement calculations, salary-history support, reliable statutory and collective-agreement rules, a comprehensive test suite, and accessible documentation. Please contribute only synthetic or anonymized examples.

License: MIT (see LICENSE).
