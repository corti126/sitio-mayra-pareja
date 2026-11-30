import './Listaa.css';
import { FaTrashAlt, FaCalendarAlt } from 'react-icons/fa';

// Las tareas guardan la fecha visible (es-AR, "15.09.2025") y, desde el fix del
// modal, también 'fechaOrden' en ISO ("2025-09-15"). Solo la ISO se puede parsear
// de forma confiable; la mostramos formateada y usamos la ISO para ordenar.
const aTimestamp = (tarea) => {
  const iso = tarea.fechaOrden;
  if (iso) {
    const t = new Date(iso).getTime();
    if (!Number.isNaN(t)) return t;
  }
  const dmy = /^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/.exec(tarea.fecha || '');
  if (dmy) {
    const t = new Date(+dmy[3], +dmy[2] - 1, +dmy[1]).getTime();
    if (!Number.isNaN(t)) return t;
  }
  return Number.POSITIVE_INFINITY;
};

export const Lista = ({ tareas, toggleCompletada, eliminarTarea, cargando }) => {
  const tareasOrdenadas = [...tareas]
    .map((tarea) => ({ tarea, ts: aTimestamp(tarea) }))
    .sort((a, b) => a.ts - b.ts)
    .map(({ tarea }) => tarea);

  return (
    <div className="lista-container">
      <h2 className="lista-titulo">Lista a futuro</h2>
      <div className="task-list">
        {cargando ? (
          <p className="empty-list-message">Cargando tus planes…</p>
        ) : tareasOrdenadas.length === 0 ? (
          <p className="empty-list-message">
            Ingresa la primer tarea
          </p>
        ) : (
          tareasOrdenadas.map(tarea => (
            <div key={tarea.id} className="task-item">
              <div className="task-content">
                <input
                  type="checkbox"
                  checked={Boolean(tarea.completada)}
                  onChange={() => toggleCompletada(tarea.id, tarea.completada)}
                  className="task-checkbox"
                  aria-label={`Marcar como ${tarea.completada ? 'pendiente' : 'completada'}: ${tarea.texto}`}
                />
                <span className={`task-text ${tarea.completada ? 'completed' : ''}`}>
                  {tarea.texto}
                </span>
              </div>
              <div className="task-actions">
                {tarea.fecha && (
                  <div className="task-date">
                    <FaCalendarAlt className="date-icon" aria-hidden="true" />
                    <span>{tarea.fecha}</span>
                  </div>
                )}
                <button
                  className="delete-button"
                  onClick={() => eliminarTarea(tarea.id)}
                  aria-label={`Eliminar ${tarea.texto}`}
                  title="Eliminar"
                >
                  <FaTrashAlt aria-hidden="true" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
