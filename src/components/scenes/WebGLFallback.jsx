import React from 'react'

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

const Fallback = ({ message, onClick }) => (
  <div className="webgl-fallback">
    <h3>WebGL Not Available</h3>
    <p>{message}</p>
    <button onClick={onClick}>
      Go to Calculator
    </button>
  </div>
)

export function withWebGLFallback(Component) {
  return function WrappedComponent(props) {
    return (
      <CanvasErrorBoundary
        fallback={
          <Fallback
            message="Interactive 3D mode is unavailable on this device. The full calculator and project information remain available."
            onClick={() => { window.location.hash = '#calculator'; }}
          />
        }
      >
        <Component {...props} />
      </CanvasErrorBoundary>
    )
  }
}

export { CanvasErrorBoundary }