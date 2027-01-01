# Especialistas: Contingência Arbovirose

Passadas de especialistas aplicadas no nascimento, com evidência executavel:

- ESP-01 a ESP-07: selo de contagem, persistencia, sync periodico, camadas de cascata, foco e movimento reduzido, testados em `tests/esp01-07-2026-12-24.test.js` adaptado ao produto.
- ESP-16: teclado em uso, ordem de tabulacao e foco visível, `scripts/teclado-check.mjs`.
- ESP-17: lint real e format check reprovando de verdade.
- Qualidade A132: inventário de endpoints e contrato de dados em `tests/a132-qualidade.test.js`.
- Design A160: design-lint com ratchet de tokens.
- Segurança: CSP, sem innerHTML, entrada saneada, canario A49, secret scan e SAST no CI.
- Acessibilidade: axe em 3 viewports, alvos de 44px, contraste conferido.
- Dados: fonte e data por regra, frescor com validade, não publicado nunca zero.

## Arsenal aplicado (referência, decisão, evidência)

Ordem de Manoel em 31/12/2026: arsenal é para aplicar, não para colecionar.
Referências de ~/workspace/referencias-github-arsenal.md e da fila A108 da
varredura de 31/12/2026, com a decisão que cada uma sustentou neste produto.

- **n8n-io/n8n (arsenal, Automação)**
  - Decisão: Fluxo de contingência como etapas encadeadas com gatilho, não planilha solta.
  - Evidência: server.mjs multi-tenant e gatilhos por semana epidemiológica em src/lib/extra.js.
- **thanos-io/thanos (A108, séries longas)**
  - Decisão: Série epidemiológica tratada como série temporal com retenção e leitura por período.
  - Evidência: src/lib/extra.js com série por semana e projeção declarada como projeção.
- **prowler-cloud/prowler (arsenal, postura de nuvem)**
  - Decisão: Tenant isolado e superfície mínima no SaaS.
  - Evidência: server.mjs com isolamento por tenant provado em tests/.

## Vereditos ESP-01 a ESP-21 (correção 31/12/2026)
Referência, decisão e evidência por departamento; N/A só por superfície
inexistente.

| ID | Departamento | Veredito | Evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | Projeção InfoDengue-Mosqlimate de 866 mil casos prováveis e recomendação do Ministério da Saúde de 17/12/2026 virando gatilho por semana em `docs/PRODUTO.md` |
| ESP-02 | Arquitetura de software | PASSA | Núcleo puro em `src/lib/regras.js`, servidor multi-tenant em `server.mjs`, UI separada |
| ESP-03 | UX/UI/design system | PASSA | Sala de situação em papel de mapa, tokens próprios, sidebar corrigida sem corte |
| ESP-04 | Front-end | PASSA | Typecheck, console zero, textContent, estados carregando, vazio e erro |
| ESP-05 | Back-end/API | PASSA | Tenant isolado por município, papel leitor sem escrita, corpo limitado |
| ESP-06 | Dados/BI | PASSA | Fonte e data em cada projeção, intervalo declarado, frescor até 31/03/2027 |
| ESP-07 | Mobile | PASSA | Captura mobile 390 olhada, formulário tocável, PWA |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | Sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages, CI completo, uptime, SLO e rollback documentados |
| ESP-11 | Segurança ofensiva | PASSA | Fuzz de entrada, cross-tenant sem vazamento, JSON inválido recusado |
| ESP-12 | Segurança defensiva/AppSec | PASSA | Canário A49, CodeQL, Semgrep, Gitleaks, TruffleHog e ZAP no CI |
| ESP-13 | Privacidade/LGPD | PASSA | Só agregados municipais, nenhum caso individual coletado |
| ESP-14 | QA/testes todas camadas | PASSA | Coverage com threshold, mutação, axe, visual 3 viewports, antecipatórios |
| ESP-15 | Performance | PASSA | Budget medido no gate visual, fontes com subset |
| ESP-16 | Acessibilidade | PASSA | Axe 0 critical/serious, forced-colors, foco visível |
| ESP-17 | Código limpo/higiene | PASSA | Lint e typecheck reais, módulos sem monolito |
| ESP-18 | Documentação/DX | PASSA | Produto, design, matriz, runbook, SLO, arsenal e especialistas |
| ESP-19 | Release/supply chain | PASSA | Lockfile, SBOM, Actions por SHA com actions.lock |
| ESP-20 | Observabilidade/registro | PASSA | Uptime com issue, runbook específico, healthz do servidor |
| ESP-21 | Dados/ML/IA | PASSA | Projeção externa citada com intervalo e limite honesto, sem modelo próprio fingido |
