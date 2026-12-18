import React, { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RealisticRainSystem, StormClouds, AtmosphericFog } from './RealisticRainSystem'
import { StorageTank3D } from './StorageTank3D'

// ==========================================
// SCENE STAGE CONFIGURATIONS
// ==========================================

const STAGE_CONFIGS = [
  { name: 'rain', minProgress: 0, maxProgress: 0.15, label: '01 RAIN' },
  { name: 'rooftop', minProgress: 0.15, maxProgress: 0.3, label: '02 ROOFTOP' },
  { name: 'collection', minProgress: 0.3, maxProgress: 0.45, label: '03 COLLECTION' },
  { name: 'first-flush', minProgress: 0.45, maxProgress: 0.6, label: '04 FIRST FLUSH' },
  { name: 'filtration', minProgress: 0.6, maxProgress: 0.75, label: '05 FILTRATION' },
  { name: 'storage', minProgress: 0.75, maxProgress: 0.9, label: '06 STORAGE' },
  { name: 'water-saved', minProgress: 0.9, maxProgress: 0.95, label: '07 WATER SAVED' },
  { name: 'awareness', minProgress: 0.95, maxProgress: 1.0, label: '09 AWARENESS' },
]

// Camera positions for each stage
const CAMERA_POSITIONS = {
  rain: [0, 12, 25],
  rooftop: [0, 10, 20],
  collection: [0, 8, 18],
  'first-flush': [0, 7, 16],
  filtration: [0, 6, 15],
  storage: [0, 5, 12],
  'water-saved': [0, 3, 10],
  awareness: [0, 2, 8],
}

// Scene labels
const STAGE_LABELS = {
  rain: '01 RAIN',
  rooftop: '02 ROOFTOP',
  collection: '03 COLLECTION',
  'first-flush': '04 FIRST FLUSH',
  filtration: '05 FILTRATION',
  storage: '06 STORAGE',
  'water-saved': '07 WATER SAVED',
  awareness: '09 AWARENESS',
}

function getStageFromProgress(progress) {
  if (progress <= 0) return { name: 'rain', min: 0, max: 0.15 }
  if (progress >= 1) return { name: 'awareness', min: 0.95, max: 1.0 }

  for (const config of STAGE_CONFIGS) {
    if (progress >= config.minProgress && progress < config.maxProgress) {
      return { name: config.name, min: config.minProgress, max: config.maxProgress }
    }
  }
  return { name: 'rain', min: 0, max: 0.15 }
}

// Inner content component — all useFrame calls are strictly inside <Canvas>
function System3DContent({ sceneType, litres, kilolitres, storageCapacity, onStageChange }) {
  const sceneRef = useRef()
  const [progress, setProgress] = useState(0)
  const [currentStage, setCurrentStage] = useState('rain')
  const cameraState = useRef({ position: [0, 12, 25], fov: 45 })
  const scrollProgress = useRef(0)

  useEffect(() => {
    // Determine stage based on progress
    const stage = getStageFromProgress(progress)
    setCurrentStage(stage.name)
    onStageChange?.(stage.name)
  }, [progress, onStageChange])

  useEffect(() => {
    const handleScroll = () => {
      // Calculate progress from scroll position
      const sections = document.querySelectorAll('section[id]')
      let maxProgress = 0
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        const sectionProgress = Math.max(0, 1 - Math.abs(rect.top) / viewportHeight)
        if (section.id.startsWith('stage')) {
          maxProgress = Math.max(maxProgress, sectionProgress)
        }
      })

      scrollProgress.current = maxProgress
      const newProgress = Math.min(1, maxProgress)
      setProgress(newProgress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // useFrame is strictly inside <Canvas> context
  useFrame((state) => {
    // Interpolate progress based on scroll
    if (scrollProgress.current > 0) {
      const targetProgress = Math.min(1, scrollProgress.current)
      const delta = (targetProgress - progress + 0.001) * 0.1
      setProgress(prev => Math.min(1, prev + delta))
    }
  })

  const getCameraPositionForStage = (stage) => CAMERA_POSITIONS[stage] || [0, 12, 25]

  return (
    <group ref={sceneRef}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[15, 25, 15]} intensity={1.2} castShadow />

      {/* Rain system - only in rain stage */}
      {sceneType === 'rain' && <RealisticRainSystem intensity={1} />}
      {sceneType === 'default' && <RealisticRainSystem intensity={1} />}

      {/* Storm clouds */}
      {sceneType !== 'storage' && sceneType !== 'awareness' && <StormClouds />}

      {/* Stage-specific geometry */}
      {sceneType === 'rain' && <RainScene progress={progress} />}
      {sceneType === 'rooftop' && <RooftopScene progress={progress} />}
      {sceneType === 'collection' && <CollectionScene progress={progress} />}
      {sceneType === 'first-flush' && <FirstFlushScene progress={progress} />}
      {sceneType === 'filtration' && <FiltrationScene progress={progress} />}
      {sceneType === 'storage' && <StorageTank3D litres={litres} kilolitres={kilolitres} storageCapacity={storageCapacity} />}
      {sceneType === 'water-saved' && <WaterSavedScene progress={progress} />}
      {sceneType === 'awareness' && <AwarenessScene progress={progress} />}
      {sceneType === 'default' && <RainScene progress={progress} />}
    </group>
  )
}

// ==========================================
// SCENE SUB-COMPONENTS
// ==========================================

function RainScene({ progress }) {
  return (
    <group position={[0, 0, 0]} rotation={[0, 0, 0]}>
      {/* Ground plane */}
      <mesh receiveShadow castShadow>
        <planeGeometry args={[80, 80]} />
        <meshStandardMaterial color="#1E2B3B" roughness={0.8} />
      </mesh>

      {/* Grass area */}
      <group position={[-20, 0, -20]}>
        {Array.from({ length: 30 }).map((_, i) => (
          <mesh key={i}>
            <cylinderGeometry args={[0.2, 0, 0.8, 12]} />
            <meshStandardMaterial color="#3B82F6" transparent opacity={0.4} />
          </mesh>
        ))}
      </group>
    </group>
  )
}

function RooftopScene({ progress }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
      <planeGeometry args={[60, 40]} />
      <meshStandardMaterial color="#0F3A52" roughness={0.4} metalness={0.15} />
    </mesh>
  )
}

