import { useMemo } from 'react'
import * as THREE from 'three'

const FISSURES = [
  {
    name: 'central-sulcus',
    points: [[-0.3, 0.94, 0.48], [-0.28, 0.58, 0.56], [-0.22, 0.22, 0.56], [-0.18, -0.08, 0.46]],
  },
  {
    name: 'lateral-sulcus',
    points: [[-1.26, -0.28, 0.48], [-0.58, -0.26, 0.58], [0.18, -0.2, 0.58], [0.94, -0.3, 0.46]],
  },
  {
    name: 'parieto-occipital-sulcus',
    points: [[0.82, 0.86, 0.44], [0.94, 0.5, 0.56], [0.94, 0.16, 0.48]],
  },
]

function Fissure({ points }) {
  const geometry = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(...point)))
    return new THREE.TubeGeometry(curve, 36, 0.025, 8, false)
  }, [points])

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color="#243044" roughness={0.9} transparent opacity={0.68} />
    </mesh>
  )
}

export function BrainSulci() {
  return (
    <group>
      {FISSURES.map((fissure) => (
        <Fissure key={fissure.name} points={fissure.points} />
      ))}
    </group>
  )
}
