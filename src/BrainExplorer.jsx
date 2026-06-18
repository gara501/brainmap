import { Canvas } from '@react-three/fiber'
import { useMemo, useState } from 'react'
import { ControlsHint } from './components/ControlsHint.jsx'
import { DetailPanel } from './components/DetailPanel.jsx'
import { IntroPanel } from './components/IntroPanel.jsx'
import { Legend } from './components/Legend.jsx'
import { SceneHeader } from './components/SceneHeader.jsx'
import { SceneToolbar } from './components/SceneToolbar.jsx'
import { BRAIN_REGIONS } from './data/brainRegions.js'
import './styles/brainExplorer.css'
import { BrainScene } from './three/BrainScene.jsx'

export function BrainExplorer() {
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [resetToken, setResetToken] = useState(0)
  const [showIntro, setShowIntro] = useState(() => window.location.hash.includes('intro=true'))
  const selectedRegionData = useMemo(
    () => BRAIN_REGIONS.find((region) => region.id === selectedRegion),
    [selectedRegion],
  )

  function resetScene() {
    setSelectedRegion(null)
    setResetToken((token) => token + 1)
  }

  return (
    <main className="brain-explorer">
      <SceneHeader />
      <SceneToolbar onReset={resetScene} onShowIntro={() => setShowIntro(true)} />

      <Canvas camera={{ position: [0, 0, 5], fov: 45 }} shadows gl={{ antialias: true, alpha: true }}>
        <BrainScene selectedRegion={selectedRegion} onSelectRegion={setSelectedRegion} resetToken={resetToken} />
      </Canvas>

      <DetailPanel region={selectedRegionData} onClose={() => setSelectedRegion(null)} />
      <Legend regions={BRAIN_REGIONS} activeRegionId={selectedRegion} onSelectRegion={setSelectedRegion} />
      <ControlsHint />
      {showIntro ? <IntroPanel onClose={() => setShowIntro(false)} /> : null}
    </main>
  )
}

export default BrainExplorer
