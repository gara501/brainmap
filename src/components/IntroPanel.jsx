export function IntroPanel({ onClose }) {
  return (
    <section className="intro-panel" aria-label="Introduccion">
      <div className="intro-panel__content">
        <h2>Explora el cerebro en 3D</h2>
        <p>
          Gira el modelo, acerca la camara y selecciona una region coloreada para revisar sus funciones,
          trastornos asociados y ubicacion anatomica.
        </p>
        <button type="button" onClick={onClose}>
          Comenzar
        </button>
      </div>
    </section>
  )
}
