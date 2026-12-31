// extra-ui.js - demonstração multi-tenant no navegador.
import { el } from './ui.js';
import { criarRegistro, gatilho, lerTenant, registrarSemana } from './lib/extra.js';

export function montarExtra(doc, container, callbacks = {}) {
  void callbacks;
  const registro = criarRegistro();
  registrarSemana(registro, 'municipio-exemplo', { semana: 'SE 50', casos: 61, populacao: 80000 });
  registrarSemana(registro, 'municipio-exemplo', { semana: 'SE 51', casos: 96, populacao: 80000 });
  registrarSemana(registro, 'consorcio-vizinho', { semana: 'SE 51', casos: 12, populacao: 45000 });
  const titulo = el(doc, 'h3', 'subtitulo', 'Demonstração multi-tenant: cada município isolado');
  const texto = el(doc, 'p', null,
    'O servidor local deste repositorio (server.mjs) guarda cada município como tenant isolado, com papeis e trilha. Aqui, a mesma lógica pura roda no navegador com dados ficticios: o gatilho de um município nunca enxerga a série do outro.');
  const grade = el(doc, 'div', 'kpis');
  for (const tenant of ['municipio-exemplo', 'consorcio-vizinho']) {
    const serie = lerTenant(registro, tenant);
    const estado = gatilho(serie);
    const cartao = el(doc, 'article', 'kpi');
    cartao.append(el(doc, 'p', 'kpi-valor', estado.nivel));
    cartao.append(el(doc, 'p', 'kpi-rotulo', tenant));
    cartao.append(el(doc, 'p', 'kpi-contexto',
      `${serie.length} semana(s) registrada(s), incidência atual ${estado.incidencia ?? 'sem dado'} por 100 mil, variação ${estado.variacao ?? 0}%.`));
    grade.append(cartao);
  }
  container.replaceChildren(titulo, texto, grade);
}
