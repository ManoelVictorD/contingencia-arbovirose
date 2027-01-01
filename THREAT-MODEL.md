# Modelo de ameacas: Contingência Arbovirose

## Ativos

- A confiança de quem usa a ferramenta para decidir sobre o proprio caso.
- As conferências salvas no aparelho da pessoa.
- A integridade das regras, fontes e datas exibidas.

## Superficie

Aplicação web estática (PWA) servida no GitHub Pages, sem backend, sem conta, sem coleta. Código-fonte aberto neste repositorio. Tipo do projeto: Nuvem/SaaS.

## Ameacas e controles

| Ameaca | Controle |
|---|---|
| Link forjado mudando veredito | URL aceita só `exemplo=1`; nenhum parametro muda regra ou resultado, com teste estatico |
| XSS por campo de texto ou importação | DOM só com createElement e textContent; sem innerHTML, com teste estatico e de UI hostil |
| Dado salvo vazando | localStorage só neste aparelho, sem rede, sem telemetria; exportação e ação explicita da pessoa |
| Regra vencida exibida como atual | Frescor com validade até 31/03/2027; teste e workflow diário reprovam vencido |
| Fonte inventada ou numero sem prova | Fonte nomeada e data em cada regra; não publicado nunca vira zero |
| Framing e clickjacking | Frame-buster em JS, porque o GitHub Pages não permite header de framing; CSP restritiva via meta |
| Supply chain de dependências | Lockfile versionado, Dependabot, auditoria no CI, actions com SHA pinado e actions.lock |
| Copia indevida do repositorio | Canario A49 plantado abaixo; acesso dispara alerta |
| Console vazando erro ou dado | Gate de console silencioso no fluxo principal |
| Acessibilidade quebrada | Axe sem violacao critica ou seria em 3 viewports, foco visível, alvos de toque de 44px |

## Fora de escopo declarado

- A ferramenta não decide pela instituicao, órgão ou profissional responsável pelo caso.
- Não substitui fonte oficial, parecer jurídico, atendimento de saúde ou orientacao contábil.
- Não coleta rosto, senha, CPF, cartao nem conversa.

## Canario

- **Canary token (A49) plantado em 31/12/2026:** https://pdwn7i302ky2x9uxioiacwl5v.canarytokens.com/ - tripwire de detecção. Não acesse: o acesso dispara alerta ao mantenedor, por desenho.

## Catálogo A57 a A64 aplicado à sala de situação
A57 entrada validada: população, casos, estoque, agentes e leitos passam
por validação fechada em `src/lib/regras.js` e no servidor multi-tenant.
A58 saída codificada: resultado monta nós de texto, sem HTML com dado do
município. A59 segredo fora do código: sem credencial no repo, papel por
cabeçalho só na demonstração local declarada. A60 dependência auditada:
lockfile e auditoria no CI. A61 log sem dado pessoal: só agregados por
semana epidemiológica, nenhum caso individual. A62 erro sem vazamento:
tenant vizinho recebe série vazia, nunca dado de outro município.
A63 limite de tamanho e taxa: corpo do POST limitado a 64 KB no
`server.mjs`, leitor não escreve. A64 recuperação documentada: rollback
em `docs/RUNBOOK.md`.

## Matriz de testes por camada (A65)
Detalhe em `docs/MATRIZ-TESTES.md`; resumo de 31/12/2026: regras e
gatilhos em `tests/regras.test.js`, servidor e isolamento de tenant em
`tests/server.test.js`, estados de UI em `tests/ui-estados.test.js`,
antecipatórios metamórficos em `tests/antecipatorios.test.js`, frescor,
fuzz, mutação Stryker, axe, console e regressão visual no CI.
GAP nomeado: sem teste de carga com muitos municípios simultâneos no
servidor local; camada registrada com dono (mantenedor) e prazo
(próxima elevação), nunca como inexistente.
