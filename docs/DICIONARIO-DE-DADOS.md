# Dicionario de dados: Contingência Arbovirose

| Campo | Tipo | Origem | Observacao |
|---|---|---|---|
| município | texto | formulario da pessoa | Município ou consórcio |
| populacao | numero | formulario da pessoa | População atendida |
| casosSemana | numero | formulario da pessoa | Casos prováveis na última semana epidemiológica |
| casosAnterior | numero | formulario da pessoa | Casos na semana anterior |
| estoqueTestes | numero | formulario da pessoa | Testes em estoque |
| agentes | numero | formulario da pessoa | Agentes de endemias ativos |
| plano | select | formulario da pessoa | Situação do plano de contingência |
| leitos | numero | formulario da pessoa | Leitos de hidratação disponíveis |

| Saida | Tipo | Observacao |
|---|---|---|
| veredito | texto | identificador estável do resultado |
| rótulo | texto | veredito em linguagem comum |
| sinais | lista | nível, título, detalhe, fonte e data por regra |
| listaConferencia | lista | itens para conferir antes de agir |
| textoPronto | texto | mensagem pronta para copiar |
| roteiro | lista | passos em ordem |
| alertas | lista | limites honestos da ferramenta |

Dado salvo fica só no aparelho, em JSON exportavel pela propria pessoa.
