import { useState, useEffect } from 'react'

export default function Navbar({ activeSection, onCalculateClick, isMobile }) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleCalculateClick = () => {
    onCalculateClick()
    setIsOpen(false)
  }

  const scrollToSection = (id) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className="navbar" aria-label="Main navigation">
      <div className="navbar-container">
        <div className="logo">
          <a href="#hero" className="logo-link" onClick={() => setIsOpen(false)}>
            <span className="logo-icon">R</span>
            <span className="logo-text">RHAT</span>
          </a>
        </div>

        <div className="nav-links" aria-label="Navigation links">
          <ul>
            <li>
              <a
                href="#hero"
                className={activeSection === 'hero' ? 'active' : ''}
                onClick={() => scrollToSection('hero')}
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#rain"
                className={activeSection === 'rain' ? 'active' : ''}
                onClick={() => scrollToSection('rain')}
              >
                Experience
              </a>
            </li>
            <li>
              <a
                href="#calculator"
                className={activeSection === 'calculator' ? 'active' : ''}
                onClick={() => scrollToSection('calculator')}
              >
                Calculator
              </a>
            </li>
            <li>
              <a
                href="#awareness"
                className={activeSection === 'awareness' ? 'active' : ''}
                onClick={() => scrollToSection('awareness')}
              >
                Awareness
              </a>
            </li>
            <li>
              <a
                href="#survey"
                className={activeSection === 'survey' ? 'active' : ''}
                onClick={() => scrollToSection('survey')}
              >
                Survey
              </a>
            </li>
            <li>
              <a
                href="#about"
                className={activeSection === 'about' ? 'active' : ''}
                onClick={() => scrollToSection('about')}
              >
                About
              </a>
            </li>
          </ul>
        </div>

        <div className="nav-actions">
          <button className="btn-nav" onClick={handleCalculateClick} aria-label="Calculate harvest">
            Calculate Harvest
          </button>
          <button
            className="mobile-toggle"
            onClick={toggleMenu}
            aria-expanded={isOpen}
            aria-label="Toggle navigation menu"
          >
            ☰
          </button>
        </div>
      </div>
    </nav>
  )
}