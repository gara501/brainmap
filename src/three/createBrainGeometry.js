import * as THREE from 'three'

function createOutlineGeometry(outline) {
  const shape = new THREE.Shape()
  shape.moveTo(outline[0][0], outline[0][1])

  for (let index = 1; index < outline.length; index += 1) {
    shape.lineTo(outline[index][0], outline[index][1])
  }

  shape.closePath()

  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.38,
    bevelEnabled: true,
    bevelSize: 0.08,
    bevelThickness: 0.1,
    bevelSegments: 10,
    curveSegments: 24,
  })

  geometry.translate(0, 0, -0.19)
  geometry.computeVertexNormals()
  return geometry
}

export function createBrainGeometry(region) {
  if (region.shape === 'brainstem') {
    const geometry = new THREE.CapsuleGeometry(0.48, 1.25, 12, 24)
    geometry.rotateZ(Math.PI * 0.02)
    return geometry
  }

  if (region.outline) {
    return createOutlineGeometry(region.outline)
  }

  const geometry = new THREE.SphereGeometry(1, 64, 48)
  geometry.computeVertexNormals()
  return geometry
}
