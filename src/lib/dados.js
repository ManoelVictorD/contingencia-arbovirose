// dados.js - fatos, fontes, campos e validade do Contingência Arbovirose.
// Cada regra carrega fonte e data. O campo validoAte é a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: aparece como não publicado ou não entra.

export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};

export const PRODUTO = {
  repo: 'contingencia-arbovirose',
  nome: "Contingência Arbovirose",
  tipo: "Nuvem/SaaS",
};

export const REGRAS = {
  "projecao": {
    "fonte": "Fiocruz/InfoDengue-Mosqlimate, 06/11/2026: cerca de 866 mil casos prováveis na temporada 2026/2027, intervalo de 569 mil a 1,6 milhão, pico em abril/2027, sem o efeito do El Niño muito forte; projeção não é certeza",
    "dataFonte": "2026-11-06"
  },
  "revisao": {
    "fonte": "Ministério da Saúde, Nota Informativa nº 15/2026, 17/12/2026: intensificar prevenção e revisar planos de contingência diante do risco de aumento de dengue e chikungunya com o El Niño",
    "dataFonte": "2026-12-17"
  },
  "incidencia": {
    "fonte": "Ministério da Saúde, vigilância das arboviroses: incidência por 100 mil habitantes e variação semanal orientam a leitura de cenário; os limiares desta ferramenta são parâmetros declarados de planejamento, não norma oficial",
    "dataFonte": "2026-12-17"
  }
};

export const CAMPOS = [
  {
    "id": "municipio",
    "rotulo": "Município ou consórcio",
    "tipo": "texto",
    "obrigatorio": false
  },
  {
    "id": "populacao",
    "rotulo": "População atendida",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "casosSemana",
    "rotulo": "Casos prováveis na última semana epidemiológica",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "casosAnterior",
    "rotulo": "Casos na semana anterior",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "estoqueTestes",
    "rotulo": "Testes em estoque",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "agentes",
    "rotulo": "Agentes de endemias ativos",
    "tipo": "numero",
    "obrigatorio": true
  },
  {
    "id": "plano",
    "rotulo": "Situação do plano de contingência",
    "tipo": "select",
    "obrigatorio": true
  },
  {
    "id": "leitos",
    "rotulo": "Leitos de hidratação disponíveis",
    "tipo": "numero",
    "obrigatorio": true
  }
];

export const OPCOES = {
  "plano": [
    "revisado",
    "antigo",
    "planilha",
    "nenhum"
  ]
};

export const ROTULOS_OPCAO = {
  "plano": {
    "revisado": "Revisado para esta temporada",
    "antigo": "Do ano anterior, sem revisão",
    "planilha": "Só planilha solta",
    "nenhum": "Não existe"
  }
};

export const EXEMPLO = {
  "municipio": "Município exemplo",
  "populacao": 80000,
  "casosSemana": 96,
  "casosAnterior": 61,
  "estoqueTestes": 400,
  "agentes": 18,
  "plano": "antigo",
  "leitos": 12
};
