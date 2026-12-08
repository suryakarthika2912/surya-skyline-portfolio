import { Sparkles } from '@react-three/drei'
import { Canvas, useFrame } from '@react-three/fiber'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

function pseudoRandom(seed) {
  const value = Math.sin(seed * 12.9898 + 78.233) * 43758.5453
  return value - Math.floor(value)
}

function buildCityLayout() {
  const towers = []
  const count = 44

  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1)
    const x = (t - 0.5) * 34 + (pseudoRandom(i + 1) - 0.5) * 0.9
    const layer = i % 3
    const z = -6.5 - layer * 3.8 - pseudoRandom(i + 41) * 1.6

    // Frame hero copy on the left while raising signature spires on the right/horizon
    const rightBias = x > 1 ? 1.45 : x < -6 ? 1.15 : 0.72
    const height = (2.1 + pseudoRandom(i + 101) * 6.4) * rightBias
    const width = 0.55 + pseudoRandom(i + 201) * 0.85
    const depth = 0.55 + pseudoRandom(i + 301) * 0.85
    const isGold = pseudoRandom(i + 401) > 0.72

    towers.push({ x, z, width, height, depth, isGold })
  }

  return towers
}

function CityTowers() {
  const bodyRef = useRef(null)
  const trimRef = useRef(null)
  const spireRef = useRef(null)
  const towers = useMemo(() => buildCityLayout(), [])

  useEffect(() => {
    const dummy = new THREE.Object3D()
    const bodyColor = new THREE.Color()
    const accentColor = new THREE.Color()

    towers.forEach((tower, idx) => {
      dummy.position.set(tower.x, tower.height / 2 - 3.6, tower.z)
      dummy.scale.set(tower.width, tower.height, tower.depth)
      dummy.updateMatrix()
      bodyRef.current.setMatrixAt(idx, dummy.matrix)

      const shade = 0.06 + (idx % 3) * 0.018
      bodyColor.setRGB(shade * 0.55, shade * 0.85, shade * 1.75)
      bodyRef.current.setColorAt(idx, bodyColor)

      // Glowing neon roofline crown
      dummy.position.set(tower.x, tower.height - 3.55, tower.z)
      dummy.scale.set(tower.width * 1.02, 0.08, tower.depth * 1.02)
      dummy.updateMatrix()
      trimRef.current.setMatrixAt(idx, dummy.matrix)

      accentColor.set(tower.isGold ? '#e5b95c' : '#22d3ee')
      trimRef.current.setColorAt(idx, accentColor)

      // Vertical architectural light strip along tower edge
      dummy.position.set(
        tower.x - tower.width * 0.42,
        tower.height * 0.52 - 3.6,
        tower.z + tower.depth * 0.51,
      )
      dummy.scale.set(0.04, tower.height * 0.78, 0.04)
      dummy.updateMatrix()
      spireRef.current.setMatrixAt(idx, dummy.matrix)
      spireRef.current.setColorAt(idx, accentColor)
    })

    bodyRef.current.instanceMatrix.needsUpdate = true
    trimRef.current.instanceMatrix.needsUpdate = true
    spireRef.current.instanceMatrix.needsUpdate = true

    if (bodyRef.current.instanceColor) {
      bodyRef.current.instanceColor.needsUpdate = true
    }
    if (trimRef.current.instanceColor) {
      trimRef.current.instanceColor.needsUpdate = true
    }
    if (spireRef.current.instanceColor) {
      spireRef.current.instanceColor.needsUpdate = true
    }
  }, [towers])

  return (
    <group>
      <instancedMesh ref={bodyRef} args={[null, null, towers.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.55} metalness={0.65} />
      </instancedMesh>

      <instancedMesh ref={trimRef} args={[null, null, towers.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>

      <instancedMesh ref={spireRef} args={[null, null, towers.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial transparent opacity={0.78} toneMapped={false} />
      </instancedMesh>
    </group>
  )
}

function CameraRig({ pointerRef, reducedMotion }) {
  useFrame((state, delta) => {
    if (reducedMotion) return
    const targetX = pointerRef.current.x * 0.9
    const targetY = 0.65 + pointerRef.current.y * 0.35
    const damping = Math.min(1, delta * 2.2)

    state.camera.position.x += (targetX - state.camera.position.x) * damping
    state.camera.position.y += (targetY - state.camera.position.y) * damping
    state.camera.lookAt(0, 0.2, -10)
  })

  return null
}

/**
 * Lightweight procedural 3D night skyline rendered via React Three Fiber.
 */
export default function SkylineThreeScene({ pointerRef, reducedMotion }) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.65, 6.2], fov: 46, near: 0.1, far: 45 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#040714']} />
      <fog attach="fog" args={['#040714', 9, 26]} />

      <ambientLight intensity={0.75} color="#7dd3fc" />
      <directionalLight
        position={[8, 12, 6]}
        intensity={1.5}
        color="#bae6fd"
      />
      <pointLight
        position={[5, 4, -5]}
        intensity={18}
        distance={22}
        color="#22d3ee"
      />
      <pointLight
        position={[-6, 3, -8]}
        intensity={10}
        distance={18}
        color="#e5b95c"
      />

      <CityTowers />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.6, -10]}>
        <planeGeometry args={[52, 32]} />
        <meshStandardMaterial
          color="#050b1d"
          metalness={0.8}
          roughness={0.35}
        />
      </mesh>

      <gridHelper
        args={[52, 44, '#0e7490', '#0b1d3a']}
        position={[0, -3.58, -10]}
      />

      <Sparkles
        count={42}
        scale={[26, 10, 14]}
        position={[0, 1.8, -8]}
        size={1.8}
        speed={reducedMotion ? 0 : 0.25}
        opacity={0.65}
        color="#67e8f9"
      />
      <Sparkles
        count={18}
        scale={[22, 8, 12]}
        position={[1, 2.2, -9]}
        size={2.1}
        speed={reducedMotion ? 0 : 0.18}
        opacity={0.55}
        color="#f5d078"
      />

      <CameraRig pointerRef={pointerRef} reducedMotion={reducedMotion} />
    </Canvas>
  )
}
