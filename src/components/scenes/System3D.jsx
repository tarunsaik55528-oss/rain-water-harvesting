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

    // Wrap around when rain drops below view
    if (position.y < -10) {
      position.y = startHeight
      position.x = (Math.random() - 0.5) * 80
      position.z = (Math.random() - 0.5) * 80
    }

    // Subtle tilt based on wind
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

// Layered rain systems with different speeds and densities
function RainLayer({ count, speed, density, zOffset, color }) {
  const instanceCount = count

  // Instanced positions
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 60
      arr[i * 3 + 1] = Math.random() * 40 + 40
      arr[i * 3 + 2] = (Math.random() - 0.5) * 60 + (zOffset || 0)
    }
    return arr
  }, [count, zOffset])

  // Instanced colors
  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3)
    const baseColor = new THREE.Color(color)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = baseColor.r + (Math.random() - 0.5) * 0.2
      arr[i * 3 + 1] = baseColor.g + (Math.random() - 0.5) * 0.2
      arr[i * 3 + 2] = baseColor.b + (Math.random() - 0.5) * 0.2
    }
    return arr
  }, [count, color])

  const velocities = useMemo(() => {
    const vel = new Array(count).fill(0).map((_, i) => ({
      y: speed + Math.random() * 0.5,
      x: (Math.random() - 0.5) * 0.1
    }))
    return vel
  }, [count, speed])

  return (
    <mesh receiveShadow>
      <instancedMesh
        geometry={new THREE.SphereGeometry(0.06, 4, 4)}
        count={instanceCount}
        positionAttribute={new THREE.InstancedBufferAttribute(positions, 3)}
        colorAttribute={new THREE.InstancedBufferAttribute(colors, 3)}
        material={new THREE.MeshBasicMaterial({
          transparent: true,
          opacity: density,
          sizeAttenuation: true
        })}
      />
    </mesh>
  )
}

// ==========================================
// STAGE-SPECIFIC SCENE COMPONENTS
// ==========================================

function Stage1_Rain({ progress = 0 }) {
  // Layered rain clouds in background
  return (
    <group position={[-15, progress * 20, -30]} rotation={[-0.2, 0, 0]}>
      {/* Dark storm clouds */}
      <mesh>
        <sphereGeometry args={[8, 16, 16]} />
        <meshStandardMaterial
          color="#0A0F1A"
          roughness={0.8}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Distant lightning flashes */}
      <mesh position={[0, Math.random() * 15, 0]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial
          color="#E8FFFC"
          emissive="#E8FFFC"
          emissiveIntensity={progress * 0.5}
          transparent
          opacity={0.3}
        />
      </mesh>
    </group>
  )
}

function Stage2_Rooftop({ progress = 0 }) {
  // Animated roof surface with rain impact ripple
  const rippleProgress = useRef(0)
  rippleProgress.current += 0.016

  return (
    <mesh rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
      <planeGeometry args={[55, 35]} />
      <meshStandardMaterial
        color="#0F3A52"
        roughness={0.4 + progress * 0.1}
        metalness={0.15}
      />
    </mesh>
  )
}

function Stage3_Collection({ progress = 0 }) {
  // Gutter system with flowing water animation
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

      {/* Flowing water in gutter */}
      <mesh position={[25, -5 + Math.sin(progress * 6) * 2, -18]} castShadow>
        <boxGeometry args={[3, 1 + Math.sin(progress * 8) * 0.5, 2]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.2} metalness={0.1} transparent opacity={0.7} />
      </mesh>
    </>
  )
}

function Stage4_FirstFlush({ progress = 0 }) {
  // First flush diversion - dirty water diverted away
  return (
    <>
      {/* Main collection pipe */}
      <mesh position={[0, 5, -25]} castShadow>
        <cylinderGeometry args={[1.5, 1.5, 20]} />
        <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Diversion channel - dirty water goes left */}
      <mesh position={[0, 3, -25]} castShadow>
        <boxGeometry args={[8, 1, 3]} />
        <meshStandardMaterial color="#4A5568" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Clean water goes right */}
      <mesh position={[10, 3, -25]} castShadow>
        <boxGeometry args={[8, 1, 3]} />
        <meshStandardMaterial color="#63B3E8" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Settling particles */}
      <mesh position={[0, 1, -35]}>
        <sphereGeometry args={[3, 16, 16]} />
        <meshStandardMaterial color="#0F3A52" roughness={0.5} transparent opacity={0.5} />
      </mesh>
    </>
  )
}

