import { describe, expect, it } from 'vitest';
import { criarRegistro, gatilho, lerTenant, registrarSemana } from '../src/lib/extra.js';

describe('multi-tenant', () => {
  it('tenant não enxerga a série do outro', () => {
    const registro = criarRegistro();
    registrarSemana(registro, 'a', { semana: 'SE 51', casos: 96, populacao: 80000 });
    registrarSemana(registro, 'b', { semana: 'SE 51', casos: 12, populacao: 45000 });
    expect(lerTenant(registro, 'a')).toHaveLength(1);
    expect(lerTenant(registro, 'a')[0].casos).toBe(96);
    expect(lerTenant(registro, 'inexistente')).toEqual([]);
  });
  it('gatilhos por incidência e variação', () => {
    expect(gatilho([]).nivel).toBe('sem-dado');
    expect(gatilho([{ casos: 10, incidencia: 10 }]).nivel).toBe('monitorar');
    expect(gatilho([{ casos: 61, incidencia: 76.25 }, { casos: 96, incidencia: 120 }]).nivel).toBe('preparar-agora');
    expect(gatilho([{ casos: 50, incidencia: 60 }]).nivel).toBe('revisar-plano');
  });
  it('entrada invalida e recusada', () => {
    const registro = criarRegistro();
    expect(registrarSemana(registro, '', { casos: 1, populacao: 10 }).ok).toBe(false);
    expect(registrarSemana(registro, 'a', { casos: -1, populacao: 10 }).ok).toBe(false);
    expect(registrarSemana(registro, 'a', null).ok).toBe(false);
  });
});
