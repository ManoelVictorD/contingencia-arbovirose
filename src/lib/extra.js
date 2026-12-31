// extra.js - lógica pura multi-tenant da contingencia.
// Cada município é um tenant isolado: dado de um nunca aparece na
// leitura de outro, provado em teste e no servidor local.

export function criarRegistro() {
  return { tenants: new Map() };
}

export function registrarSemana(registro, tenantId, semana) {
  if (!tenantId || typeof tenantId !== 'string') return { ok: false, erro: 'tenant obrigatorio' };
  const casos = Number(semana?.casos);
  const populacao = Number(semana?.populacao);
  if (!Number.isFinite(casos) || casos < 0 || !Number.isFinite(populacao) || populacao <= 0) {
    return { ok: false, erro: 'casos e populacao validos são obrigatorios' };
  }
  const lista = registro.tenants.get(tenantId) ?? [];
  const item = {
    semana: String(semana.semana ?? lista.length + 1),
    casos,
    populacao,
    incidencia: Number(((casos / populacao) * 100000).toFixed(2)),
  };
  lista.push(item);
  registro.tenants.set(tenantId, lista);
  return { ok: true, item, totalSemanas: lista.length };
}

export function lerTenant(registro, tenantId) {
  return [...(registro.tenants.get(tenantId) ?? [])];
}

export function gatilho(serie) {
  if (!serie.length) return { nivel: 'sem-dado', motivo: 'nenhuma semana registrada' };
  const ultima = serie[serie.length - 1];
  const anterior = serie[serie.length - 2];
  const variacao = anterior && anterior.casos > 0
    ? ((ultima.casos - anterior.casos) / anterior.casos) * 100 : 0;
  if (ultima.incidencia >= 100 || variacao >= 30) {
    return { nivel: 'preparar-agora', incidencia: ultima.incidencia, variacao: Number(variacao.toFixed(1)) };
  }
  if (ultima.incidencia >= 50 || variacao > 0) {
    return { nivel: 'revisar-plano', incidencia: ultima.incidencia, variacao: Number(variacao.toFixed(1)) };
  }
  return { nivel: 'monitorar', incidencia: ultima.incidencia, variacao: Number(variacao.toFixed(1)) };
}
