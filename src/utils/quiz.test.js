import { corregirQuiz, esCorrecta, normalizarRespuesta } from './quiz';
import { adventCalendar } from '../data/adventCalendar';

const regaloQuiz = adventCalendar.find((regalo) => regalo.tipo === 'quiz');
const preguntas = regaloQuiz.preguntas;

describe('normalizarRespuesta', () => {
  test('ignora mayúsculas, acentos y puntuación', () => {
    expect(normalizarRespuesta('Discusión')).toBe('discusion');
    expect(normalizarRespuesta('  ¡TOStadas!  ')).toBe('tostadas');
    expect(normalizarRespuesta('13/03/2021')).toBe('13 3 2021');
    expect(normalizarRespuesta('13-03-2021')).toBe('13 3 2021');
  });

  test('descarta las palabras de relleno del principio', () => {
    expect(normalizarRespuesta('En el kiosco Pablito')).toBe('kiosco pablito');
    expect(normalizarRespuesta('Una pelea')).toBe('pelea');
    expect(normalizarRespuesta('Las Tortitas')).toBe('tortitas');
    expect(normalizarRespuesta('El 13/03/2021')).toBe('13 3 2021');
  });
});

describe('esCorrecta', () => {
  test('pregunta 1: el kiosco, con cualquiera de sus variantes', () => {
    const aceptadas = preguntas[0].aceptadas;
    ['Pablito', 'Quiosco', 'Kiosco', 'kiosco pablito', 'Quiosco Pablito', 'En el kiosco Pablito'].forEach(
      (respuesta) => expect(esCorrecta(respuesta, aceptadas)).toBe(true)
    );
    expect(esCorrecta('el parque', aceptadas)).toBe(false);
    expect(esCorrecta('', aceptadas)).toBe(false);
  });

  test('pregunta 2: pelea o discusión, con o sin artículo', () => {
    const aceptadas = preguntas[1].aceptadas;
    expect(esCorrecta('pelea', aceptadas)).toBe(true);
    expect(esCorrecta('UNA PELEA', aceptadas)).toBe(true);
    expect(esCorrecta('discusión', aceptadas)).toBe(true);
    expect(esCorrecta('una discusion', aceptadas)).toBe(true);
    expect(esCorrecta('amor', aceptadas)).toBe(false);
  });

  test('pregunta 3: tostadas, con o sin azúcar', () => {
    const aceptadas = preguntas[2].aceptadas;
    expect(esCorrecta('tostadas', aceptadas)).toBe(true);
    expect(esCorrecta('Tostadas con azúcar', aceptadas)).toBe(true);
    expect(esCorrecta('tostada con queso', aceptadas)).toBe(false);
  });

  test('pregunta 4: tortitas', () => {
    const aceptadas = preguntas[3].aceptadas;
    expect(esCorrecta('tortitas', aceptadas)).toBe(true);
    expect(esCorrecta('Las Tortitas', aceptadas)).toBe(true);
    expect(esCorrecta('oreo', aceptadas)).toBe(false);
  });

  test('pregunta 5: la fecha en cualquier formato parecido', () => {
    const aceptadas = preguntas[4].aceptadas;
    ['13/03/2021', '13-3-2021', '13/3/2021', 'El 13/03/2021', '13 de marzo de 2021'].forEach(
      (respuesta) => expect(esCorrecta(respuesta, aceptadas)).toBe(true)
    );
    expect(esCorrecta('25/10/2020', aceptadas)).toBe(false);
  });
});

describe('corregirQuiz', () => {
  test('devuelve el puntaje y el detalle de cada pregunta', () => {
    const respuestas = [
      'En el kiosco Pablito', // correcta
      'amor', // incorrecta
      'Tostadas con azúcar', // correcta
      'oreo', // incorrecta
      '13/03/2021', // correcta
    ];

    const { puntaje, total, resultados } = corregirQuiz(preguntas, respuestas);

    expect(puntaje).toBe(3);
    expect(total).toBe(5);
    expect(resultados).toHaveLength(5);
    expect(resultados[0].correcta).toBe(true);
    expect(resultados[1].correcta).toBe(false);
    expect(resultados[1].solucion).toBe('Pelea');
  });

  test('sin respuestas queda en 0', () => {
    const { puntaje, resultados } = corregirQuiz(preguntas, []);
    expect(puntaje).toBe(0);
    expect(resultados.every((resultado) => resultado.respuesta === '')).toBe(true);
  });
});

describe('datos del quiz', () => {
  test('está en el día 5 y tiene 5 preguntas', () => {
    expect(regaloQuiz.dia).toBe(5);
    expect(preguntas).toHaveLength(5);
    preguntas.forEach((pregunta) => {
      expect(pregunta.aceptadas.length).toBeGreaterThan(0);
    });
  });
});