function CollectionScene({ progress }) {
  return (
    <>
      <mesh position={[0, 1, -20]} receiveShadow castShadow>
        <boxGeometry args={[60, 2, 2]} />
        <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[30, -15, -20]} receiveShadow castShadow>
        <boxGeometry args={[3, 18, 3]} />
        <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[30, -25, -20]} receiveShadow castShadow>
        <boxGeometry args={[4, 4, 4]} />
        <meshStandardMaterial color="#0D6B70" roughness={0.35} metalness={0.25} />
      </mesh>
    </>
  )
}

function FirstFlushScene({ progress }) {
  return (
    <>
      <mesh position={[0, 5, -25]} castShadow>
        <cylinderGeometry args={[1.5, 1.5, 20]} />
        <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[0, 3, -25]} castShadow>
        <boxGeometry args={[8, 1, 3]} />
        <meshStandardMaterial color="#4A5568" roughness={0.4} metalness={0.1} />
      </mesh>
    </>
  )
}

function FiltrationScene({ progress }) {
  return (
    <>
      <mesh position={[0, 3, -30]} receiveShadow castShadow>
        <boxGeometry args={[10, 2, 8]} />
        <meshStandardMaterial color="#4A5568" roughness={0.5} metalness={0.1} />
      </mesh>
      <mesh position={[15, 4, -30]} receiveShadow castShadow>
        <boxGeometry args={[6, 3, 6]} />
        <meshStandardMaterial color="#7F8C8D" roughness={0.4} metalness={0.1} />
      </mesh>
      <mesh position={[-15, 4, -30]} receiveShadow castShadow>
        <boxGeometry args={[6, 3, 6]} />
        <meshStandardMaterial color="#5A9FB5" roughness={0.3} metalness={0.1} />
      </mesh>
    </>
  )
}

function WaterSavedScene({ progress }) {
  return (
    <group>
      {Array.from({ length: Math.min(20, Math.floor(progress * 20)) }).map((_, i) => (
        <mesh key={i} position={[(Math.random() - 0.5) * 20, Math.random() * 15, (Math.random() - 0.5) * 20]}>
          <sphereGeometry args={[0.3, 12, 12]} />
          <meshStandardMaterial color="#38BDF8" transparent opacity={0.8} />
        </mesh>
      ))}
      <mesh position={[0, -3, 0]} rotation={[Math.PI / 2, progress * 0.3, 0]}>
        <torusGeometry args={[2, 1.5, 6, 32]} />
        <meshStandardMaterial color="#67C3F7" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function AwarenessScene({ progress }) {
  return (
    <group>
      <mesh position={[-20, 5, 0]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[15, 10]} />
        <meshStandardMaterial color="#0F3A52" transparent opacity={0.3} />
      </mesh>
      <mesh position={[0, 8, 15]} rotation={[0, progress * 0.2, 0]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial color="#67C3F7" transparent opacity={0.4} />
      </mesh>
    </group>
  )
}

// Main System3D export — wraps System3DContent in <Canvas>
export default function System3D({ sceneType = 'default', litres = 0, kilolitres = 0, storageCapacity = 10000 }) {
  return (
    <Canvas
      camera={{ position: [0, 12, 25], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <System3DContent
        sceneType={sceneType}
        litres={litres}
        kilolitres={kilolitres}
        storageCapacity={storageCapacity}
      />
    </Canvas>
  )
}