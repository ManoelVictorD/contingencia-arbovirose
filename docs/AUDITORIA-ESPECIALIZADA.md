# Auditoria especializada: Contingência Arbovirose

Lentes aplicadas: segurança de aplicação, privacidade e LGPD, acessibilidade, performance, dados e frescor, design e narrativa, operação e rollback. Achado corrigivel entra na mesma passada e e reverificado; nada fica como excecao registrada sem correcao. Evidencia executavel mora em `tests/`, `scripts/` e nos workflows do CI.

## Vereditos AUD-01 a AUD-09 (correção 31/12/2026, auditoria das 22:40)
Reauditoria com capturas olhadas; defeito encontrado na sidebar desktop
foi corrigido nesta passada e a baseline visual refeita com revisão.

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Sala de situação municipal em papel de mapa, verde de campanha e grade de semanas epidemiológicas, tokens em `docs/DESIGN.md`; folha de contato contra irmãos sem arquétipo repetido |
| AUD-02 Layout visual | PASSA | Screenshot desktop 1440, tablet 768 e mobile 390 olhados; sidebar desktop cortava o título e foi corrigida nesta passada, baseline refeita e rubrica sem sobreposição, corte ou overflow |
| AUD-03 UX/navegação | PASSA | Percurso exercitado do formulário ao gatilho nos 3 viewports, navegação por âncoras da sala de situação, foco visível e estados carregando, vazio e erro testados |
| AUD-04 Acessibilidade/performance | PASSA | Axe real sem critical/serious nos 3 viewports, contraste AA do verde sobre papel, budget de performance medido e forced-colors presente em `src/styles.css` |
| AUD-05 Front-end/código | PASSA | Console zero, zero innerHTML, lint e typecheck reais, dado hostil vira texto em `tests/ui-estados.test.js` |
| AUD-06 Back-end/segurança | PASSA | Servidor multi-tenant em `server.mjs` com isolamento por município, leitor sem escrita (403), corpo limitado a 64 KB e suite adversária em `tests/server.test.js` |
| AUD-07 Full-stack/contratos | PASSA | Contrato ponta a ponta front e servidor: série semanal registrada via POST e gatilho lido via GET, erro 422 com motivo, E2E do fluxo principal no CI |
| AUD-08 Arsenal/referências | PASSA | Referências aplicadas com cadeia em `docs/ARSENAL-2026-12-31.md` e `docs/ESPECIALISTAS.md`: projeção com intervalo honesto e gatilho por semana epidemiológica |
| AUD-09 Cético independente | PASSA | Refutação tentada: exemplo de 80 mil habitantes refeito à mão (incidência 120 por 100 mil, estoque 2,6 semanas), projeção de 866 mil conferida como intervalo e sidebar cortada encontrada e corrigida |
