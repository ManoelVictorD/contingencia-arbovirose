// Testes antecipatorios (A109): metamorfico e golden sobre o gatilho.
// Metamorfico: mais casos na semana nunca melhora o veredito; mais
// estoque nunca piora o alerta de estoque. Golden: exemplo travado.
import { describe, it, expect } from 'vitest';
import { avaliar } from '../src/lib/regras.js';
import { EXEMPLO } from '../src/lib/dados.js';

describe('antecipatorios metamorficos', () => {
  it('dobrar casos da semana nunca reduz a pontuacao de risco', () => {
    const base = avaliar(EXEMPLO, '2026-12-31');
    const pior = avaliar({ ...EXEMPLO, casosSemana: EXEMPLO.casosSemana * 2 }, '2026-12-31');
    expect(pior.pontuacao).toBeGreaterThanOrEqual(base.pontuacao);
  });
  it('estoque maior nunca cria alerta de estoque novo', () => {
    const base = avaliar(EXEMPLO, '2026-12-31');
    const folga = avaliar({ ...EXEMPLO, estoqueTestes: EXEMPLO.estoqueTestes * 10 }, '2026-12-31');
    const graves = (r) => r.sinais.filter((s) => s.nivel === 'grave').length;
    expect(graves(folga)).toBeLessThanOrEqual(graves(base));
  });
  it('combinatorial de plano e estoque sempre devolve veredito', () => {
    for (const plano of ['revisado', 'antigo', 'planilha', 'nenhum']) {
      for (const estoqueTestes of [0, 50, 400, 5000]) {
        const r = avaliar({ ...EXEMPLO, plano, estoqueTestes }, '2026-12-31');
        expect(r.ok).toBe(true);
        expect(r.pontuacao).toBeGreaterThanOrEqual(0);
        expect(r.pontuacao).toBeLessThanOrEqual(100);
      }
    }
  });
});

describe('golden do exemplo', () => {
  it('exemplo dourado aciona gatilho com 89 de 100', () => {
    const r = avaliar(EXEMPLO, '2026-12-31');
    expect(r.ok).toBe(true);
    expect(r.pontuacao).toBe(89);
  });
});
