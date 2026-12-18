import React, { useRef, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// TankContent runs entirely inside a <Canvas> parent — useFrame is safe here
function TankContent({ fillPercentage }) {
  const tankRef = useRef()
  const waterRef = useRef()

  useFrame(() => {
    if (!waterRef.current) return
    const targetY = (fillPercentage / 100) * 10 - 5
    const currentY = waterRef.current.position.y
    // Smooth interpolation toward target fill level
    waterRef.current.position.y += (targetY - currentY) * 0.04
    // Scale the water surface to match fill percentage
    waterRef.current.scale.y = Math.max(0.005, fillPercentage / 100)
    // Subtle water movement animation
    waterRef.current.rotation.z = Math.sin(Date.now() * 0.002) * 0.02
  })

  return (
    <>
      {/* Environment lights — placed inside Canvas child, safe for useFrame */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[20, 30, 20]} intensity={1.2} castShadow />
      <pointLight position={[-20, 10, 20]} intensity={0.8} color="#35C9E8" distance={100} decay={1} />

      {/* Tank stand */}
      <mesh position={[0, -8, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[7, 7, 16, 24]} />
        <meshStandardMaterial color="#164E63" roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Tank body — outer structure */}
      <mesh ref={tankRef} receiveShadow castShadow>
        <cylinderGeometry args={[8, 8, 20, 32]} />
        <meshStandardMaterial
          color="#164E63"
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>

      {/* Water level — fills up based on fillPercentage */}
      <mesh ref={waterRef} position={[0, -5, 0]} receiveShadow castShadow>
        <cylinderGeometry args={[7.8, 1, 7.8, 32]} />
        <meshStandardMaterial
          color="#35C9E8"
          roughness={0.15}
          metalness={0.3}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Inlet pipe at top of tank */}
      <mesh position={[0, 5, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[1.2, 1.2, 8]} />
        <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Overflow indicator — when tank is full */}
      {fillPercentage >= 100 && (
        <mesh position={[8, 5, 0]} castShadow>
          <sphereGeometry args={[0.6, 16, 16]} />
          <meshStandardMaterial color="#F87171" roughness={0.2} metalness={0.1} />
        </mesh>
      )}
    </>
  )
}

// Main StorageTank component — Canvas wrapper ensures useFrame safety
export function StorageTank3D({ litres = 0, kilolitres = 0, storageCapacity = 10000 }) {
  const fillPercentage = storageCapacity > 0 ? Math.min((litres / storageCapacity) * 100, 100) : 0

  return (
    <Canvas
      camera={{ position: [0, 10, 30], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      shadows
    >
      <TankContent fillPercentage={fillPercentage} />
    </Canvas>
  )
}

export default StorageTank3D