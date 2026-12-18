import React, { useRef, useState, useEffect } from 'react'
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

export default function StorageTankScene({ litres, kilolitres, storageCapacity }) {
  const canvasRef = useRef()
  const { x, y } = useMousePosition()
  const [cameraPosition, setCameraPosition] = useState({ x: 0, y: 0, z: -15 })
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
      <button onClick={() => { window.location.hash = '#calculator'; }}>
        Go to Calculator
      </button>
    </div>
  )

  const fillPercentage = storageCapacity > 0 ? Math.min((litres / storageCapacity) * 100, 100) : 0

  return (
    <>
      {/* Error boundary for Canvas errors */}
      <CanvasErrorBoundary fallback={fallback}>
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
            />
          </mesh>
        </Canvas>
      </CanvasErrorBoundary>
    </>
  )
}