import { describe, expect, it } from 'vitest';
import { tratarRequisicao } from '../server.mjs';

function chamar(metodo, url, papel, corpo = '') {
  let status = 0; let texto = '';
  const res = {
    writeHead(s) { status = s; },
    end(t) { texto = t; },
  };
  tratarRequisicao({ method: metodo, url, headers: { 'x-papel': papel } }, res, corpo);
  return { status, corpo: JSON.parse(texto || '{}') };
}

describe('servidor multi-tenant', () => {
  it('healthz, escrita com papel, isolamento e leitor barrado', () => {
    expect(chamar('GET', '/healthz', 'leitor').status).toBe(200);
    const criado = chamar('POST', '/tenants/municipio-a/semanas', 'operador',
      JSON.stringify({ semana: 'SE 51', casos: 96, populacao: 80000 }));
    expect(criado.status).toBe(201);
    expect(chamar('POST', '/tenants/municipio-a/semanas', 'leitor',
      JSON.stringify({ semana: 'SE 52', casos: 10, populacao: 80000 })).status).toBe(403);
    const leituraA = chamar('GET', '/tenants/municipio-a/semanas', 'leitor');
    expect(leituraA.corpo.serie).toHaveLength(1);
    const leituraB = chamar('GET', '/tenants/municipio-b/semanas', 'leitor');
    expect(leituraB.corpo.serie).toEqual([]);
    expect(chamar('GET', '/nada', 'leitor').status).toBe(404);
    expect(chamar('DELETE', '/tenants/municipio-a/semanas', 'admin').status).toBe(405);
    expect(chamar('POST', '/tenants/municipio-a/semanas', 'admin', 'lixo').status).toBe(400);
  });
});
