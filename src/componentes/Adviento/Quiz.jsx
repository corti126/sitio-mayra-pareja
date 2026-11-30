import React, { useState } from 'react';
import { FaCheck, FaTimes } from 'react-icons/fa';
import { esCorrecta } from '../../utils/quiz';

const formatearFecha = (iso) => {
  try {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
  } catch (error) {
    return '';
  }
};

/**
 * Quiz «¿Cuánto me conocés?» — día 5.
 *
 * Una pregunta por pantalla. Después de responder aparece un cartel con si está
 * bien o mal y cuál era la correcta; recién al terminar se muestra el puntaje.
 * Cada respuesta se guarda en el momento, así que no se puede cerrar y empezar
 * de cero: se hace UNA sola vez.
 */
export const Quiz = ({
  preguntas,
  quiz,
  onResponder,
  onCerrarFeedback,
}) => {
  const [valor, setValor] = useState('');
  const [error, setError] = useState('');

  if (!preguntas || preguntas.length === 0) return null;

  const total = preguntas.length;
  const respuestas = quiz?.respuestas || [];
  const completado = Boolean(quiz?.completado);
  const puntaje = quiz?.puntaje ?? respuestas.filter((respuesta) => respuesta.correcta).length;

  const indiceRespuesta = respuestas.length;
  const ultima = respuestas[indiceRespuesta - 1];
  const mostrandoFeedback =
    quiz?.feedback !== null && quiz?.feedback !== undefined && Boolean(ultima);

  /* ---------- 1. Cartel de correcta / incorrecta ---------- */
  if (mostrandoFeedback) {
    const pregunta = preguntas[quiz.feedback];
    const solucion = pregunta?.aceptadas?.[0] || '';
    const esUltima = indiceRespuesta >= total;

    return (
      <div className="quiz">
        <div
          className={`quiz-feedback ${
            ultima.correcta ? 'quiz-feedback--ok' : 'quiz-feedback--mal'
          }`}
          role="status"
          aria-live="polite"
        >
          <span className="quiz-feedback-icono" aria-hidden="true">
            {ultima.correcta ? <FaCheck /> : <FaTimes />}
          </span>

          <p className="quiz-feedback-resultado">
            {ultima.correcta ? '¡Correcta!' : 'No era esa'}
          </p>

          <p className="quiz-feedback-linea">
            <span className="quiz-feedback-etiqueta">Tu respuesta</span>
            <span className="quiz-feedback-valor">{ultima.valor.trim() || '—'}</span>
          </p>

          {!ultima.correcta && (
            <p className="quiz-feedback-linea">
              <span className="quiz-feedback-etiqueta">Respuesta correcta</span>
              <span className="quiz-feedback-valor">{solucion}</span>
            </p>
          )}

          <p className="quiz-feedback-progreso">
            {indiceRespuesta} de {total} respondidas
          </p>

          <button type="button" className="modal-button" onClick={onCerrarFeedback}>
            {esUltima ? 'Ver el resultado' : 'Siguiente pregunta'}
          </button>
        </div>
      </div>
    );
  }

  /* ---------- 2. Ya lo hizo: resultado guardado ---------- */
  if (completado) {
    return (
      <div className="quiz">
        <div className="quiz-resultado">
          <p className="quiz-resultado-etiqueta">Resultado final</p>
          <p className="quiz-puntaje" aria-label={`${puntaje} de ${total} correctas`}>
            {puntaje}
            <span>/{total}</span>
          </p>
          <p className="quiz-resultado-fecha">
            {quiz.fecha ? `Respondido el ${formatearFecha(quiz.fecha)}` : 'Ya lo hiciste'}
          </p>

          <ul className="quiz-resumen">
            {preguntas.map((pregunta, indice) => {
              const correcta = esCorrecta(respuestas[indice]?.valor, pregunta.aceptadas);
              return (
                <li key={pregunta.id} className="quiz-resumen-item">
                  <span
                    className={`quiz-resumen-icono ${correcta ? 'is-ok' : 'is-mal'}`}
                    aria-hidden="true"
                  >
                    {correcta ? <FaCheck /> : <FaTimes />}
                  </span>
                  <span className="quiz-resumen-texto">
                    <strong>{pregunta.enunciado}</strong>
                    <span>
                      Tu respuesta: {respuestas[indice]?.valor?.trim() || '—'}
                      {!correcta && (
                        <>
                          {' '}
                          · Correcta: <em>{pregunta.aceptadas?.[0]}</em>
                        </>
                      )}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="quiz-nota">
            Este quiz ya no se puede repetir. Mandame screenshot del puntaje.
          </p>
        </div>
      </div>
    );
  }

  /* ---------- 3. Pregunta actual ---------- */
  const pregunta = preguntas[indiceRespuesta];

  if (!pregunta) return null;

  const enviar = (evento) => {
    evento.preventDefault();

    if (!valor.trim()) {
      setError('Escribí tu respuesta antes de continuar.');
      return;
    }

    setError('');
    onResponder(valor, esCorrecta(valor, pregunta.aceptadas));
    setValor('');
  };

  return (
    <div className="quiz">
      <div className="quiz-cabecera">
        <span className="quiz-progreso">
          Pregunta {indiceRespuesta + 1} de {total}
        </span>
        <div className="quiz-progreso-barra" aria-hidden="true">
          <span style={{ width: `${(indiceRespuesta / total) * 100}%` }} />
        </div>
      </div>

      <p className="quiz-enunciado">{pregunta.enunciado}</p>
      {pregunta.pista && <p className="quiz-pista">{pregunta.pista}</p>}

      <form className="quiz-form" onSubmit={enviar} noValidate>
        <label className="quiz-label" htmlFor={`quiz-respuesta-${pregunta.id}`}>
          Tu respuesta
        </label>
        <input
          id={`quiz-respuesta-${pregunta.id}`}
          className="input-field quiz-input"
          type="text"
          value={valor}
          onChange={(evento) => {
            setValor(evento.target.value);
            if (error) setError('');
          }}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          placeholder="Escribí acá…"
          aria-describedby={error ? 'quiz-error' : undefined}
        />

        {error && (
          <p className="modal-error quiz-error" id="quiz-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="modal-button quiz-responder">
          Responder
        </button>
      </form>

      <p className="quiz-nota">Se responde una sola vez: no se puede volver atrás.</p>
    </div>
  );
};
