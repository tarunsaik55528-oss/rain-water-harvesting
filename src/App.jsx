import { useState, useEffect, useCallback } from 'react'
import { LoadingScreen } from './components/LoadingScreen'
import { useMousePosition } from './hooks/useMousePosition'
import { useKeyboardControls } from './hooks/useKeyboardControls'
import { useTouchInteraction } from './hooks/useTouchInteraction'
import { calculateHarvest, calculateKilolitres, calculateStorageCoverage } from './utils/calculator'
import Navbar from './components/Navbar'
import CalculatorForm from './components/CalculatorForm'
import ResultDisplay from './components/ResultDisplay'
import AwarenessSection from './components/AwarenessSection'
import SurveySection from './components/SurveySection'
import AboutSection from './components/AboutSection'
import RooftopScene from './components/RooftopScene'
import StorageTankScene from './components/StorageTankScene'
import './index.css'

export default function App() {
  const [showCalculator, setShowCalculator] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [calculation, setCalculation] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [showLoading, setShowLoading] = useState(true)

  const { x, y } = useMousePosition()

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', updateMobile)
    return () => window.removeEventListener('resize', updateMobile)

    // Hide loading screen after animation completes
    const timer = setTimeout(() => setShowLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  useKeyboardControls((key) => {
    // Global keyboard shortcuts
    if (key === 'Escape') {
      setShowResult(false)
    }
  }, [])

  useTouchInteraction({
    onTap: () => {},
  }, [])

  const handleCalculate = useCallback((values) => {
    const { roofArea, rainfall, runoffCoefficient, storageCapacity } = values
    const { litres, kilolitres, error } = calculateHarvest(
      Number(rainfall),
      Number(roofArea),
      Number(runoffCoefficient)
    )

    if (error) {
      return
    }

    let coverage = null
    let coverageClass = ''
    if (storageCapacity && storageCapacity > 0) {
      const result = calculateStorageCoverage(litres, Number(storageCapacity))
      if (result.percentage !== null) {
        coverage = result.percentage
        coverageClass = coverage > 100 ? 'over' : 'covered'
      }
    }

    setCalculation({
      litres,
      kilolitres,
      roofArea,
      rainfall,
      runoffCoefficient,
      storageCapacity,
      coverage,
      coverageClass,
    })
    setShowResult(true)
  }, [])

  return (
    <div className="app" style={{ '--mouse-x': `${x}px`, '--mouse-y': `${y}px` }}>
      {showLoading && <LoadingScreen />}

      <Navbar
        onCalculateClick={() => setShowCalculator(true)}
        isMobile={isMobile}
        setIsMobile={setIsMobile} />

      {showCalculator && !showResult && (
        <div className="overlay-panel calculator-overlay">
          <CalculatorForm
            onCalculate={handleCalculate}
            onClose={() => setShowCalculator(false)}
            isMobile={isMobile} />
        </div>
      )}

      {showResult && (
        <div className="overlay-panel result-overlay">
          <ResultDisplay
            calculation={calculation}
            onClose={() => setShowResult(false)}
            isMobile={isMobile} />
        </div>
      )}

      <main className="main-content">
        <section className="section hero" id="hero" aria-label="Hero section">
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1>RAINWATER</h1>
            <h1>HARVESTING</h1>
            <h2>FEASIBILITY & AWARENESS TOOL</h2>
            <p className="subheading">
              Explore how much rainwater your rooftop could potentially harvest
            </p>
            <button className="calc-btn" onClick={() => setShowCalculator(true)}>
              CALCULATE YOUR POTENTIAL
            </button>
            <p className="scroll-indicator">Scroll to explore</p>
          </div>
        </section>

        <section className="section rooftop-section" id="rooftop" aria-label="Rooftop section">
          <div className="rooftop-grid">
            <RooftopScene
              onRooftopClick={() => {/* Show rooftop info */}} />
            <div className="rooftop-info">
              <h3>ROOFTOP CATCHMENT</h3>
              <p>
                Rain falling on the horizontal catchment area can be collected and conveyed
                for storage or suitable recharge. The calculator estimates potential harvest
                based on roof area, rainfall and runoff coefficient.
              </p>
            </div>
          </div>
        </section>

        <section className="section calculator-section" id="calculator" aria-label="Calculator section">
          <div className="section-header">
            <h2>Calculate Your Potential</h2>
            <p>Estimate rooftop rainwater harvesting potential</p>
          </div>
          <CalculatorForm onCalculate={handleCalculate} isMobile={isMobile} />
        </section>

        <section className="section" id="collection" aria-label="Collection section">
          <div className="awareness-grid">
            <div className="awareness-card">
              <h3>FIRST-FLUSH DIVERSION</h3>
              <p>
                The first-flush arrangement helps divert the initial runoff that may contain
                accumulated dust and debris from the roof, ensuring cleaner water flow.
              </p>
            </div>
            <div className="awareness-card">
              <h3>FILTRATION</h3>
              <p>
                Suitable filtration helps reduce suspended impurities before storage. The
                appropriate design depends on intended use and local requirements.
              </p>
            </div>
          </div>
        </section>

        <section className="section storage-section" id="storage" aria-label="Storage section">
          <StorageTankScene
            litres={calculation?.litres || 0}
            kilolitres={calculation?.kilolitres || 0}
            storageCapacity={calculation?.storageCapacity || 10000}
          />
        </section>

        <section className="section awareness-section" id="awareness" aria-label="Awareness section">
          <AwarenessSection />
        </section>

        <section className="section survey-section" id="survey" aria-label="Survey section">
          <SurveySection />
        </section>

        <section className="section about-section" id="about" aria-label="About section">
          <AboutSection />
        </section>
      </main>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h3>RHAT</h3>
            <p>Rainwater Harvesting Tool</p>
          </div>
          <div className="footer-links">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#calculator">Calculator</a></li>
              <li><a href="#awareness">Awareness</a></li>
              <li><a href="#survey">Survey</a></li>
              <li><a href="#about">About</a></li>
            </ul>
          </div>
          <div className="footer-links">
            <h4>Legal</h4>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Use</a></li>
            </ul>
          </div>
          <div className="footer-bottom">
            <p>RHAT • Rainwater Harvesting Feasibility & Awareness Tool • Every drop has a purpose.</p>
            <p>Department of Computer Science and Engineering • Proudhadevaraya Institute of Technology • 2026–2027</p>
          </div>
        </div>
      </footer>
    </div>
  )
}