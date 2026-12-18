import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

const RAIN_COUNT = 1500

function RainSystem({ count = RAIN_COUNT, speed = 1.0 }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (!ref.current) return
    const positions = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      positions[i * 3 + 1] -= speed * delta * 50
      if (positions[i * 3 + 1] < -8) {
        positions[i * 3 + 1] = 12
        positions[i * 3 + 0] = (Math.random() - 0.5) * 60
        positions[i * 3 + 2] = (Math.random() - 0.5) * 60
      }
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 0] = (Math.random() - 0.5) * 60
      arr[i * 3 + 1] = Math.random() * 20 - 5
      arr[i * 3 + 2] = (Math.random() - 0.5) * 60
    }
    return arr
  }, [count])

  return (
    <points ref={ref} primitive="points">
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} itemSize={3} />
        <bufferAttribute
          attach="attributes-color"
          array={new Float32Array(count * 3).fill(0.7)}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  )
}

const InnerCanvas = ({ sceneType }) => (
  <Canvas
    camera={{ position: [0, 12, 25], fov: 45 }}
    gl={{ antialias: true, alpha: true }}
    shadows
  >
    <ambientLight intensity={0.35} />
    <directionalLight position={[15, 25, 15]} intensity={1.1} castShadow />

    <RainSystem count={RAIN_COUNT} speed={1.0} />

    {sceneType === 'clouds' && (
      <>
        <mesh position={[0, 8, 0]}>
          <sphereGeometry args={[4, 16, 16]} />
          <meshStandardMaterial color="#0F3A52" roughness={0.5} transparent opacity={0.6} />
        </mesh>
        <mesh position={[-5, 6, -3]}>
          <sphereGeometry args={[3, 16, 16]} />
          <meshStandardMaterial color="#0F3A52" roughness={0.5} transparent opacity={0.5} />
        </mesh>
        <mesh position={[5, 10, 2]}>
          <sphereGeometry args={[3.5, 16, 16]} />
          <meshStandardMaterial color="#0F3A52" roughness={0.5} transparent opacity={0.55} />
        </mesh>
      </>
    )}

    {sceneType === 'roof' && (
      <>
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow castShadow>
          <planeGeometry args={[50, 30]} />
          <meshStandardMaterial color="#0F3A52" roughness={0.45} metalness={0.15} />
        </mesh>
        <mesh position={[0, 1, -15]} receiveShadow castShadow>
          <boxGeometry args={[52, 1.5, 1.5]} />
          <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
        </mesh>
      </>
    )}

    {sceneType === 'gutter' && (
      <>
        <mesh position={[0, 1, -15]} receiveShadow castShadow>
          <boxGeometry args={[52, 2, 2]} />
          <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[22, -12, -15]} receiveShadow castShadow>
          <boxGeometry args={[2, 20, 2]} />
          <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.2} />
        </mesh>
        <mesh position={[22, -22, -15]} receiveShadow castShadow>
          <boxGeometry args={[3, 3, 3]} />
          <meshStandardMaterial color="#0D6B70" roughness={0.35} metalness={0.25} />
        </mesh>
      </>
    )}

    {sceneType === 'tank' && (
      <>
        <mesh position={[0, 0, 8]} receiveShadow castShadow>
          <cylinderGeometry args={[6, 6, 10, 24]} />
          <meshStandardMaterial color="#164E63" roughness={0.3} metalness={0.4} transparent opacity={0.35} />
        </mesh>
        <mesh position={[0, -2.5, 8]} receiveShadow castShadow>
          <cylinderGeometry args={[5.8, 10, 5.8, 24]} />
          <meshStandardMaterial color="#35C9E8" roughness={0.2} metalness={0.3} transparent opacity={0.65} />
        </mesh>
      </>
    )}
  </Canvas>
)

const FallbackUI = ({ onClick }) => (
  <div className="webgl-fallback">
    <h3>WebGL Not Available</h3>
    <p>Interactive 3D mode is unavailable on this device.</p>
    <p>The full calculator and project information remain available.</p>
    <button onClick={onClick}>
      Go to Calculator
    </button>
  </div>
)

export default function System3D({ sceneType = 'default' }) {
  return (
    <React.Fragment>
      <InnerCanvas sceneType={sceneType} />
    </React.Fragment>
  )
}