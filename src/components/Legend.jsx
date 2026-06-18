export function Legend({ regions, activeRegionId, onSelectRegion }) {
  return (
    <nav className="brain-legend" aria-label="Regiones cerebrales">
      <h2>Regiones Cerebrales</h2>
      {regions.map((region) => (
        <button
          key={region.id}
          className={activeRegionId === region.id ? 'brain-legend__item is-active' : 'brain-legend__item'}
          type="button"
          onClick={() => onSelectRegion(activeRegionId === region.id ? null : region.id)}
          style={{ '--region-color': region.color }}
        >
          <span className="brain-legend__swatch" />
          <span>{region.name}</span>
        </button>
      ))}
    </nav>
  )
}
