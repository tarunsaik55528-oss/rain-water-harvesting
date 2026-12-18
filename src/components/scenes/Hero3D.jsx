import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { CanvasErrorBoundary } from './WebGLFallback'

// Rain particle system using BufferGeometry + Points
function RainSystem({ count = 2000, rainSpeed = 1.2, wind = 0.05 }) {
  const pointsRef = useRef()

  useFrame((state, delta) => {
    if (!pointsRef.current) return
    const positions = pointsRef.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] -= rainSpeed * delta * 60
      positions[i * 3 + 0] += wind * delta * 30
      if (positions[i * 3 + 1] < -10) {
        positions[i * 3 + 1] = 40
        positions[i * 3 + 0] = (Math.random() - 0.5) * 120
      }
    }
    pointsRef.current.geometry.attributes.position.needsUpdate = true
  })

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 120
      arr[i * 3 + 1] = Math.random() * 50 - 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 120
    }
    return arr
  }, [count])

  return (
    <points ref={pointsRef} primitive="points">
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          array={new Float32Array(count * 3).fill(0.6)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  )
}

// Rooftop surface
function RooftopSurface() {
  return (
    <mesh
      position={[0, 0, 0]}
      rotation={[Math.PI / 2, 0, 0]}
      receiveShadow
      castShadow
    >
      <planeGeometry args={[60, 40]} />
      <meshStandardMaterial
        color="#0F3A52"
        roughness={0.45}
        metalness={0.15}
      />
    </mesh>
  )
}

// Gutter system
function GutterSystem() {
  return (
    <>
      <mesh position={[0, 1, -20]} receiveShadow castShadow>
        <boxGeometry args={[62, 2, 2]} />
        <meshStandardMaterial
          color="#164E63"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[28, -12, -20]} receiveShadow castShadow>
        <boxGeometry args={[2, 24, 2]} />
        <meshStandardMaterial
          color="#164E63"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
      <mesh position={[28, -24, -20]} receiveShadow castShadow>
        <boxGeometry args={[4, 4, 4]} />
        <meshStandardMaterial
          color="#0D6B70"
          roughness={0.35}
          metalness={0.25}
        />
      </mesh>
      <mesh position={[28, -28, -20]} receiveShadow castShadow>
        <cylinderGeometry args={[2, 2, 4]} />
        <meshStandardMaterial
          color="#0B5FA5"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
    </>
  )
}

// Storage tank with fill level
function StorageTank({ fillPercentage = 0 }) {
  const waterRef = useRef()

  useFrame(() => {
    if (!waterRef.current) return
    const targetY = (fillPercentage / 100) * 6 - 3
    const currentY = waterRef.current.position.y
    waterRef.current.position.y += (targetY - currentY) * 0.05
    waterRef.current.scale.y = Math.max(0.01, fillPercentage / 100)
  })

  return (
    <group position={[0, 0, 15]}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[8, 8, 12, 24]} />
        <meshStandardMaterial
          color="#164E63"
          roughness={0.3}
          metalness={0.4}
          transparent
          opacity={0.35}
        />
      </mesh>
      <mesh ref={waterRef} position={[0, -3, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[7.8, 12, 7.8, 24]} />
        <meshStandardMaterial
          color="#35C9E8"
          roughness={0.2}
          metalness={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>
      <mesh position={[0, 3, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[1, 1, 6]} />
        <meshStandardMaterial
          color="#164E63"
          roughness={0.3}
          metalness={0.2}
        />
      </mesh>
    </group>
  )
}

function Lights() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <directionalLight position={[20, 30, 20]} intensity={1.2} castShadow />
      <pointLight
        position={[-20, 10, 20]}
        intensity={0.8}
        color="#35C9E8"
        distance={100}
        decay={1}
      />
    </>
  )
}

const InnerCanvas = () => (
  <Canvas
    shadows
    camera={{ position: [0, 25, 40], fov: 45 }}
    gl={{ antialias: true, alpha: true }}
  >
    <Lights />
    <RainSystem count={2500} rainSpeed={1.5} wind={0.08} />
    <RooftopSurface />
    <GutterSystem />
    <StorageTank fillPercentage={35} />
  </Canvas>
)

export default function Hero3D() {
  return (
    <CanvasErrorBoundary
      fallback={
        <div className="webgl-fallback">
          <h3>WebGL Not Available</h3>
          <p>Interactive 3D mode is unavailable on this device.</p>
          <p>The full calculator and project information remain available.</p>
          <button onClick={() => { window.location.hash = '#calculator'; }}>
            Go to Calculator
          </button>
        </div>
      }
    >
      <InnerCanvas />
    </CanvasErrorBoundary>
  )
}