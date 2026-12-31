// regras.js - regras de negócio puras do Contingência Arbovirose.
// Sem DOM, sem rede, sem relógio escondido: a data de referência entra
// como parâmetro é o mesmo caso sempre produz o mesmo veredito.

import { CAMPOS, OPCOES, REGRAS } from './dados.js';

export function formatarData(iso) {
  if (typeof iso !== 'string') return 'data não informada';
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[3]}/${m[2]}/${m[1]}`;
}

export function validarEntrada(entrada) {
  const erros = [];
  if (!entrada || typeof entrada !== 'object' || Array.isArray(entrada)) {
    return ['Preencha o formulario para ver o resultado.'];
  }
  for (const campo of CAMPOS) {
    const valor = entrada[campo.id];
    if (campo.tipo === 'select') {
      if (!OPCOES[campo.id].includes(valor)) {
        if (campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'numero') {
      const numero = Number(valor);
      if (valor === '' || valor == null || !Number.isFinite(numero) || numero < 0 || numero > 100000000) {
        if (campo.obrigatorio) erros.push(`Informe um número válido: ${campo.rotulo}`);
      }
    } else if (campo.tipo === 'checkbox') {
      if (typeof valor !== 'boolean' && campo.obrigatorio) erros.push(`Responda: ${campo.rotulo}`);
    }
  }
  return erros;
}

function sinal(nivel, titulo, detalhe, regra) {
  const fonte = REGRAS[regra];
  return { nivel, titulo, detalhe, regra, fonte: fonte.fonte, dataFonte: fonte.dataFonte };
}

function finalizar(veredito, rotulo, sinais, extra) {
  const contar = (nivel) => sinais.filter((s) => s.nivel === nivel).length;
  return {
    ok: true,
    veredito,
    rotulo,
    sinais,
    graves: contar('grave'),
    atencoes: contar('atencao'),
    impeditivos: contar('impeditivo'),
    cumpridos: contar('ok'),
    pontuacao: extra.pontuacao ?? null,
    listaConferencia: extra.listaConferencia,
    textoPronto: extra.textoPronto,
    roteiro: extra.roteiro,
    alertas: extra.alertas,
  };
}

export function avaliar(entrada, hojeISO) {
  const erros = validarEntrada(entrada);
  if (erros.length) return { ok: false, erros };
  void hojeISO;

  const sinais = [];
  const pop = Math.max(1, Number(entrada.populacao));
  const incidencia = (Number(entrada.casosSemana) / pop) * 100000;
  const variacao = Number(entrada.casosAnterior) > 0 ? ((Number(entrada.casosSemana) - Number(entrada.casosAnterior)) / Number(entrada.casosAnterior)) * 100 : 0;
  const semanasEstoque = Number(entrada.casosSemana) > 0 ? Number(entrada.estoqueTestes) / (Number(entrada.casosSemana) * 1.6) : 99;
  const imoveisPorAgente = Number(entrada.agentes) > 0 ? Math.round((pop / 3) / Number(entrada.agentes)) : 0;
  sinais.push(sinal(incidencia >= 100 ? 'grave' : incidencia >= 50 ? 'atencao' : 'ok', `Incidência de ${incidencia.toFixed(1)} por 100 mil na semana`, 'Leitura de cenário pelo parâmetro declarado desta ferramenta. Incidência alta com variação positiva pede gatilho de contingência, não reunião de emergência depois do pico.', 'incidencia'));
  if (variacao >= 30) sinais.push(sinal('grave', `Casos subiram ${variacao.toFixed(0)}% na semana`, 'Crescimento semanal acima de 30% em temporada projetada de pico em abril antecipa compra, escala e comunicação. Esperar confirmar o pico é chegar atrasado.', 'projecao'));
  else if (variacao > 0) sinais.push(sinal('atencao', `Casos subiram ${variacao.toFixed(0)}% na semana`, 'Subida moderada pede revisão semanal do gatilho e estoque conferido, sem alarme prematuro.', 'projecao'));
  else sinais.push(sinal('ok', 'Semana sem crescimento', 'Queda ou estabilidade na semana não aposenta o plano: a projeção da temporada segue apontando pico em abril/2027.', 'projecao'));
  if (semanasEstoque < 4) sinais.push(sinal('grave', `Estoque de testes para cerca de ${semanasEstoque.toFixed(1)} semana(s)`, 'No ritmo atual de casos, com margem de testagem declarada de 1,6 teste por caso provável, o estoque acaba antes do pico. Compra emergencial é a mais cara.', 'revisao'));
  else sinais.push(sinal('ok', `Estoque de testes para cerca de ${semanasEstoque.toFixed(1)} semana(s)`, 'Cobertura acima de 4 semanas no ritmo atual. Reavalie a cada semana epidemiológica, porque o denominador cresce.', 'revisao'));
  if (entrada.plano !== 'revisado') sinais.push(sinal('grave', 'Plano não revisado para esta temporada', 'A recomendação oficial de 17/12/2026 é revisar o plano agora. Plano do ano anterior ou planilha solta não conversa com a projeção nem com o estoque real.', 'revisao'));
  if (imoveisPorAgente > 1200) sinais.push(sinal('atencao', `Cerca de ${imoveisPorAgente} imóveis por agente`, 'Carga alta por agente atrasa o ciclo de inspeção que quebra o criadouro. Priorize bairros com maior incidência e registre a fila.', 'incidencia'));
  const veredito = (incidencia >= 100 || variacao >= 30 || semanasEstoque < 4) ? 'preparar-agora' : (incidencia >= 50 || entrada.plano !== 'revisado') ? 'revisar-plano' : 'monitorar';
  const rotulo = veredito === 'preparar-agora' ? 'PREPARAR AGORA: GATILHO ACIONADO' : veredito === 'revisar-plano' ? 'REVISAR O PLANO NESTA SEMANA' : 'MONITORAR COM ROTINA SEMANAL';
  return finalizar(veredito, rotulo, sinais, {
    pontuacao: Math.min(100, Math.round(incidencia / 2 + Math.max(0, variacao) / 2)),
    listaConferencia: ['Plano de contingência revisado e assinado para a temporada', 'Estoque de testes, soro e inseticida com cobertura em semanas', 'Escala de agentes por bairro com fila de inspeção', 'Leitos de hidratação e fluxo de triagem testados', 'Comunicação semanal com incidência e variação publicadas', 'Gatilho escrito: qual número muda o nível de resposta'],
    textoPronto: `Resumo da semana epidemiológica${entrada.município ? ` de ${entrada.municipio}` : ''}: incidência de ${incidencia.toFixed(1)} por 100 mil, variação de ${variacao.toFixed(0)}% sobre a semana anterior, estoque de testes para cerca de ${semanasEstoque.toFixed(1)} semana(s). Projeção nacional da temporada: cerca de 866 mil casos prováveis, pico em abril/2027, sem o efeito do El Niño forte. Projeção não é certeza.`,
    roteiro: ['Cadastre o município no servidor local multi-tenant e registre a série semanal de casos.', 'Defina o gatilho escrito de cada nível de resposta antes do pico.', 'Compre pelo tempo de cobertura do estoque, não pela urgência da semana.', 'Publique o resumo semanal com fonte, data e incerteza declarada.'],
    alertas: ['Ferramenta de planejamento com parâmetros declarados. Não substitui a vigilância oficial nem a orientação da secretaria estadual.', 'Projeção não é certeza: o intervalo nacional vai de 569 mil a 1,6 milhão de casos.'],
  });

}
