import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// ==========================================
// REALISTIC RAIN SYSTEM — Multi-layered, procedural
// ==========================================

// Far rain: subtle atmospheric particles
function FarRain({ count = 800 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 200
      arr[i * 3 + 1] = Math.random() * 60 + 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 200
    }
    return arr
  }, [count])
  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 0.3
      arr[i * 3 + 1] = -(1.5 + Math.random() * 0.8)
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.2
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] += velocities[i * 3 + 0] * delta * 60
      pos[i * 3 + 1] += velocities[i * 3 + 1] * delta * 60
      pos[i * 3 + 2] += velocities[i * 3 + 2] * delta * 60
      if (pos[i * 3 + 1] < -10) {
        pos[i * 3 + 0] = (Math.random() - 0.5) * 200
        pos[i * 3 + 1] = 60 + Math.random() * 20
        pos[i * 3 + 2] = (Math.random() - 0.5) * 200
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} primitive="points">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={new Float32Array(count).fill(0.04)} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        transparent
        opacity={0.15}
        color="#8AA3B8"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Mid rain: visible droplets with variation
function MidRain({ count = 1500 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 120
      arr[i * 3 + 1] = Math.random() * 50 - 5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 120
    }
    return arr
  }, [count])
  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 0.8
      arr[i * 3 + 1] = -(3 + Math.random() * 2)
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.4
    }
    return arr
  }, [count])
  const lengths = useMemo(() => {
    const arr = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      arr[i] = 0.3 + Math.random() * 0.5
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] += velocities[i * 3 + 0] * delta * 60
      pos[i * 3 + 1] += velocities[i * 3 + 1] * delta * 60
      pos[i * 3 + 2] += velocities[i * 3 + 2] * delta * 60
      if (pos[i * 3 + 1] < -10) {
        pos[i * 3 + 0] = (Math.random() - 0.5) * 120
        pos[i * 3 + 1] = 40 + Math.random() * 15
        pos[i * 3 + 2] = (Math.random() - 0.5) * 120
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} primitive="points">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={lengths} itemSize={1} />
        <bufferAttribute attach="attributes-alpha" array={new Float32Array(count).fill(0.5)} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        transparent
        opacity={0.6}
        vertexColors
        color="#A8C5D8"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Near rain: larger droplets with streaks
function NearRain({ count = 600 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 60
      arr[i * 3 + 1] = Math.random() * 30 + 5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 60
    }
    return arr
  }, [count])
  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 1.5
      arr[i * 3 + 1] = -(5 + Math.random() * 3)
      arr[i * 3 + 2] = (Math.random() - 0.5) * 0.8
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] += velocities[i * 3 + 0] * delta * 60
      pos[i * 3 + 1] += velocities[i * 3 + 1] * delta * 60
      pos[i * 3 + 2] += velocities[i * 3 + 2] * delta * 60
      if (pos[i * 3 + 1] < -5) {
        pos[i * 3 + 0] = (Math.random() - 0.5) * 60
        pos[i * 3 + 1] = 30 + Math.random() * 10
        pos[i * 3 + 2] = (Math.random() - 0.5) * 60
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} primitive="points">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={new Float32Array(count).fill(0.08)} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        transparent
        opacity={0.8}
        color="#CDE8F5"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Foreground: occasional large droplets very close to camera
function ForegroundDroplets({ count = 30 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 30
      arr[i * 3 + 1] = Math.random() * 15 + 10
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10 + 5 // close to camera
    }
    return arr
  }, [count])
  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 2
      arr[i * 3 + 1] = -(8 + Math.random() * 4)
      arr[i * 3 + 2] = (Math.random() - 0.5) * 1
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] += velocities[i * 3 + 0] * delta * 60
      pos[i * 3 + 1] += velocities[i * 3 + 1] * delta * 60
      pos[i * 3 + 2] += velocities[i * 3 + 2] * delta * 60
      if (pos[i * 3 + 1] < -3) {
        pos[i * 3 + 0] = (Math.random() - 0.5) * 30
        pos[i * 3 + 1] = 15 + Math.random() * 8
        pos[i * 3 + 2] = (Math.random() - 0.5) * 10 + 5
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} primitive="points">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={new Float32Array(count).fill(0.2)} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        transparent
        opacity={0.9}
        color="#E8F4FA"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Mist/fog particles at ground level
