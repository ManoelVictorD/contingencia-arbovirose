# Contingência Arbovirose

SaaS multi-tenant executável localmente para secretaria municipal de saúde: população, série de casos, estoque e equipes entram, saem gatilhos por semana epidemiológica, lista de revisão do plano e alerta de estoque, com fonte e data em cada projeção e aviso de que projeção não é certeza. Caso fonte: projeção InfoDengue-Mosqlimate de cerca de 866 mil casos prováveis na temporada 2026/2027.

**Usar agora:** https://manoelvictord.github.io/contingencia-arbovirose/

## A dor

Plano de contingência, estoque de teste e escala de agente de endemias vivem em planilhas que não conversam com a projeção da temporada.

A projeção InfoDengue-Mosqlimate estima cerca de 866 mil casos prováveis de dengue na temporada 2026/2027, intervalo de 569 mil a 1,6 milhão, pico em abril/2027, sem incluir o efeito do El Niño muito forte; o Ministério da Saúde recomendou em 17/12/2026 revisar planos de contingência (Fiocruz/InfoDengue, 06/11/2026; Ministério da Saúde, Nota Informativa nº 15/2026).

## Como funciona

1. Conte o caso no formulario. Tudo roda neste aparelho, sem cadastro e sem enviar dado para servidor.
2. O resultado sai regra por regra, cada uma com fonte nomeada e data de conferência.
3. Você recebe lista de conferência, texto pronto para usar e roteiro passo a passo.
4. Salve conferências neste aparelho, exporte e importe em JSON, imprima ou copie o resumo.
5. A secao Explorar aprofunda o tema do tipo Nuvem/SaaS com a lógica pura testada deste repositorio.

Nunca pede senha, CPF ou cartao. Ferramenta educativa, sem vínculo com órgão público ou empresa citada. A decisão final e sempre de quem responde pelo caso, com a fonte oficial conferida.

## Fontes e validade

Regras conferidas em 31/12/2026, válidas até 31/03/2027. O teste de frescor reprova depois dessa data até as fontes serem reconferidas. Número que a fonte não pública aparece como não publicado, nunca como zero inventado.

- Fiocruz/InfoDengue-Mosqlimate, 06/11/2026: cerca de 866 mil casos prováveis na temporada 2026/2027, intervalo de 569 mil a 1,6 milhão, pico em abril/2027, sem o efeito do El Niño muito forte; projeção não é certeza (conferido em 2026-11-06).
- Ministério da Saúde, Nota Informativa nº 15/2026, 17/12/2026: intensificar prevenção e revisar planos de contingência diante do risco de aumento de dengue e chikungunya com o El Niño (conferido em 2026-12-17).
- Ministério da Saúde, vigilância das arboviroses: incidência por 100 mil habitantes e variação semanal orientam a leitura de cenário; os limiares desta ferramenta são parâmetros declarados de planejamento, não norma oficial (conferido em 2026-12-17).

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run test:coverage
npm run build
```

Gates do nascimento: lint, design-lint, knip, links, typecheck, testes com coverage, fuzz, gate visual com console silencioso, axe, regressão visual em 3 viewports e orçamento de performance. Workflows de CI, Pages, frescor, secret scan, Scorecard, ZAP e canario rodam no GitHub Actions.

## Estrutura

- `src/lib/dados.js`: fatos, fontes, campos e validade.
- `src/lib/regras.js`: regras de negocio puras e deterministicas.
- `src/lib/extra.js`: lógica pura da secao Explorar.
- `src/ui.js` e `src/extra-ui.js`: DOM só com createElement e textContent, sem innerHTML.
- `src/lib/store.js`: conferências salvas só no aparelho.
- `tests/`: regras, store, validators, UI, estática, frescor, extra, especialistas e qualidade.
- `docs/`: produto, design, arquitetura, matriz de testes, ameacas e operação.

## Segurança e privacidade

- Sem rede com dado do usuário, sem telemetria, sem conta.
- CSP restritiva, frame-buster, service worker só do shell.
- Entrada hostil vira texto ou erro legível, nunca marcacao nem excecao.
- **Canary token (A49) plantado em 31/12/2026:** https://pdwn7i302ky2x9uxioiacwl5v.canarytokens.com/ - tripwire de detecção de cópia indevida do repositorio. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Licença

MIT. Veja `LICENSE`.
