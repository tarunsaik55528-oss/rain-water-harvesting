import { useState, useEffect, useCallback } from 'react'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Hero3D from './components/scenes/Hero3D'
import System3D from './components/scenes/System3D'
import StorageTank3D from './components/scenes/StorageTank3D'
import { Canvas } from '@react-three/fiber'
import Navbar from './components/Navbar'
import CalculatorForm from './components/CalculatorForm'
import ResultDisplay from './components/ResultDisplay'
import AwarenessSection from './components/AwarenessSection'
import SurveySection from './components/SurveySection'
import AboutSection from './components/AboutSection'
import { calculateHarvest, calculateKilolitres, calculateStorageCoverage } from './utils/calculator'
import './index.css'

// Section definitions matching the 9 cinematic stages
const SECTIONS = [
  { id: 'hero', label: 'Home', order: 1 },
  { id: 'rain', label: 'Rain', order: 2 },
  { id: 'rooftop', label: 'Rooftop', order: 3 },
  { id: 'collection', label: 'Collection', order: 4 },
  { id: 'first-flush', label: 'First Flush', order: 5 },
  { id: 'filtration', label: 'Filtration', order: 6 },
  { id: 'storage', label: 'Storage', order: 7 },
  { id: 'calculator', label: 'Calculator', order: 8 },
  { id: 'result', label: 'Result', order: 9 },
  { id: 'awareness', label: 'Awareness', order: 10 },
  { id: 'survey', label: 'Survey', order: 11 },
  { id: 'about', label: 'About', order: 12 },
]

