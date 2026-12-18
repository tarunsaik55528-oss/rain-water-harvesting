import React, { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RealisticRainSystem } from './RealisticRainSystem'
import { StormClouds } from './RealisticRainSystem'
import { AtmosphericFog } from './RealisticRainSystem'
import { CanvasErrorBoundary } from './WebGLFallback'

// ==========================================
// RAIN PARTICLE SYSTEM — InstancedMesh for performance
// ==========================================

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

// ==========================================
// ROOFTOP SURFACE
// ==========================================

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

// ==========================================
// GUTTER SYSTEM
// ==========================================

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
      <mesh position={[28, -22, -20]} receiveShadow castShadow>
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

// ==========================================
// STORAGE TANK
// ==========================================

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

// ==========================================
// LIGHTS SETUP
// ==========================================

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

// ==========================================
// MAIN HERO COMPONENT
// ==========================================

export default function Hero3D({ onCalculateClick }) {
  // Use standard React state + setInterval for DOM typography animation outside Canvas
  const [typographyPhase, setTypographyPhase] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setTypographyPhase((prev) => (prev + 1) % 3)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const typographyLabels = ['RAIN', 'BECOMES', 'RESOURCE']
  const typographySubtitles = [
    'Precipitation begins over the catchment surface',
    'Rain falls on rooftop catchment — every drop has potential',
    'Water collected, filtered, and stored for later use'
  ]

  const labelColors = {
    RAIN: '#3B82F6',
    BECOMES: '#67C3F7',
    RESOURCE: '#F8F9FA'
  }

  return (
    <CanvasErrorBoundary
      fallback={
        <div className="webgl-fallback">
          <h3>WebGL Not Available</h3>
          <p>Interactive 3D mode is unavailable on this device.</p>
          <p>The full calculator and project information remain available.</p>
          <button onClick={() => { if (onCalculateClick) onCalculateClick(); window.location.hash = '#calculator'; }}>
            Go to Calculator
          </button>
        </div>
      }
    >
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

      {/* Cinematic "RAIN/BECOMES/RESOURCE" typography */}
      <div className="hero-typography" style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        width: '100%',
        pointerEvents: 'none'
      }}>
        <h1
          style={{
            fontFamily: "'Libre Baskerville', serif",
            fontSize: 'clamp(5rem, 12vw, 8rem)',
            fontWeight: 900,
            lineHeight: 1.05,
            marginBottom: '1rem',
            letterSpacing: '-0.08em',
            background: 'linear-gradient(135deg, #3B82F6, #67C3F7)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent'
          }}
        >
          {typographyLabels.map((label, i) =>
            i <= typographyPhase ? (
              <span key={i} style={{ display: 'block', color: labelColors[label] }}>
                {label}
              </span>
            ) : (
              <span key={i} style={{ display: 'none' }}>
                {label}
              </span>
            )
          )}
        </h1>

        <p
          style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.25rem)',
            lineHeight: 1.8,
            color: '#CBD5E1',
            marginBottom: '2rem',
            maxWidth: '720px',
            marginLeft: 'auto',
            marginRight: 'auto'
          }}
        >
          {typographyLabels.map((label, i) =>
            i <= typographyPhase ? (
              <span key={i} style={{ display: 'block' }}>
                {typographySubtitles[i]}
              </span>
            ) : (
              <span key={i} style={{ display: 'none' }}>
                {typographySubtitles[i]}
              </span>
            )
          )}
        </p>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            alignItems: 'center',
            marginTop: '2rem',
            pointerEvents: 'auto'
          }}
        >
          <button
            onClick={onCalculateClick}
            style={{
              padding: '1rem 2rem',
              background: 'linear-gradient(135deg, #38BDF8, #67C3F7)',
              color: '#0A0F1A',
              fontFamily: "'Libre Baskerville', serif",
              fontSize: '1rem',
              fontWeight: 700,
              borderRadius: 8,
              transition: 'background 0.3s, transform 0.3s, box-shadow 0.3s',
              boxShadow: '0 4px 24px rgba(58, 168, 199, 0.35)',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Calculate Harvest
          </button>
          <button
            style={{
              padding: '1rem 2rem',
              background: 'transparent',
              color: '#F8F9FA',
              border: '1px solid rgba(30, 58, 95, 0.3)',
              fontFamily: "'Libre Baskerville', serif",
              fontSize: '1rem',
              fontWeight: 600,
              borderRadius: 8,
              transition: 'all 0.3s',
              marginTop: '0'
            }}
          >
            Explore the System
          </button>
        </div>
      </div>
    </CanvasErrorBoundary>
  )
}