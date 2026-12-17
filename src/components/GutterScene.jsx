import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useMousePosition } from '../hooks/useMousePosition'

export default function GutterScene() {
  const canvasRef = useRef()
  const { x, y } = useMousePosition()
  const [waterFlow, setWaterFlow] = useState(0)
  const [isActive, setIsActive] = useState(false)

  // Simulate water flow when user interacts
  useEffect(() => {
    const handleClick = () => {
      setIsActive(true)
      setWaterFlow(0)
      // Animate water flow
      const interval = setInterval(() => {
        if (waterFlow < 100) {
          setWaterFlow(waterFlow + 5)
        } else {
          clearInterval(interval)
          setIsActive(false)
        }
      }, 100)
      return () => clearInterval(interval)
    }

    // Add click listener to gutter area
    const gutterArea = document.querySelector('.gutter-area')
    if (gutterArea) {
      gutterArea.addEventListener('click', handleClick)
    }

    return () => {
      gutterArea?.removeEventListener('click', handleClick)
    }
  }, [waterFlow])

  return (
    <Canvas
      ref={canvasRef}
      camera={{ position: { x: 0, y: 0, z: -10 }, fov: 75 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[100, 100, 100]} intensity={0.8} />

      {/* Gutter */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[-200, 20, 20]} />
        <meshStandardMaterial color="#4a5568" roughness={0.3} />
      </mesh>

      {/* Water flow animation */}
      <mesh position={[0, waterFlow / 100 * 10, 0]}>
        <boxGeometry args={[-200, 2, 20]} />
        <meshStandardMaterial color="rgba(0, 150, 200, 0.6)" roughness={0.3} />
      </mesh>

      {/* Downpipe */}
      <mesh position={[100, 0, 0]}>
        <boxGeometry args={[-20, 100, 20]} />
        <meshStandardMaterial color="#4a5568" roughness={0.3} />
      </mesh>
    </Canvas>
  )
}