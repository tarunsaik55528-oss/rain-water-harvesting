import { useRef, useState, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMousePosition } from '../hooks/useMousePosition'

// Error boundary for Canvas
class CanvasErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || null
    }
    return null
  }
}

export default function RooftopScene() {
  const canvasRef = useRef()
  const { x, y } = useMousePosition()
  const [cameraPosition, setCameraPosition] = useState({ x: 0, y: 0, z: 0 })
  const [webglError, setWebglError] = useState(null)

  useEffect(() => {
    // Test WebGL availability
    try {
      const canvas = document.createElement('canvas')
      const context = canvas.getContext('webgl2') || canvas.getContext('webgl')
      if (!context) {
        setWebglError('WebGL2 not supported')
      }
    } catch (e) {
      setWebglError(e.message)
    }
  }, [])

  // Fallback content when WebGL fails
  const fallback = () => (
    <div className="webgl-fallback">
      <h3>WebGL Not Available</h3>
      <p>Interactive 3D mode is unavailable on this device.</p>
      <p>The full calculator and project information remain available.</p>
      <button onClick={() => window.location.hash = '#calculator'}">
        Go to Calculator
      </button>
    </div>
  )

  return (
    <>
      {/* Error boundary for Canvas errors */}
      <CanvasErrorBoundary fallback={fallback}>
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
          <mesh position={[0, 0, 0]} castShadow>
            <planeGeometry args={[200, 200]} />
            <meshStandardMaterial
              color="#1a2235"
              roughness={0.5}
              metalness={0.1}
            />
          </mesh>

          {/* Water surface */}
          <mesh position={[0, 0, 0]} castShadow>
            <planeGeometry args={[200, 200]} />
            <meshStandardMaterial
              color="rgba(0, 100, 200, 0.3)"
              roughness={0.8}
              metalness={0.2}
            />
          </mesh>

          {/* Gutter */}
          <mesh position={[-100, 0, 0]} castShadow>
            <boxGeometry args={[-200, 20, 20]} />
            <meshStandardMaterial color="#4a5568" roughness={0.3} />
          </mesh>

          {/* Downpipe */}
          <mesh position={[100, 0, 0]} castShadow>
            <boxGeometry args={[-20, 100, 20]} />
            <meshStandardMaterial color="#4a5568" roughness={0.3} />
          </mesh>

          {/* Rain particles */}
          <InstancedMesh count={5000}>
            <bufferAttribute
              array=new Float32Array([
                ...Array(5000).flatMap((_, i) => [
                  (Math.random() - 0.5) * 200,
                  Math.random() * 200,
                  (Math.random() - 0.5) * 200
                ])
              ])
              itemSize = 3
            >
              <bufferAttribute
                array=new Float32Array([
                  ...Array(5000).flatMap((_, i) => [0.05 + Math.random() * 0.1])
                ])
              itemSize = 1
            >
              <bufferAttribute
                array=new Float32Array([
                  ...Array(5000).flatMap((_, i) => [0.05 + Math.random() * 0.1])
                ])
              itemSize = 1
            >
              <bufferAttribute
                array=new Float32Array([
                  ...Array(5000).flatMap((_, i) => [0.05 + Math.random() * 0.1])
                ])
              itemSize = 1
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
                colors={new Float32Array([
                  ...Array(5000).flatMap((_) => [0, 100, 200])
                ])}
              />
            </InstancedMesh>
          </InstancedMesh>
        </Canvas>
      </CanvasErrorBoundary>
    </>
  )
}