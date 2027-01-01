# Runbook de operação: Contingência Arbovirose

Sala de situação municipal executável localmente: população, casos da
semana, estoque de testes e agentes entram; gatilho por semana
epidemiológica, lista de revisão do plano e alerta de estoque saem.
Operar é nunca transformar projeção em certeza nem dado de um município
em dado de outro.

## Subida e publicação
Página estática pelo workflow de Pages após CI verde; servidor
multi-tenant local com `npm run server` (porta 4174 em 127.0.0.1) para
demonstração e contrato. Antes de publicar, `npm test` precisa passar
com o exemplo de 80 mil habitantes acusando gatilho; depois do deploy,
abra a página, preencha o exemplo e confira incidência de 120 por
100 mil e estoque de 2,6 semanas na tela.

## Saúde e sinais
Saúde da página: uptime abrindo issue se cair. Saúde do servidor:
`GET /healthz` respondendo ok. Saúde do conteúdo: frescor válido até
31/03/2027 e projeção sempre com intervalo (866 mil, de 569 mil a
1,6 milhão) e aviso de que projeção não é certeza. Sinal de doença:
gatilho sem fonte, estoque negativo aceito ou tenant enxergando série
vizinha.

## Diagnóstico de incidente
Gatilho errado: reproduza em `tests/regras.test.js` com os números do
caso e confira a semana epidemiológica usada. Isolamento quebrado:
`tests/server.test.js` precisa acusar cross-tenant vazio e leitor com
403 ao escrever. Visual cortado: gate visual com diff olhado antes de
atualizar baseline, como na correção da sidebar de 31/12/2026.
Fonte vencida: reconferir InfoDengue e Ministério da Saúde, atualizar
`src/lib/dados.js` com data nova e só então publicar.

## Rollback
Rollback da página: `git revert` do commit suspeito, CI verde, deploy e
conferência do exemplo ao vivo. Rollback de regra de gatilho vem antes
de ajuste fino, porque gatilho errado em temporada de dengue atrasa
compra e escala. Servidor local não guarda estado persistente por
desenho: reiniciar limpa o registro em memória, e isso é declarado,
nunca surpresa. Exercitado em 31/12/2026: inverter o limiar de
incidência reprova a suíte de regras.

## Escalação e contatos
Mantenedor: Manoel Victor Duarte. Defeito de regra vira issue com os
números agregados que reproduzem, sem caso individual. Segurança pelo
canal privado de `SECURITY.md`. Escalação: isolamento de tenant
quebrado é contenção imediata tirando o servidor do ar; projeção
vencida bloqueia publicação nova até reconferir a fonte. Ciência em
até 7 dias, com dono e prazo nomeados.
