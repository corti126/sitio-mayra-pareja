import './SobreCarta.css';

export const SobreCarta = ({ onOpenLetter }) => {
  return (
    <div className="sobre-container">
      <button
        type="button"
        className="envelope"
        onClick={onOpenLetter}
        aria-label="Abrir la carta"
      >
        <span className="envelope-flap" aria-hidden="true"></span>
        <span className="envelope-body" aria-hidden="true"></span>
        <span className="envelope-heart" aria-hidden="true">❤️</span>
      </button>

      <p className="sobre-outro-text">¡Hacé clic para descubrirlo!</p>
    </div>
  );
};
