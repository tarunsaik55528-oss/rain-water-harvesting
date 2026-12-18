import { useState, useRef, useEffect } from 'react'
import { useMousePosition } from '../hooks/useMousePosition'
import { useKeyboardControls } from '../hooks/useKeyboardControls'
import { useTouchInteraction } from '../hooks/useTouchInteraction'

export default function Navbar({ onCalculateClick, isMobile, setIsMobile }) {
  const [isOpen, setIsOpen] = useState(false)
  const mouseX = useMousePosition().x
  const mouseY = useMousePosition().y
  const [scrolled, setScrolled] = useState(false)

  // Handle keyboard navigation
  useKeyboardControls((key) => {
    if (key === 'Escape') {
      setIsOpen(false)
    }
  }, [])

  // Handle touch interactions
  useTouchInteraction({
    onTap: () => {},
  }, [])

  const handleCalculateClick = () => {
    onCalculateClick()
  }

  const handleScroll = () => {
    const shouldScroll = window.scrollY > 100
    setScrolled(shouldScroll)
    setIsOpen(shouldScroll && isMobile)
  }

  useEffect(() => {
    const handleScrollEvent = () => handleScroll()
    window.addEventListener('scroll', handleScrollEvent)
    return () => window.removeEventListener('scroll', handleScrollEvent)
  }, [isMobile])

  const toggleMenu = () => {
    setIsOpen(!isOpen)
    if (isMobile) {
      setIsMobile(true)
    }
  }

  return (
    <nav className={`navbar ${isOpen ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className="logo">
          <a href="#hero">
            <span className="logo-icon">RHAT</span>
            <span className="logo-text">Rainwater Harvesting Tool</span>
          </a>
        </div>

        <div className="mobile-toggle" onClick={toggleMenu}>
          <span>☰</span>
        </div>

        <ul className={`nav-links ${isOpen ? 'open' : ''}`}>
          <li><a href="#hero" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#calculator" onClick={() => setIsOpen(false)}>Calculator</a></li>
          <li><a href="#awareness" onClick={() => setIsOpen(false)}>Awareness</a></li>
          <li><a href="#survey" onClick={() => setIsOpen(false)}>Survey</a></li>
          <li><a href="#about" onClick={() => setIsOpen(false)}>About</a></li>
          <li>
            <button
              className="calc-btn"
              onClick={handleCalculateClick}
              aria-label="Calculate Potential"
            >
              Calculate
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}