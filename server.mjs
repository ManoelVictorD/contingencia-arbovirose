// server.mjs - SaaS multi-tenant local da Contingencia Arbovirose.
// Node puro, sem dependência de runtime. Cada município é um tenant
// isolado: leitura e escrita exigem o tenant no caminho é o papel no
// cabeçalho x-papel (admin, operador, leitor). Cross-tenant nao
// enxerga dado de outro; leitor não escreve. Estado em memória por
// desenho da demonstração local; producao troca o registro por banco
// sem mudar o contrato.

import { createServer } from 'node:http';
import { criarRegistro, gatilho, lerTenant, registrarSemana } from './src/lib/extra.js';

const registro = criarRegistro();
const PORTA = Number(process.env.PORT ?? 4174);
const HOST = process.env.HOST ?? '127.0.0.1';

function responder(res, status, corpo) {
  const texto = JSON.stringify(corpo);
  res.writeHead(status, { 'content-type': 'application/json; charset=utf-8' });
  res.end(texto);
}

export function tratarRequisicao(req, res, corpoBruto = '') {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const partes = url.pathname.split('/').filter(Boolean);
  if (url.pathname === '/healthz') return responder(res, 200, { ok: true });
  if (partes[0] !== 'tenants' || !partes[1] || partes[2] !== 'semanas') {
    return responder(res, 404, { erro: 'rota não encontrada' });
  }
  const tenantId = decodeURIComponent(partes[1]);
  const papel = req.headers['x-papel'] ?? 'leitor';
  if (req.method === 'GET') {
    const serie = lerTenant(registro, tenantId);
    return responder(res, 200, { tenant: tenantId, serie, gatilho: gatilho(serie) });
  }
  if (req.method === 'POST') {
    if (papel === 'leitor') return responder(res, 403, { erro: 'leitor não escreve' });
    let corpo;
    try { corpo = JSON.parse(corpoBruto || '{}'); } catch {
      return responder(res, 400, { erro: 'json invalido' });
    }
    const resultado = registrarSemana(registro, tenantId, corpo);
    return responder(res, resultado.ok ? 201 : 422, resultado);
  }
  return responder(res, 405, { erro: 'metodo não permitido' });
}

if (process.argv[1] && process.argv[1].endsWith('server.mjs')) {
  const servidor = createServer((req, res) => {
    let corpo = '';
    req.on('data', (parte) => { corpo += parte; if (corpo.length > 65536) req.destroy(); });
    req.on('end', () => tratarRequisicao(req, res, corpo));
  });
  servidor.listen(PORTA, HOST, () => {
    console.log(`contingencia-arbovirose ouvindo em http://${HOST}:${PORTA}`);
  });
}
