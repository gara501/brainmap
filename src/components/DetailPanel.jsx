export function DetailPanel({ region, onClose }) {
  if (!region) return null

  return (
    <aside className="detail-panel" style={{ '--region-color': region.color }}>
      <div className="detail-panel__header">
        <h2>{region.name}</h2>
        <button className="detail-panel__close" type="button" onClick={onClose} aria-label="Cerrar detalle">
          x
        </button>
      </div>

      <div className="detail-panel__rule" />

      <p className="detail-panel__description">{region.description}</p>

      <section className="detail-panel__section">
        <h3>Funciones principales</h3>
        <div className="detail-panel__tags">
          {region.functions.map((brainFunction) => (
            <span key={brainFunction}>{brainFunction}</span>
          ))}
        </div>
      </section>

      <section className="detail-panel__section">
        <h3 className="detail-panel__risk-title">Trastornos asociados</h3>
        <ul className="detail-panel__disorders">
          {region.disorders.map((disorder) => (
            <li key={disorder}>{disorder}</li>
          ))}
        </ul>
      </section>

      <p className="detail-panel__hint">
        Consejo: haz clic en otra region del cerebro para comparar funciones, o arrastra para rotar la vista 3D.
      </p>
    </aside>
  )
}
