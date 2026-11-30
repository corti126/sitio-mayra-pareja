import {
  ANIO_ADVIENTO,
  antesDeDiciembre,
  diaDeHoy,
  estadoDia,
  estaDesbloqueado,
  getFechaArgentina,
  proximoRegalo,
  timestampInicioDiaAR,
} from './adviento';

const fecha = (year, month, day) => ({ year, month, day });

describe('getFechaArgentina', () => {
  test('usa la zona horaria de Buenos Aires', () => {
    // 2026-12-01 02:30 UTC = 2026-11-30 23:30 en Buenos Aires (UTC-3).
    const resultado = getFechaArgentina(new Date('2026-12-01T02:30:00Z'));
    expect(resultado).toEqual(fecha(2026, 11, 30));
  });
});

describe('estadoDia', () => {
  test('antes de diciembre de 2026 nada se puede abrir', () => {
    expect(estadoDia(1, fecha(2026, 11, 30))).toBe('fuera');
    expect(estadoDia(1, fecha(2025, 12, 25))).toBe('fuera');
    expect(antesDeDiciembre(fecha(2026, 11, 30))).toBe(true);
    expect(antesDeDiciembre(fecha(2026, 12, 1))).toBe(false);
  });

  test('cada regalo solo se abre el día que le corresponde', () => {
    expect(estadoDia(1, fecha(2026, 12, 1))).toBe('hoy');
    expect(estadoDia(2, fecha(2026, 12, 1))).toBe('futuro');
    expect(estadoDia(15, fecha(2026, 12, 15))).toBe('hoy');
    expect(estadoDia(16, fecha(2026, 12, 15))).toBe('futuro');
    expect(estadoDia(30, fecha(2026, 12, 24))).toBe('futuro');
  });

  test('el día 1 ya no se puede abrir a partir del día 2', () => {
    expect(estadoDia(1, fecha(2026, 12, 2))).toBe('pasado');
    expect(estadoDia(1, fecha(2026, 12, 30))).toBe('pasado');
    expect(estadoDia(1, fecha(2027, 1, 1))).toBe('pasado');
  });
});

describe('estaDesbloqueado', () => {
  test('solo devuelve true en su propio día', () => {
    expect(estaDesbloqueado(1, fecha(2026, 12, 1))).toBe(true);
    expect(estaDesbloqueado(1, fecha(2026, 12, 2))).toBe(false);
    expect(estaDesbloqueado(15, fecha(2026, 12, 15))).toBe(true);
    expect(estaDesbloqueado(16, fecha(2026, 12, 15))).toBe(false);
    expect(estaDesbloqueado(30, fecha(2026, 12, 24))).toBe(false);
  });

  test('después de diciembre de 2026 no se abre ninguno', () => {
    expect(estaDesbloqueado(30, fecha(2027, 1, 1))).toBe(false);
  });
});

describe('diaDeHoy', () => {
  test('devuelve 0 antes de diciembre y el día durante diciembre', () => {
    expect(diaDeHoy(fecha(2026, 11, 30))).toBe(0);
    expect(diaDeHoy(fecha(2026, 12, 5))).toBe(5);
    expect(diaDeHoy(fecha(2026, 12, 31))).toBe(30);
    expect(diaDeHoy(fecha(2027, 1, 2))).toBe(30);
  });
});

test('el año del calendario es 2026', () => {
  expect(ANIO_ADVIENTO).toBe(2026);
});

describe('timestampInicioDiaAR', () => {
  test('cae exactamente a medianoche en Buenos Aires', () => {
    const ts = timestampInicioDiaAR(2026, 12, 1);
    expect(getFechaArgentina(new Date(ts))).toEqual(fecha(2026, 12, 1));
    expect(new Date(ts).toISOString()).toBe('2026-12-01T03:00:00.000Z');
  });

  test('funciona con fin de mes', () => {
    const ts = timestampInicioDiaAR(2026, 12, 31);
    expect(getFechaArgentina(new Date(ts))).toEqual(fecha(2026, 12, 31));
  });
});

describe('proximoRegalo', () => {
  test('antes de diciembre apunta al día 1', () => {
    const proximo = proximoRegalo(fecha(2026, 11, 30));
    expect(proximo.dia).toBe(1);
    expect(getFechaArgentina(new Date(proximo.timestamp))).toEqual(fecha(2026, 12, 1));
  });

  test('durante diciembre apunta al día siguiente', () => {
    const proximo = proximoRegalo(fecha(2026, 12, 5));
    expect(proximo.dia).toBe(6);
    expect(getFechaArgentina(new Date(proximo.timestamp))).toEqual(fecha(2026, 12, 6));
  });

  test('el día 30 desbloqueado no tiene próximo', () => {
    expect(proximoRegalo(fecha(2026, 12, 30))).toBeNull();
    expect(proximoRegalo(fecha(2026, 12, 31))).toBeNull();
    expect(proximoRegalo(fecha(2027, 1, 2))).toBeNull();
  });
});
