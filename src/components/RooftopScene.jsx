import { useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { useMousePosition } from '../hooks/useMousePosition'

export default function RooftopScene() {
  const canvasRef = useRef()
  const { x, y } = useMousePosition()
  const [cameraPosition, setCameraPosition] = useState({ x: 0, y: 0, z: 0 })

  useEffect(() => {
    // Smooth camera movement based on mouse position
    const targetX = x - 200
    const targetY = y - 200

    // Only move if user is interacting
    if (Math.abs(mouseX - x) > 5 || Math.abs(mouseY - y) > 5) {
      setCameraPosition(prev => ({
        x: prev.x + (targetX - prev.x) * 0.05,
        y: prev.y + (targetY - prev.y) * 0.05,
        z: -20
      }))
    }
  }, [x, y])

  return (
    <Canvas
      ref={canvasRef}
      camera={{ position: cameraPosition, fov: 75 }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight
        position={[100, 100, 100]}
        intensity={0.8}
        castShadow
      />

      {/* Rooftop surface */}
      <mesh
        position={[0, 0, 0]}
        castShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="#1a2235"
          roughness={0.5}
          metalness={0.1}
          transparent={true}
          opacity={0.8}
        />
      </mesh>

      {/* Water surface */}
      <mesh
        position={[0, 0, 0]}
        castShadow
      >
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial
          color="rgba(0, 100, 200, 0.3)"
          roughness={0.8}
          metalness={0.2}
          transparent={true}
          opacity={0.7}
        />
      </mesh>

      {/* Gutter */}
      <mesh
        position={[-100, 0, 0]}
        castShadow
      >
        <boxGeometry args={[-200, 20, 20]} />
        <meshStandardMaterial
          color="#4a5568"
          roughness={0.3}
          metalness={0.3}
        />
      </mesh>

      {/* Downpipe */}
      <mesh
        position={[100, 0, 0]}
        castShadow
      >
        <boxGeometry args={[-20, 100, 20]} />
        <meshStandardMaterial
          color="#4a5568"
          roughness={0.3}
          metalness={0.3}
        />
      </mesh>

      {/* Rain particles */}
      <InstancedMesh
        count={5000}
        positions={Array.from({ length: 5000 }, () => [
          (Math.random() - 0.5) * 200,
          Math.random() * 200,
          (Math.random() - 0.5) * 200
        ])}
        instanceMatrix={Array.from({ length: 5000 }, () => {
          const matrix = new Float32Array(16)
          // Randomize scale
          matrix[0] = 0.05 + Math.random() * 0.1
          matrix[1] = 0.05 + Math.random() * 0.1
          matrix[2] = 0.05 + Math.random() * 0.1
          // Randomize position
          matrix[12] = (Math.random() - 0.5) * 100
          matrix[13] = Math.random() * 200
          matrix[14] = (Math.random() - 0.5) * 100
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
          color="rgba(0, 100, 200, 0.5)"
        />
      </InstancedMesh>
    </Canvas>
  )
}