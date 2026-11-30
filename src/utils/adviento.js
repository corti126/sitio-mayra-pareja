/**
 * Lógica pura del calendario de Adviento.
 *
 * El desbloqueo depende de la fecha real en la zona horaria de Buenos Aires y se
 * recalcula al abrir la app y cada minuto, así que no hace falta tenerla abierta
 * a medianoche. Cada regalo se abre únicamente el día que le corresponde: si ese
 * día no se abrió, no vuelve a estar disponible.
 */

export const ZONA_HORARIA = 'America/Argentina/Buenos_Aires';
export const ANIO_ADVIENTO = 2026;
export const MES_ADVIENTO = 12;

/** Devuelve { year, month, day } según la hora de Buenos Aires. */
export const getFechaArgentina = (now = new Date()) => {
  const partes = new Intl.DateTimeFormat('en-CA', {
    timeZone: ZONA_HORARIA,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const obtener = (tipo) => Number(partes.find((parte) => parte.type === tipo)?.value);

  return {
    year: obtener('year'),
    month: obtener('month'),
    day: obtener('day'),
  };
};

/**
 * Estado de un casillero según la fecha de Buenos Aires:
 *   'hoy'     → es su día: es el ÚNICO momento en que se puede abrir
 *   'futuro'  → todavía no llegó su día
 *   'pasado'  → ya pasó su día sin abrirlo: se cierra para siempre
 *   'fuera'   → todavía no empezó diciembre de 2026
 *
 * Un regalo no se puede adelantar: el del día 1 solo se abre el día 1.
 */
export const estadoDia = (dia, hoy = getFechaArgentina()) => {
  // Antes de diciembre de 2026.
  if (hoy.year < ANIO_ADVIENTO) return 'fuera';
  if (hoy.year === ANIO_ADVIENTO && hoy.month < MES_ADVIENTO) return 'fuera';

  // Diciembre de 2026: cada regalo solo en su día.
  if (hoy.year === ANIO_ADVIENTO && hoy.month === MES_ADVIENTO) {
    if (dia === hoy.day) return 'hoy';
    return dia < hoy.day ? 'pasado' : 'futuro';
  }

  // Diciembre ya terminó.
  return 'pasado';
};

/** ¿Se puede abrir el regalo del día indicado? (solo si es hoy) */
export const estaDesbloqueado = (dia, hoy = getFechaArgentina()) =>
  estadoDia(dia, hoy) === 'hoy';

/** ¿Todavía falta que arranque el calendario? */
export const antesDeDiciembre = (hoy = getFechaArgentina()) =>
  estadoDia(1, hoy) === 'fuera';


/** Día de diciembre que corresponde hoy (0 si todavía no empezó). */
export const diaDeHoy = (hoy = getFechaArgentina()) => {
  if (hoy.year < ANIO_ADVIENTO) return 0;
  if (hoy.year > ANIO_ADVIENTO) return 30;
  if (hoy.month < MES_ADVIENTO) return 0;
  if (hoy.month > MES_ADVIENTO) return 30;
  return Math.min(hoy.day, 30);
};

/** Cuántos milisegundos faltan para el próximo cambio de día en Buenos Aires. */
export const msParaProximoDia = (now = new Date()) => {
  const unMinuto = 60 * 1000;
  return unMinuto - (now.getTime() % unMinuto);
};

/**
 * Instante (epoch ms) en que empieza un día de diciembre en Buenos Aires.
 * Argentina está en UTC-3 sin horario de verano; igual verificamos el resultado
 * y corregimos por si la zona cambia en el futuro.
 */
export const timestampInicioDiaAR = (year, month, day) => {
  const aproximado = Date.UTC(year, month - 1, day, 3, 0, 0);
  const verificado = getFechaArgentina(new Date(aproximado));

  if (
    verificado.year === year &&
    verificado.month === month &&
    verificado.day === day
  ) {
    return aproximado;
  }

  const correccion =
    Date.UTC(year, month - 1, day, 3, 0, 0) -
    Date.UTC(verificado.year, verificado.month - 1, verificado.day, 3, 0, 0);

  return aproximado + correccion;
};

/**
 * Próximo regalo que se va a desbloquear.
 * Devuelve { dia, timestamp } o null cuando ya están todos abiertos.
 */
export const proximoRegalo = (hoy = getFechaArgentina()) => {
  // Después de 2026 no queda nada por abrir.
  if (hoy.year > ANIO_ADVIENTO) return null;

  // Todavía no llegó diciembre de 2026.
  if (hoy.year < ANIO_ADVIENTO || hoy.month < MES_ADVIENTO) {
    return { dia: 1, timestamp: timestampInicioDiaAR(ANIO_ADVIENTO, MES_ADVIENTO, 1) };
  }

  // Diciembre de 2026 pero ya pasó el mes (imposible) o quedó atrás.
  if (hoy.month > MES_ADVIENTO) return null;

  // Estamos en diciembre de 2026.
  if (hoy.day >= 30) return null; // el día 30 ya está desbloqueado

  const manana = new Date(Date.UTC(hoy.year, hoy.month - 1, hoy.day + 1, 3, 0, 0));
  return {
    dia: hoy.day + 1,
    timestamp: timestampInicioDiaAR(
      manana.getUTCFullYear(),
      manana.getUTCMonth() + 1,
      manana.getUTCDate()
    ),
  };
};
