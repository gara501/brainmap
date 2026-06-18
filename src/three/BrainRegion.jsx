import { Html } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import { useMemo, useRef } from 'react'
import * as THREE from 'three'
import { createBrainGeometry } from './createBrainGeometry.js'

function mixColor(color, target, amount) {
  return new THREE.Color(color).lerp(new THREE.Color(target), amount)
}

function Gyrus({ points, color, selected }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)))
    return new THREE.TubeGeometry(curve, 28, selected ? 0.026 : 0.021, 8, false)
  }, [points, selected])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial
        color={mixColor(color, '#101827', 0.55)}
        roughness={0.8}
        metalness={0}
        transparent
        opacity={selected ? 0.62 : 0.42}
      />
    </mesh>
  )
}

export function BrainRegion({ region, isSelected, isHovered, onSelect, onHover }) {
  const meshRef = useRef()
  const geometry = useMemo(() => createBrainGeometry(region), [region])
  const basePosition = region.position ?? [0, 0, 0]
  const baseRotation = region.rotation ?? [0, 0, 0]
  const baseScale = region.scale ?? [1, 1, 1]
  const labelPosition = region.labelPosition ?? [0, 1.3, 0]

  useFrame((state) => {
    if (!meshRef.current) return

    const pulse = isSelected ? 1 + Math.sin(state.clock.elapsedTime * 3) * 0.03 : 1
    const hoverScale = isHovered ? 1.025 : 1
    const targetScale = baseScale.map((value) => value * pulse * hoverScale)

    meshRef.current.scale.lerp(new THREE.Vector3(...targetScale), 0.1)
  })

  return (
    <mesh
      ref={meshRef}
      position={basePosition}
      rotation={baseRotation}
      scale={baseScale}
      geometry={geometry}
      onClick={(event) => {
        event.stopPropagation()
        onSelect(isSelected ? null : region.id)
      }}
      onPointerOver={(event) => {
        event.stopPropagation()
        onHover(region.id)
        document.body.style.cursor = 'pointer'
      }}
      onPointerOut={() => {
        onHover(null)
        document.body.style.cursor = 'default'
      }}
    >
      <meshPhysicalMaterial
        color={region.color}
        transparent
        opacity={isSelected ? 1 : isHovered ? 0.95 : 0.88}
        roughness={0.56}
        metalness={0.02}
        clearcoat={0.18}
        clearcoatRoughness={0.32}
        emissive={isSelected ? region.color : '#000000'}
        emissiveIntensity={isSelected ? 0.16 : 0}
      />

      {region.gyri.map((path) => (
        <Gyrus key={path.flat().join(':')} points={path} color={region.color} selected={isSelected} />
      ))}

      {isSelected ? (
        <mesh geometry={geometry} scale={[1.02, 1.02, 1.02]}>
          <meshBasicMaterial color={region.color} wireframe transparent opacity={0.15} />
        </mesh>
      ) : null}

      {isHovered || isSelected ? (
        <Html position={labelPosition} center distanceFactor={8}>
          <div className="brain-region-label" style={{ borderColor: region.color }}>
            {region.name}
          </div>
        </Html>
      ) : null}
    </mesh>
  )
}
