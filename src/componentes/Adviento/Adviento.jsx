import React, { useState } from 'react';
import { Casillero } from './Casillero';
import { ModalRegalo } from './ModalRegalo';
import { ContadorProximoRegalo } from './ContadorProximoRegalo';
import { useAdviento } from '../../hooks/useAdviento';
import { antesDeDiciembre, proximoRegalo } from '../../utils/adviento';
import './Adviento.css';

export const Adviento = () => {
  const {
    regalos,
    hoy,
    abiertosCount,
    vales,
    estadoDe,
    esDisponible,
    yaAbierto,
    abrirRegalo,
    canjearVale,
    quiz,
    responderEnQuiz,
    cerrarFeedbackQuiz,
  } = useAdviento();

  const [seleccionado, setSeleccionado] = useState(null);

  const proximo = proximoRegalo(hoy);

  const abrir = (regalo) => {
    abrirRegalo(regalo.dia);
    setSeleccionado(regalo);
  };

  const valesCanjeados = regalos.filter((regalo) => regalo.tipo === 'vale' && vales[regalo.dia]);
  const porcentaje = Math.round((abiertosCount / regalos.length) * 100);

  return (
    <section className="adviento">
      <header className="adviento-header">
        <p className="adviento-kicker">Diciembre 2026</p>
        <h2 className="adviento-titulo">Calendario de Adviento</h2>
        <p className="adviento-sub">
          Treinta regalos, uno por día. Cada uno se abre únicamente el día que le toca.
        </p>

        <ContadorProximoRegalo proximo={proximo} />

        <div className="adviento-progreso">
          <div
            className="adviento-progreso-barra"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={regalos.length}
            aria-valuenow={abiertosCount}
            aria-label="Regalos abiertos"
          >
            <span style={{ width: `${porcentaje}%` }} />
          </div>
          <p className="adviento-progreso-texto">
            {abiertosCount} de {regalos.length} abiertos
          </p>
        </div>

        {antesDeDiciembre(hoy) && (
          <p className="adviento-aviso">
            El calendario se abre el 1° de diciembre de 2026. Cada día vas a poder
            destapar uno, y solo ese: si no lo abrís ese día, se queda cerrado.
          </p>
        )}
      </header>

      <div className="adviento-grid">
        {regalos.map((regalo) => (
          <Casillero
            key={regalo.dia}
            regalo={regalo}
            estado={estadoDe(regalo.dia)}
            abierto={yaAbierto(regalo.dia)}
            disponible={esDisponible(regalo.dia)}
            onAbrir={abrir}
          />
        ))}
      </div>

      {valesCanjeados.length > 0 && (
        <div className="adviento-vales">
          <h3 className="adviento-vales-titulo">Vales canjeados</h3>
          <ul className="adviento-vales-lista">
            {valesCanjeados.map((regalo) => (
              <li key={regalo.dia}>
                <span className="adviento-vales-dia">Día {regalo.dia}</span>
                <span>{regalo.vale?.titulo || regalo.titulo}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {seleccionado && (
        <ModalRegalo
          regalo={seleccionado}
          vales={vales}
          onCanjearVale={canjearVale}
          quiz={quiz}
          onResponderQuiz={responderEnQuiz}
          onCerrarFeedbackQuiz={cerrarFeedbackQuiz}
          onClose={() => setSeleccionado(null)}
        />
      )}
    </section>
  );
};
