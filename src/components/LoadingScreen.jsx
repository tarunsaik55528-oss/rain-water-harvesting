import { useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useGLTF } from '@react-three/drei'

export function LoadingScreen() {
  const [loaded, setLoaded] = useState(false)
  const loader = useGLTF('/droplet.glb')

  useEffect(() => {
    // Simulate loading based on actual readiness
    const timeout = setTimeout(() => {
      setLoaded(true)
    }, 1500)
    return () => clearTimeout(timeout)
  }, [])

  if (!loaded) {
    return (
      <div className="loading-screen">
        <div className="loading-content">
          <div className="water-droplet">
            <svg viewBox="0 0 100 100" width="80" height="80">
              <path
                d="M50 10
                  C50 0, 0 30, 0 50
                  C0 70, 50 90, 50 90
                  C50 90, 100 70, 100 50
                  C100 70, 100 30, 100 50
                  C100 30, 50 10, 50 10Z"
                fill="#4FC3F7" />
              <circle cx="50" cy="55" r="3" fill="#FFFFFF" />
            </svg>
          </div>
          <h1>RAINWATER</h1>
          <h1>HARVESTING</h1>
          <h2>FEASIBILITY & AWARENESS TOOL</h2>
        </div>
      </div>
    )
  }

  return null
}