export default function App() {
  const [showCalculator, setShowCalculator] = useState(false)
  const [showResult, setShowResult] = useState(false)
  const [calculation, setCalculation] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768)
  const [activeSection, setActiveSection] = useState('hero')
  const [calculationValues, setCalculationValues] = useState(null)

  useEffect(() => {
    const updateMobile = () => setIsMobile(window.innerWidth <= 768)
    window.addEventListener('resize', updateMobile)
    return () => window.removeEventListener('resize', updateMobile)
  }, [])

  // Scroll-based active section tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.15, rootMargin: '-10% 0% -50% 0%' }
    )

    const sections = document.querySelectorAll('section[id]')
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleCalculate = useCallback((values) => {
    const { roofArea, rainfall, runoffCoefficient, storageCapacity } = values

    const { litres, kilolitres, error } = calculateHarvest(
      Number(rainfall),
      Number(roofArea),
      Number(runoffCoefficient)
    )

    if (error) {
      // Don't blank the page - errors are shown in the calculator UI
      setCalculationValues(values)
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
    setShowCalculator(false)

    // Scroll to result section
    setActiveSection('result')
  }, [])

  const handleCloseResult = () => {
    setShowResult(false)
    setActiveSection('calculator')
  }

  const handleOpenCalculator = () => {
    setShowCalculator(true)
    setActiveSection('calculator')
  }

  const handleCloseCalculator = () => {
    setShowCalculator(false)
  }

  return (
    <StrictMode>
      <div className="app">
        <Navbar
          activeSection={activeSection}
          onCalculateClick={handleOpenCalculator}
          isMobile={isMobile}
        />

        {/* ===================== HERO SECTION ===================== */}
        <section className="section hero" id="hero" aria-label="Hero section">
          <Hero3D onCalculateClick={handleOpenCalculator} />
          <div className="hero-content">
            <span className="hero-eyebrow">Future Water Intelligence</span>
            <h1 className="hero-title">
              Turn Rain Into <span className="highlight">Stored Water.</span>
            </h1>
            <p className="hero-subtitle">
              Explore how rooftop rainwater harvesting can capture, filter and store rainwater —
              and estimate your potential harvest.
            </p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={handleOpenCalculator}>
                Calculate Harvest
              </button>
              <button className="btn-secondary" onClick={() => setActiveSection('rain')}>
                Explore the System
              </button>
            </div>
          </div>
          <span className="scroll-hint">Scroll to explore <span>▼</span></span>
        </section>

        {/* ===================== STAGE 1: RAIN ===================== */}
        <section className="section system-section" id="rain" aria-label="Rain section">
          <div className="section-content">
            <div className="system-content">
              <div className="system-text">
                <span className="system-eyebrow">Stage 1</span>
                <h3>Rain Falls</h3>
                <p>
                  Precipitation begins over the catchment surface. Every millimetre of rain
                  that lands on your roof represents potential harvested water.
                </p>
              </div>
              <div className="system-visual">
                <span className="system-number">01</span>
                <System3D sceneType="rain" litres={calculation?.litres || 0} kilolitres={calculation?.kilolitres || 0} storageCapacity={calculation?.storageCapacity || 10000} />
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 2: ROOFTOP ===================== */}
        <section className="section system-section" id="rooftop" aria-label="Rooftop section">
          <div className="section-content">
            <div className="system-content reverse">
              <div className="system-text">
                <span className="system-eyebrow">Stage 2</span>
                <h3>Rooftop Catchment</h3>
                <p>
                  Rain falls on the horizontal catchment area. The roof material determines
                  how much runoff is collected versus absorbed or lost.
                </p>
              </div>
              <div className="system-visual">
                <span className="system-number">02</span>
                <System3D sceneType="roof" litres={calculation?.litres || 0} kilolitres={calculation?.kilolitres || 0} storageCapacity={calculation?.storageCapacity || 10000} />
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 3: COLLECTION ===================== */}
        <section className="section system-section" id="collection" aria-label="Collection section">
          <div className="section-content">
            <div className="system-content">
              <div className="system-text">
                <span className="system-eyebrow">Stage 3</span>
                <h3>Water Collection</h3>
                <p>
                  Collected rainwater flows through gutters and downpipes toward the storage
                  system, guided by gravity and careful design.
                </p>
              </div>
              <div className="system-visual">
                <span className="system-number">03</span>
                <System3D sceneType="collection" litres={calculation?.litres || 0} kilolitres={calculation?.kilolitres || 0} storageCapacity={calculation?.storageCapacity || 10000} />
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 4: FIRST FLUSH ===================== */}
        <section className="section system-section" id="first-flush" aria-label="First flush section">
          <div className="section-content">
            <div className="system-content reverse">
              <div className="system-text">
                <span className="system-eyebrow">Stage 4</span>
                <h3>First-Flush Diversion</h3>
                <p>
                  The initial runoff carries dust and debris from the roof. A first-flush
                  arrangement diverts this dirty water before it reaches storage.
                </p>
              </div>
              <div className="system-visual">
                <span className="system-number">04</span>
                <System3D sceneType="first-flush" litres={calculation?.litres || 0} kilolitres={calculation?.kilolitres || 0} storageCapacity={calculation?.storageCapacity || 10000} />
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 5: FILTRATION ===================== */}
        <section className="section system-section" id="filtration" aria-label="Filtration section">
          <div className="section-content">
            <div className="system-content">
              <div className="system-text">
                <span className="system-eyebrow">Stage 5</span>
                <h3>Filtration</h3>
                <p>
                  Suitable filtration reduces suspended impurities before water enters the
                  storage tank, ensuring cleaner stored water.
                </p>
              </div>
              <div className="system-visual">
                <span className="system-number">05</span>
                <System3D sceneType="filtration" litres={calculation?.litres || 0} kilolitres={calculation?.kilolitres || 0} storageCapacity={calculation?.storageCapacity || 10000} />
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 6: STORAGE ===================== */}
        <section className="section system-section" id="storage" aria-label="Storage section">
          <div className="section-content">
            <div className="system-content reverse">
              <div className="system-text">
                <span className="system-eyebrow">Stage 6</span>
                <h3>Storage Tank</h3>
                <p>
                  Filtered water is stored in tanks for later use. The tank fill level below
                  responds to your calculator result.
                </p>
              </div>
              <div className="system-visual">
                <span className="system-number">06</span>
                <Canvas camera={{ position: [0, 10, 30], fov: 45 }} gl={{ antialias: true, alpha: true }} shadows>
                  <StorageTank3D
                    litres={calculation?.litres || 0}
                    kilolitres={calculation?.kilolitres || 0}
                    storageCapacity={calculation?.storageCapacity || 10000}
                  />
                </Canvas>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 7: CALCULATOR ===================== */}
        <section className="section calculator-section" id="calculator" aria-label="Calculator section">
          <div className="section-content">
            <div className="section-header">
              <span className="section-eyebrow">Estimate Your Potential</span>
              <h2>Calculate Harvest</h2>
              <p>
                Enter your roof details to estimate how much rainwater you could harvest.
                Results are preliminary estimates for educational purposes.
              </p>
            </div>
            <div className="calculator-grid">
              <div className="calculator-form">
                <CalculatorForm
                  onCalculate={handleCalculate}
                  onClose={handleCloseCalculator}
                  isMobile={isMobile}
                  initialValues={calculationValues}
                />
                {showResult && (
                  <ResultDisplay
                    calculation={calculation}
                    onClose={handleCloseResult}
                    isMobile={isMobile}
                  />
                )}
              </div>
              <div className="calculator-visual">
                <Canvas camera={{ position: [0, 10, 30], fov: 45 }} gl={{ antialias: true, alpha: true }} shadows>
                  <StorageTank3D
                    litres={calculation?.litres || 0}
                    kilolitres={calculation?.kilolitres || 0}
                    storageCapacity={calculation?.storageCapacity || 10000}
                  />
                </Canvas>
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 8: WATER SAVED ===================== */}
        <section className="section" id="water-saved" aria-label="Water saved section">
          <div className="section-content">
            <div className="section-header">
              <span className="section-eyebrow">Water Saved</span>
              <h2>Celebrating Your Impact</h2>
              <p>
                Based on your inputs, here's the potential harvest from your rooftop.
                Every drop counts toward a more water-resilient future.
              </p>
            </div>
            <div className="system-content">
              <div className="system-text">
                <h3>Harvest Estimate</h3>
                <p>
                  Based on your roof dimensions and local rainfall patterns, the estimated
                  rainwater harvest can provide stored water for non-potable uses.
                </p>
                <div className="result-formula">
                  Formula: <strong>rainfall (mm) × roof area (m²) × runoff coefficient</strong>
                </div>
              </div>
              <div className="system-visual">
                <System3D
                  sceneType="water-saved"
                  litres={calculation?.litres || 0}
                  kilolitres={calculation?.kilolitres || 0}
                  storageCapacity={calculation?.storageCapacity || 10000}
                />
              </div>
            </div>
          </div>
        </section>

        {/* ===================== STAGE 9: AWARENESS ===================== */}
        <section className="section" id="awareness" aria-label="Awareness section">
          <AwarenessSection />
        </section>

        <section className="section survey-section" id="survey" aria-label="Survey section">
          <SurveySection />
        </section>

        <section className="section about-section" id="about" aria-label="About section">
          <AboutSection />
        </section>

        <footer className="footer">
          <div className="footer-container">
            <div className="footer-brand">
              <h3>RHAT</h3>
              <p>
                Rainwater Harvesting Feasibility &amp; Awareness Tool — an educational
                preliminary feasibility tool for rooftop rainwater harvesting.
              </p>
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
              <h4>System Stages</h4>
              <ul>
                <li><a href="#rain">Rain</a></li>
                <li><a href="#rooftop">Rooftop</a></li>
                <li><a href="#collection">Collection</a></li>
                <li><a href="#first-flush">First Flush</a></li>
                <li><a href="#filtration">Filtration</a></li>
                <li><a href="#storage">Storage</a></li>
              </ul>
            </div>
            <div className="footer-links">
              <h4>Legal</h4>
              <ul>
                <li><a href="#">Privacy Policy</a></li>
                <li><a href="#">Terms of Use</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>RHAT • Rainwater Harvesting Feasibility &amp; Awareness Tool • Every drop has a purpose.</p>
            <p>Department of Computer Science and Engineering • Proudhadevaraya Institute of Technology • 2026–2027</p>
          </div>
        </footer>
      </div>
    </StrictMode>
  )
}