function Stage5_Filtration({ progress = 0 }) {
  // Filtration system with layered filters
  return (
    <>
      {/* Sediment trap */}
      <mesh position={[0, 3, -30]} receiveShadow castShadow>
        <boxGeometry args={[10, 2, 8]} />
        <meshStandardMaterial color="#4A5568" roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Activated carbon filter */}
      <mesh position={[15, 4, -30]} receiveShadow castShadow>
        <boxGeometry args={[6, 3, 6]} />
        <meshStandardMaterial color="#7F8C8D" roughness={0.4} metalness={0.1} />
      </mesh>

      {/* Final polish filter */}
      <mesh position={[-15, 4, -30]} receiveShadow castShadow>
        <boxGeometry args={[6, 3, 6]} />
        <meshStandardMaterial color="#5A9FB5" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Flowing filtered water */}
      <mesh position={[0, 2, -45]} castShadow>
        <cylinderGeometry args={[4, 4, 15]} />
        <meshStandardMaterial color="#38BDF8" roughness={0.2} metalness={0.1} transparent opacity={0.5} />
      </mesh>
    </>
  )
}

function Stage6_Storage({ litres = 0, kilolitres = 0, storageCapacity = 10000, progress = 0 }) {
  // Storage tank with water level animation
  const fillPercentage = storageCapacity > 0 ? Math.min((litres / storageCapacity) * 100, 100) : 0

  return (
    <group position={[-2, -2, -30]} scale={[1, 1 + progress * 0.1, 1]}>
      {/* Tank structure */}
      <mesh receiveShadow castShadow>
        <cylinderGeometry args={[8, 8, 20, 32]} />
        <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.5} />
      </mesh>

      {/* Water level with animated fill */}
      <mesh>
        <cylinderGeometry args={[7.8, 7.8, 20, 32]} />
        <meshStandardMaterial
          color="#35C9E8"
          roughness={0.15}
          metalness={0.3}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Water surface ripples */}
      <mesh position={[0, -1.8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#2AC1BC" roughness={0.3} metalness={0.1} transparent opacity={0.4} />
      </mesh>

      {/* Tank label */}
      <mesh position={[0, 8, 0]} rotation={[0, 0, Math.PI / 2]}>
        <planeGeometry args={[6, 2]} />
        <meshStandardMaterial color="#FFFFFF" transparent opacity={0.01} />
      </mesh>

      {/* Liters display indicator */}
      <mesh position={[0, -6, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 1]} />
        <meshStandardMaterial color="#67C3F7" transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

function Stage7_Calculation({ litres = 0, kilolitres = 0, formula = '' }) {
  // Calculation results visualization - floating numbers and water droplets
  return (
    <group>
      {/* Flowing water particles */}
      <mesh position={[0, -8, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 6]} />
        <meshStandardMaterial color="#3B82F6" transparent opacity={0.15} />
      </mesh>

      {/* Result droplets ascending */}
      <mesh>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#60A5FA" transparent opacity={0.6} />
      </mesh>

      {/* Water drop icon */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1, 3, 8, 32]} />
        <meshStandardMaterial color="#93C5FD" transparent opacity={0.5} />
      </mesh>

      {/* Calculation symbols */}
      <mesh position={[-6, -4, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.5, 0.3]} />
        <meshStandardMaterial color="#F8F9FA" />
      </mesh>

      <mesh position={[6, -4, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.5, 0.3]} />
        <meshStandardMaterial color="#F8F9FA" />
      </mesh>
    </group>
  )
}

function Stage8_WaterSaved({ litres = 0, kilolitres = 0, progress = 0 }) {
  // Celebration - water saved visualization
  return (
    <>
      {/* Confetti-like water particles */}
      <group>
        {Array.from({ length: Math.min(20, Math.floor(progress * 20))}).map((_, i) => (
          <mesh key={i} position={[(Math.random() - 0.5) * 20, Math.random() * 15, (Math.random() - 0.5) * 20]} rotation={[(Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.5]}>
            <sphereGeometry args={[0.3, 12, 12]} />
            <meshStandardMaterial color="#38BDF8" transparent opacity={0.8} />
          </mesh>
        ))}
      </group>

      {/* Water droplet animation */}
      <mesh position={[0, -3, 0]} rotation={[Math.PI / 2, progress * 0.3, 0]}>
        <torusGeometry args={[2, 1.5, 6, 32]} />
        <meshStandardMaterial color="#67C3F7" transparent opacity={0.5} />
      </mesh>

      {/* "Water Saved" text in 3D */}
      <mesh position={[0, 5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[8, 2]} />
        <meshStandardMaterial color="#FFFFFF" transparent opacity={0.01} />
      </mesh>

      {/* Flow animation below */}
      <mesh position={[0, -10, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[12, 4]} />
        <meshStandardMaterial color="#2563EB" transparent opacity={0.2} />
      </mesh>
    </>
  )
}

function Stage9_Awareness({ progress = 0 }) {
  // Awareness & educational content in 3D
  return (
    <group>
      {/* World map silhouette */}
      <mesh position={[-20, 5, 0]} rotation={[0, 0, Math.PI / 4]}>
        <planeGeometry args={[15, 10]} />
        <meshStandardMaterial color="#0F3A52" transparent opacity={0.3} />
      </mesh>

      {/* Water droplet orbiting */}
      <mesh position={[0, 8, 15]} rotation={[0, progress * 0.2, 0]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshStandardMaterial color="#67C3F7" transparent opacity={0.4} />
      </mesh>

      {/* Drop path arrows */}
      {Array.from({ length: 5 }).map((_, i) => (
        <mesh key={i} position={[(Math.random() - 0.5) * 20, 2, (Math.random() - 0.5) * 20]} rotation={[(Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3]}>
          <cylinderGeometry args={[0.5, 0.1, 3]} />
          <meshStandardMaterial color="#E2E8F0" transparent opacity={0.5} />
        </mesh>
      ))}

      {/* Educational nodes */}
      <mesh position={[20, 3, -15]} rotation={[0, 0.1, 0]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#F87171" transparent opacity={0.3} />
      </mesh>

      <mesh position={[-20, 3, -15]} rotation={[0, -0.1, 0]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial color="#FBBF24" transparent opacity={0.3} />
      </mesh>
    </group>
  )
}

// ==========================================
// MAIN SCENE COMPONENT WITH CAMERA JOURNEYS
// ==========================================

const STAGE_CONFIGS = [
  { name: 'rain', minProgress: 0, maxProgress: 0.15, title: 'RAIN', subtitle: 'Precipitation begins over the catchment' },
  { name: 'rooftop', minProgress: 0.15, maxProgress: 0.3, title: 'BECOMES', subtitle: 'Rain falls on rooftop catchment' },
  { name: 'collection', minProgress: 0.3, maxProgress: 0.45, title: 'RESOURCE', subtitle: 'Water flows through gutters and pipes' },
  { name: 'first-flush', minProgress: 0.45, maxProgress: 0.6, title: 'FIRST FLUSH', subtitle: 'Initial dirty water is diverted' },
  { name: 'filtration', minProgress: 0.6, maxProgress: 0.75, title: 'FILTRATION', subtitle: 'Water is cleaned before storage' },
  { name: 'storage', minProgress: 0.75, maxProgress: 0.9, title: 'STORAGE', subtitle: 'Water stored in tanks for later use' },
  { name: 'water-saved', minProgress: 0.9, maxProgress: 0.95, title: 'WATER SAVED', subtitle: 'Celebrating collected rainwater' },
  { name: 'awareness', minProgress: 0.95, maxProgress: 1.0, title: 'AWARENESS', subtitle: 'Understanding our water footprint' },
]

export default function System3D({ sceneType = 'default', litres = 0, kilolitres = 0, storageCapacity = 10000, onSectionChange }) {
  const sceneRef = useRef()
  const [currentStage, setCurrentStage] = useState(0)
  const [progress, setProgress] = useState(0)
  const cameraState = useRef({ position: [0, 12, 25], fov: 45 })

  // Track scroll progress to determine active stage
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section[id]')
      let maxProgress = 0

      sections.forEach((section, i) => {
        const rect = section.getBoundingClientRect()
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight
        const sectionProgress = Math.max(0, 1 - Math.abs(rect.top) / viewportHeight)

        if (section.id.startsWith('stage')) {
          maxProgress = Math.max(maxProgress, sectionProgress)
        }
      })

      // Determine which stage is most active
      if (maxProgress > 0) {
        const stageIndex = Math.min(STAGE_CONFIGS.length - 1, Math.floor(maxProgress * STAGE_CONFIGS.length))
        setCurrentStage(stageIndex)

        // Update camera based on stage
        const stage = STAGE_CONFIGS[stageIndex]
        const targetPos = getCameraPositionForStage(stage.name)
        cameraState.current = {
          position: targetPos,
          fov: 45
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Camera position based on stage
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

  // useFrame to animate based on progress
  useFrame((state, delta) => {
    // Smooth progress update
    const targetProgress = Math.min(1, progress + delta * 0.01)
    setProgress(targetProgress)

    // Animate camera smoothly
    const target = getCameraPositionForStage(STAGE_CONFIGS[currentStage].name)
    const current = cameraState.current.position
    cameraState.current.position = [
      current[0] + (target[0] - current[0]) * 0.05,
      current[1] + (target[1] - current[1]) * 0.05,
      current[2] + (target[2] - current[2]) * 0.05
    ]
  })

  return (
    <group ref={sceneRef}>
      {/* Render stages based on progress */}
      {STAGE_CONFIGS.map((stage, i) => {
        const stageProgress = progress
        const isActive = i === currentStage
        const nextStage = STAGE_CONFIGS[i + 1]
        const stageMin = stage.minProgress
        const stageMax = stage.maxProgress

        // Calculate this stage's visibility based on overall progress
        const stageVisibility = isActive ? 1 : Math.max(0, Math.min(1, (stageProgress - stageMin) / (stageMax - stageMin)))

        if (stageVisibility > 0) {
          switch (stage.name) {
            case 'rain':
              return <Stage1_Rain progress={stageProgress} key={i} />
            case 'rooftop':
              return <Stage2_Rooftop progress={stageProgress} key={i} />
            case 'collection':
              return <Stage3_Collection progress={stageProgress} key={i} />
            case 'first-flush':
              return <Stage4_FirstFlush progress={stageProgress} key={i} />
            case 'filtration':
              return <Stage5_Filtration progress={stageProgress} key={i} />
            case 'storage':
              return <Stage6_Storage litres={litres} kilolitres={kilolitres} storageCapacity={storageCapacity} progress={stageProgress} key={i} />
            case 'water-saved':
              return <Stage7_Calculation litres={litres} kilolitres={kilolitres} formula="" key={i} />
            case 'awareness':
              return <Stage9_Awareness progress={stageProgress} key={i} />
            default:
              return null
          }
        }
        return null
      })}

      {/* Ambient lights that adapt to stage */}
      <ambientLight intensity={0.3 + currentStage * 0.05} />
      <directionalLight position={[15, 25 + currentStage * 5, 15]} intensity={1.1 + currentStage * 0.1} castShadow />

      {/* Progress indicator overlay visual */}
      <group position={[0, -10, 0]} rotation={[0, 0, 0]}>
        <mesh>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial color="#0A0F1A" transparent opacity={0.7} />
        </mesh>
      </group>
    </group>
  )
}