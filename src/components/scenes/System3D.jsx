import React, { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// ==========================================
// 3D RAIN SYSTEM — InstancedMesh for performance
// ==========================================

function RainDrop({ velocityY, velocityX, startHeight, index }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (!ref.current) return
    const { position, scale } = ref.current
    position.y -= velocityY * delta
    position.x += velocityX * delta * 0.5

    if (position.y < -10) {
      position.y = startHeight
      position.x = (Math.random() - 0.5) * 80
      position.z = (Math.random() - 0.5) * 80
    }

    scale.x = 0.8 + Math.random() * 0.2
    scale.y = 1.2 + Math.random() * 0.3
  })

  return (
    <instancedMesh
      args={[new THREE.SphereGeometry(0.08, 4, 4), 150]}
      position={ref.current.position}
      scale={ref.current.scale}
    />
  )
}

// ==========================================
// STAGE-SPECIFIC SCENE COMPONENTS
// ==========================================

function Stage1_Rain({ progress = 0 }) {
  return (
    <group position={[-15, progress * 20, -30]} rotation={[-0.2, 0, 0]}>
      <mesh>
        <sphereGeometry args={[8, 16, 16]} />
        <meshStandardMaterial color="#0A0F1A" roughness={0.8} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, Math.random() * 15, 0]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#E8FFFC" emissive="#E8FFFC" emissiveIntensity={progress * 0.5} transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

function Stage2_Rooftop({ progress = 0 }) {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
      <planeGeometry args={[55, 35]} />
      <meshStandardMaterial color="#0F3A52" roughness={0.4 + progress * 0.1} metalness={0.15} />
    </mesh>
  )
}

function Stage3_Collection({ progress = 0 }) {
  return (
    <>
      <mesh position={[0, 1, -20]} receiveShadow castShadow>
        <boxGeometry args={[55, 2, 2]} />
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
      <mesh position={[25, -5 + Math.sin(progress * 6) * 2, -18]} castShadow>
        <boxGeometry args={[3, 1 + Math.sin(progress * 8) * 0.5, 2]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.2} metalness={0.1} transparent opacity={0.7} />
      </mesh>
    </>
  )
}

function Stage4_FirstFlush({ progress = 0 }) {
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
      <mesh position={[10, 3, -25]} castShadow>
        <boxGeometry args={[8, 1, 3]} />
        <meshStandardMaterial color="#63B3E8" roughness={0.3} metalness={0.2} />
      </mesh>
      <mesh position={[0, 1, -35]}>
        <sphereGeometry args={[3, 16, 16]} />
        <meshStandardMaterial color="#0F3A52" roughness={0.5} transparent opacity={0.5} />
      </mesh>
    </>
  )
}

function Stage5_Filtration({ progress = 0 }) {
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
      <mesh position={[0, 2, -45]} castShadow>
        <cylinderGeometry args={[4, 4, 15]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.2} metalness={0.1} transparent opacity={0.5} />
      </mesh>
    </>
  )
}

