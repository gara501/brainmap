import { ContactShadows, Environment, Float, OrbitControls } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useEffect, useRef, useState } from 'react'
import { BRAIN_REGIONS } from '../data/brainRegions.js'
import { BrainRegion } from './BrainRegion.jsx'
import { BrainSulci } from './BrainSulci.jsx'

export function BrainScene({ selectedRegion, onSelectRegion, resetToken }) {
  const [hoveredRegion, setHoveredRegion] = useState(null)
  const groupRef = useRef()
  const controlsRef = useRef()

  useEffect(() => {
    controlsRef.current?.reset()
  }, [resetToken])

  useFrame((state) => {
    if (groupRef.current && !selectedRegion) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.3
    }
  })

  return (
    <>
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 6]} intensity={1.4} castShadow />
      <directionalLight position={[-4, 1, 4]} intensity={0.55} color="#f8c8d1" />
      <pointLight position={[0, 1.5, 3]} intensity={0.8} color="#ffeedd" />

      <Environment preset="studio" />

      <group ref={groupRef} rotation={[0.05, -0.28, 0]} scale={[1.15, 1.15, 1.15]}>
        <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.2}>
          {BRAIN_REGIONS.map((region) => (
            <BrainRegion
              key={region.id}
              region={region}
              isSelected={selectedRegion === region.id}
              isHovered={hoveredRegion === region.id}
              onSelect={onSelectRegion}
              onHover={setHoveredRegion}
            />
          ))}
          <BrainSulci />
        </Float>
      </group>

      <ContactShadows position={[0, -2, 0]} opacity={0.4} scale={10} blur={2} far={4} />

      <OrbitControls
        ref={controlsRef}
        enablePan={false}
        minDistance={3}
        maxDistance={8}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  )
}
