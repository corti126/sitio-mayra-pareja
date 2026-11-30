import { useCallback, useEffect, useMemo, useState } from 'react';
import { adventCalendar } from '../data/adventCalendar';
import { diaDeHoy, estadoDia, getFechaArgentina } from '../utils/adviento';

const KEY_ABIERTOS = 'mayra-adviento-abiertos';
const KEY_VALES = 'mayra-adviento-vales';
const KEY_QUIZ = 'mayra-adviento-quiz';

const leerJSON = (clave, porDefecto) => {
  try {
    const crudo = window.localStorage.getItem(clave);
    return crudo ? JSON.parse(crudo) : porDefecto;
  } catch (error) {
    return porDefecto;
  }
};

const guardarJSON = (clave, valor) => {
  try {
    window.localStorage.setItem(clave, JSON.stringify(valor));
  } catch (error) {
    // Sin almacenamiento disponible: el progreso no persiste, pero la sección funciona.
  }
};

const QUIZ_VACIO = { respuestas: [] };

/**
 * Estado de la sección Adviento: fecha en Buenos Aires, regalos abiertos,
 * vales canjeados y progreso del quiz (todo en LocalStorage).
 */
export const useAdviento = () => {
  const [hoy, setHoy] = useState(() => getFechaArgentina());
  const [abiertos, setAbiertos] = useState(() => leerJSON(KEY_ABIERTOS, []));
  const [vales, setVales] = useState(() => leerJSON(KEY_VALES, {}));
  const [quiz, setQuiz] = useState(() => {
    const guardado = leerJSON(KEY_QUIZ, null);
    return guardado && Array.isArray(guardado.respuestas) ? guardado : QUIZ_VACIO;
  });

  // Recalcular la fecha periódicamente y al volver a la pestaña, así los regalos
  // se desbloquean sin necesidad de reiniciar la app.
  useEffect(() => {
    const tick = () => setHoy(getFechaArgentina());
    const id = window.setInterval(tick, 30000);

    const alVolver = () => {
      if (!document.hidden) tick();
    };

    document.addEventListener('visibilitychange', alVolver);
    window.addEventListener('focus', alVolver);

    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', alVolver);
      window.removeEventListener('focus', alVolver);
    };
  }, []);

  const regalos = useMemo(
    () => [...adventCalendar].sort((a, b) => a.dia - b.dia),
    []
  );

  const regaloQuiz = useMemo(
    () => adventCalendar.find((regalo) => regalo.tipo === 'quiz') || null,
    []
  );

  const preguntas = useMemo(() => regaloQuiz?.preguntas || [], [regaloQuiz]);

  const diaActual = useMemo(() => diaDeHoy(hoy), [hoy]);

  /**
   * Estado real de un casillero: 'hoy' | 'futuro' | 'pasado' | 'fuera'.
   * La vista previa NO cambia el estado, solo la disponibilidad.
   */
  const estadoDe = useCallback(
    (dia) => estadoDia(dia, hoy),
    [hoy]
  );

  /** ¿Se puede abrir? Sólo el día que le corresponde. */
  const esDisponible = useCallback(
    (dia) => estadoDia(dia, hoy) === 'hoy',
    [hoy]
  );

  const abrirRegalo = useCallback((dia) => {
    setAbiertos((previos) => {
      if (previos.includes(dia)) return previos;
      const siguientes = [...previos, dia].sort((a, b) => a - b);
      guardarJSON(KEY_ABIERTOS, siguientes);
      return siguientes;
    });
  }, []);

  const canjearVale = useCallback((dia) => {
    setVales((previos) => {
      if (previos[dia]) return previos;
      const siguiente = { ...previos, [dia]: new Date().toISOString() };
      guardarJSON(KEY_VALES, siguiente);
      return siguiente;
    });
  }, []);

  /**
   * Registra una respuesta del quiz. Cada respuesta se guarda en el momento,
   * así si cierra la app y vuelve, sigue donde quedó y no puede empezar de cero.
   * Al terminar se guarda el puntaje y el quiz queda cerrado.
   */
  const responderEnQuiz = useCallback(
    (valor, correcta) => {
      setQuiz((previo) => {
        if (previo.completado) return previo;
        const respuestas = [...(previo.respuestas || []), { valor, correcta }];
        const completado = respuestas.length >= preguntas.length;

        const siguiente = {
          respuestas,
          completado,
          puntaje: respuestas.filter((respuesta) => respuesta.correcta).length,
          // Índice de la respuesta que todavía no se mostró en el cartel.
          feedback: respuestas.length - 1,
          ...(completado ? { fecha: new Date().toISOString() } : {}),
        };

        guardarJSON(KEY_QUIZ, siguiente);
        return siguiente;
      });
    },
    [preguntas.length]
  );

  /** Cierra el cartel de correcta/incorrecta y pasa a la siguiente pregunta. */
  const cerrarFeedbackQuiz = useCallback(() => {
    setQuiz((previo) => {
      if (previo.feedback === null || previo.feedback === undefined) return previo;
      const siguiente = { ...previo, feedback: null };
      guardarJSON(KEY_QUIZ, siguiente);
      return siguiente;
    });
  }, []);

  const yaAbierto = useCallback((dia) => abiertos.includes(dia), [abiertos]);
  const valeCanjeado = useCallback((dia) => Boolean(vales[dia]), [vales]);

  /** Cuántos regalos se pueden abrir hoy (1 durante diciembre, 0 antes/después). */
  const desbloqueados = useMemo(
    () => regalos.filter((regalo) => estadoDia(regalo.dia, hoy) === 'hoy').length,
    [regalos, hoy]
  );

  const abiertosCount = useMemo(
    () => regalos.filter((regalo) => abiertos.includes(regalo.dia)).length,
    [regalos, abiertos]
  );

  return {
    regalos,
    hoy,
    diaActual,
    desbloqueados,
    abiertosCount,
    abiertos,
    vales,
    estadoDe,
    esDisponible,
    yaAbierto,
    abrirRegalo,
    valeCanjeado,
    canjearVale,
    preguntas,
    quiz,
    responderEnQuiz,
    cerrarFeedbackQuiz,
  };
};
