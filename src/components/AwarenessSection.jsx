import { useState, useEffect } from 'react'

export default function AwarenessSection() {
  const [shownSections, setShownSections] = useState(new Set())

  // Animate in sections as they scroll into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry, index) => {
          if (entry.isIntersecting) {
            setShownSections(prev => {
              const next = new Set(prev)
              next.add(index + 1)
              return next
            })
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.2 }
    )

    const sections = document.querySelectorAll('.awareness-card')
    sections.forEach((section, index) => {
      observer.observe(section)
    })

    return () => {
      sections.forEach(section => observer.unobserve(section))
    }
  }, [])

  const awarenessData = [
    {
      title: 'ROOFTOP COLLECTION',
      icon: '🏠',
      explanation:
        'Rooftop harvesting provides a practical way to collect rainwater. Rain falling on the roof is conveyed through gutters and downpipes to storage or recharge structures.'
    },
    {
      title: 'FIRST-FLUSH DIVERSION',
      icon: '💧',
      explanation:
        'The first-flush arrangement helps divert the initial runoff that may contain accumulated dust and debris from the roof, ensuring cleaner water flow.'
    },
    {
      title: 'FILTRATION',
      icon: '🔍',
      explanation:
        'Suitable filtration helps reduce suspended impurities before storage. The appropriate design depends on intended use and local requirements.'
    },
    {
      title: 'STORAGE',
      icon: '🏺',
      explanation:
        'Collected water is stored in tanks for later use. Storage tanks should be covered to prevent algae growth and contamination from animals or debris.'
    },
    {
      title: 'MAINTENANCE',
      icon: '🔧',
      explanation:
        'Regular maintenance includes cleaning gutters, checking filters, inspecting storage tanks, and ensuring conveyance systems are functioning properly.'
    },
    {
      title: 'WATER CONSERVATION',
      icon: '💚',
      explanation:
        'Rooftop rainwater harvesting reduces demand on municipal water supplies and groundwater. Every drop conserved contributes to sustainable water management.'
    },
  ]

  return (
    <section className="section awareness-section" id="awareness" aria-label="Awareness section">
      <div className="awareness-grid">
        {awarenessData.map((item, index) => (
          <div
            key={index}
            className={`awareness-card ${shownSections.has(index + 1) ? 'visible' : ''}`}
            style={{ transition: 'opacity 0.5s ease, transform 0.5s ease' }}
          >
            <h3>{item.icon} {item.title}</h3>
            <p>{item.explanation}</p>
          </div>
        ))}
      </div>
    </section>
  )
}