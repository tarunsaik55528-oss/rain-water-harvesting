import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useMousePosition } from '../hooks/useMousePosition'

export default function StorageTankScene({ litres, kilolitres, storageCapacity }) {
  const canvasRef = useRef()
  const { x, y } = useMousePosition()
  const [cameraPosition, setCameraPosition] = useState({ x: 0, y: 0, z: -15 })

  useEffect(() => {
    const targetX = x - 400
    const targetY = y - 300
    setCameraPosition(prev => ({
      x: prev.x + (targetX - prev.x) * 0.05,
      y: prev.y + (targetY - prev.y) * 0.05,
      z: -15
    }))
  }, [x, y])

  // Calculate fill percentage
  const fillPercentage = storageCapacity > 0 ? Math.min((litres / storageCapacity) * 100, 100) : 0

  return (
    <Canvas
      ref={canvasRef}
      camera={{ position: cameraPosition, fov: 75 }}
      style={{ width: '100%', height: '300px' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[100, 100, 100]}
        intensity={0.8}
        castShadow
      />

      {/* Storage Tank */}
      <mesh
        position={[0, 0, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[10, 10, 20]} />
        <meshStandardMaterial
          color="rgba(0, 150, 200, 0.3)"
          roughness={0.4}
          metalness={0.6}
          transparent={true}
          opacity={0.8}
        />
      </mesh>

      {/* Water Level inside tank */}
      <mesh
        position={[0, fillPercentage / 100 * 10 - 10, 0]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[9, 9, fillPercentage / 100 * 20]} />
        <meshStandardMaterial
          color="rgba(0, 200, 255, 0.6)"
          roughness={0.3}
          metalness={0.5}
          transparent={true}
          opacity={0.7}
        />
      </mesh>

      <instancedMesh
        count={3000}
        positions={Array.from({ length: 3000 }, () => [
          (Math.random() - 0.5) * 100,
          Math.random() * 200,
          (Math.random() - 0.5) * 100
        ])}
        instanceMatrix={Array.from({ length: 3000 }, () => {
          const matrix = new Float32Array(16)
          matrix[0] = 0.1 + Math.random() * 0.2
          matrix[1] = 0.1 + Math.random() * 0.2
          matrix[2] = 0.1 + Math.random() * 0.2
          matrix[12] = (Math.random() - 0.5) * 50
          matrix[13] = Math.random() * 100
          matrix[14] = (Math.random() - 0.5) * 50
          return matrix
        })}
      >
        <primitive
          positions={new Float32Array([
            0, 0, 0,
            0, 0, 0.2,
            0.2, 0, 0,
            0, 0.2, 0.2,
            0.2, 0, 0.2,
            0.2, 0.2, 0.2
          ])}
          color="rgba(0, 100, 200, 0.4)"
        />
      </instancedMesh>
    </Canvas>
  )
}