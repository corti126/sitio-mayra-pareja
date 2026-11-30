/**
 * Corrección del quiz «¿Cuánto me conocés?» (día 5).
 *
 * Las respuestas se comparan normalizando el texto, así no importa:
 *  - mayúsculas / minúsculas
 *  - acentos (discusión = discusion)
 *  - puntuación (13/03/2021 = 13-03-2021 = "13 03 2021")
 *  - palabras de relleno al principio ("En el kiosco Pablito" = "Kiosco Pablito")
 *  - ceros a la izquierda ("03" = "3")
 */

/** Palabras que se ignoran porque no cambian el significado de la respuesta. */
const RELLENO = [
  'el',
  'la',
  'los',
  'las',
  'un',
  'una',
  'unos',
  'unas',
  'lo',
  'en',
  'de',
  'del',
  'al',
  'a',
  'que',
  'es',
  'son',
  'mi',
  'mis',
  'tu',
  'tus',
  'sus',
  'y',
  'o',
];

/**
 * Saca acentos, pasa a minúsculas, quita la puntuación, normaliza los ceros a
 * la izquierda y descarta las palabras de relleno.
 */
export const normalizarRespuesta = (texto) => {
  const sinAcentos = String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

  return sinAcentos
    .replace(/[^a-z0-9]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((palabra) => palabra.replace(/^0+(?=\d)/, ''))
    .filter((palabra) => !RELLENO.includes(palabra))
    .join(' ');
};

/**
 * ¿La respuesta escrita coincide con alguna de las aceptadas?
 * Se acepta coincidencia exacta o que la respuesta contenga la opción
 * ("tostadas con azúcar" contiene "tostadas").
 */
export const esCorrecta = (respuesta, aceptadas = []) => {
  const entrada = normalizarRespuesta(respuesta);
  if (!entrada) return false;

  return aceptadas.some((opcion) => {
    const esperada = normalizarRespuesta(opcion);
    if (!esperada) return false;
    return entrada === esperada || entrada.includes(esperada);
  });
};

/**
 * Corrección completa del quiz.
 * Devuelve { puntaje, resultados } donde resultados tiene uno por pregunta con
 * { enunciado, respuesta, correcta, solucion }.
 */
export const corregirQuiz = (preguntas = [], respuestas = []) => {
  const resultados = preguntas.map((pregunta, indice) => {
    const respuesta = respuestas[indice] || '';
    const correcta = esCorrecta(respuesta, pregunta.aceptadas);

    return {
      id: pregunta.id,
      enunciado: pregunta.enunciado,
      respuesta,
      correcta,
      solucion: pregunta.aceptadas?.[0] || '',
    };
  });

  return {
    puntaje: resultados.filter((resultado) => resultado.correcta).length,
    total: preguntas.length,
    resultados,
  };
};
