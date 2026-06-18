export function SceneToolbar({ onReset, onShowIntro }) {
  return (
    <div className="scene-toolbar" aria-label="Controles de escena">
      <button type="button" onClick={onReset}>
        Reset
      </button>
      <button type="button" onClick={onShowIntro}>
        Intro
      </button>
    </div>
  )
}