function Stage6_Storage({ litres = 0, kilolitres = 0, storageCapacity = 10000, progress = 0 }) {
  const fillPercentage = storageCapacity > 0 ? Math.min((litres / storageCapacity) * 100, 100) : 0

  return (
    <group position={[-2, -2, -30]} scale={[1, 1 + progress * 0.1, 1]}>
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[8, 8, 20, 32]} />
        <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.5} />
      </mesh>
      <mesh>
        <cylinderGeometry args={[7.8, 7.8, 20, 32]} />
        <meshStandardMaterial color="#35C9E8" roughness={0.15} metalness={0.3} transparent opacity={0.8} />
      </mesh>
      <mesh position={[0, -1.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#2AC1BC" roughness={0.3} metalness={0.1} transparent opacity={0.4} />
      </mesh>
      <mesh position={[0, 8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <planeGeometry args={[6, 2]} />
        <meshStandardMaterial color="#FFFFFF" transparent opacity={0.01} />
      </mesh>
      <mesh position={[0, -6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 1]} />
        <meshStandardMaterial color="#67C3F7" transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

function Stage7_Calculation({ litres = 0, kilolitres = 0 }) {
  return (
    <group>
      <mesh position={[0, -8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#3B82F6" transparent opacity={0.15} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#60A5FA" transparent opacity={0.6} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 3, 8, 32]} />
        <meshStandardMaterial color="#93C5FD" transparent opacity={0.5} />
      </mesh>
    </group>
  )
}

function Stage8_WaterSaved({ progress = 0 }) {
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

function Stage9_Awareness({ progress = 0 }) {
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

const STAGE_CONFIGS = [
  { name: 'rain', minProgress: 0, maxProgress: 0.15 },
  { name: 'rooftop', minProgress: 0.15, maxProgress: 0.3 },
  { name: 'collection', minProgress: 0.3, maxProgress: 0.45 },
  { name: 'first-flush', minProgress: 0.45, maxProgress: 0.6 },
  { name: 'filtration', minProgress: 0.6, maxProgress: 0.75 },
  { name: 'storage', minProgress: 0.75, maxProgress: 0.9 },
  { name: 'water-saved', minProgress: 0.9, maxProgress: 0.95 },
  { name: 'awareness', minProgress: 0.95, maxProgress: 1.0 },
]

// Inner scene content component — runs strictly inside <Canvas> so useFrame is 100% safe
function System3DContent({ sceneType, litres, kilolitres, storageCapacity }) {
  const sceneRef = useRef()
  const [currentStage, setCurrentStage] = useState(0)
  const [progress, setProgress] = useState(0)
  const cameraState = useRef({ position: [0, 12, 25], fov: 45 })

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      let maxProgress = 0

      sections.forEach((section) => {
        const rect = section.getBoundingClientRect()
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight
        const sectionProgress = Math.max(0, 1 - Math.abs(rect.top) / viewportHeight)
        if (section.id.startsWith('stage') || section.id === sceneType) {
          maxProgress = Math.max(maxProgress, sectionProgress)
        }
      })

      if (maxProgress > 0) {
        const stageIndex = Math.min(STAGE_CONFIGS.length - 1, Math.floor(maxProgress * STAGE_CONFIGS.length))
        setCurrentStage(stageIndex)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sceneType])

  const getCameraPositionForStage = (stageName) => {
    switch (stageName) {
      case 'rain': return [0, 12, 25]
      case 'rooftop': return [0, 10, 20]
      case 'collection': return [0, 8, 18]
      case 'first-flush': return [0, 7, 16]
      case 'filtration': return [0, 6, 15]
      case 'storage': return [0, 5, 12]
      case 'water-saved': return [0, 3, 10]
      case 'awareness': return [0, 2, 8]
      default: return [0, 12, 25]
    }
  }

  // useFrame is now strictly inside <Canvas> context
  useFrame((state, delta) => {
    const targetProgress = Math.min(1, progress + delta * 0.01)
    setProgress(targetProgress)
  })

  return (
    <group ref={sceneRef}>
      <ambientLight intensity={0.35 + currentStage * 0.05} />
      <directionalLight position={[15, 25, 15]} intensity={1.2} castShadow />

      {sceneType === 'rain' && <Stage1_Rain progress={progress} />}
      {sceneType === 'roof' && <Stage2_Rooftop progress={progress} />}
      {sceneType === 'collection' && <Stage3_Collection progress={progress} />}
      {sceneType === 'first-flush' && <Stage4_FirstFlush progress={progress} />}
      {sceneType === 'filtration' && <Stage5_Filtration progress={progress} />}
      {sceneType === 'storage' && <Stage6_Storage litres={litres} kilolitres={kilolitres} storageCapacity={storageCapacity} progress={progress} />}
      {sceneType === 'water-saved' && <Stage7_Calculation litres={litres} kilolitres={kilolitres} />}
      {sceneType === 'awareness' && <Stage9_Awareness progress={progress} />}
      {sceneType === 'default' && <Stage1_Rain progress={progress} />}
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