function GroundMist({ count = 200 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 100
      arr[i * 3 + 1] = Math.random() * 3
      arr[i * 3 + 2] = (Math.random() - 0.5) * 100
    }
    return arr
  }, [count])
  const offsets = useMemo(() => {
    const arr = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      arr[i] = Math.random() * Math.PI * 2
    }
    return arr
  }, [count])

  useFrame((state) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    const time = state.clock.getElapsedTime()
    for (let i = 0; i < count; i++) {
      pos[i * 3 + 0] += Math.sin(time * 0.3 + offsets[i]) * 0.02
      pos[i * 3 + 2] += Math.cos(time * 0.2 + offsets[i]) * 0.02
      pos[i * 3 + 1] = 0.5 + Math.sin(time * 0.5 + offsets[i]) * 1.5
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} primitive="points">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={new Float32Array(count).fill(0.5)} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        transparent
        opacity={0.08}
        color="#94A3B8"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

// Splash particles on impact
function SplashParticles({ count = 150 }) {
  const ref = useRef()
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 80
      arr[i * 3 + 1] = 0.1
      arr[i * 3 + 2] = (Math.random() - 0.5) * 80
    }
    return arr
  }, [count])
  const velocities = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2
      const speed = 0.5 + Math.random() * 1.5
      arr[i * 3 + 0] = Math.cos(angle) * speed
      arr[i * 3 + 1] = 1 + Math.random() * 2
      arr[i * 3 + 2] = Math.sin(angle) * speed
    }
    return arr
  }, [count])
  const lifetimes = useMemo(() => {
    const arr = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      arr[i] = Math.random()
    }
    return arr
  }, [count])

  useFrame((_, delta) => {
    if (!ref.current) return
    const pos = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      lifetimes[i] -= delta * 2
      if (lifetimes[i] <= 0) {
        pos[i * 3 + 0] = (Math.random() - 0.5) * 80
        pos[i * 3 + 1] = 0.1
        pos[i * 3 + 2] = (Math.random() - 0.5) * 80
        lifetimes[i] = 1
        const angle = Math.random() * Math.PI * 2
        const speed = 0.5 + Math.random() * 1.5
        velocities[i * 3 + 0] = Math.cos(angle) * speed
        velocities[i * 3 + 1] = 1 + Math.random() * 2
        velocities[i * 3 + 2] = Math.sin(angle) * speed
      } else {
        pos[i * 3 + 0] += velocities[i * 3 + 0] * delta * 30
        pos[i * 3 + 1] += velocities[i * 3 + 1] * delta * 30 - delta * 20
        pos[i * 3 + 2] += velocities[i * 3 + 2] * delta * 30
        velocities[i * 3 + 1] -= delta * 30
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} primitive="points">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute attach="attributes-size" array={lifetimes.map(l => l * 0.15)} itemSize={1} />
      </bufferGeometry>
      <pointsMaterial
        size={1}
        transparent
        opacity={0.7}
        color="#B8D4E8"
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  )
}

export function RealisticRainSystem({ intensity = 1 }) {
  return (
    <group>
      <FarRain count={Math.floor(800 * intensity)} />
      <MidRain count={Math.floor(1500 * intensity)} />
      <NearRain count={Math.floor(600 * intensity)} />
      <ForegroundDroplets count={Math.floor(30 * intensity)} />
      <GroundMist count={Math.floor(200 * intensity)} />
      <SplashParticles count={Math.floor(150 * intensity)} />
    </group>
  )
}

// Storm clouds using procedural layered geometry
export function StormClouds() {
  const cloudRefs = useMemo(() => Array.from({ length: 12 }, () => useRef()), [])

  useFrame((state) => {
    const time = state.clock.getElapsedTime()
    cloudRefs.forEach((ref, i) => {
      if (ref.current) {
        ref.current.rotation.y += 0.0001 * (i % 2 === 0 ? 1 : -1)
        ref.current.position.y += Math.sin(time * 0.1 + i) * 0.001
      }
    })
  })

  return (
    <group position={[0, 35, -20]}>
      {Array.from({ length: 12 }).map((_, i) => {
        const scale = 3 + Math.random() * 4
        const x = (Math.random() - 0.5) * 80
        const z = (Math.random() - 0.5) * 60 - 30
        const y = Math.random() * 5
        const opacity = 0.3 + Math.random() * 0.2
        return (
          <mesh
            key={i}
            ref={cloudRefs[i]}
            position={[x, y, z]}
            scale={[scale, scale * 0.6, scale * 0.8]}
            rotation={[Math.random() * 0.3, Math.random() * Math.PI, 0]}
          >
            <sphereGeometry args={[5, 8, 8]} />
            <meshStandardMaterial
              color="#1E293B"
              transparent
              opacity={opacity}
              roughness={1}
              metalness={0}
              depthWrite={false}
            />
          </mesh>
        )
      })}
    </group>
  )
}

// Atmospheric fog/haze
export function AtmosphericFog() {
  return (
    <group>
      <mesh position={[0, 15, 0]} scale={[200, 40, 200]}>
        <planeGeometry args={[1, 1, 2, 2]} />
        <meshBasicMaterial
          color="#0F172A"
          transparent
          opacity={0.15}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh position={[0, 5, 0]} scale={[150, 15, 150]}>
        <planeGeometry args={[1, 1, 2, 2]} />
        <meshBasicMaterial
          color="#1E293B"
          transparent
          opacity={0.08}
          depthWrite={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  )
}