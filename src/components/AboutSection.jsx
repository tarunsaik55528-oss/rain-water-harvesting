import { useEffect, useRef } from 'react'

export default function AboutSection() {
  useEffect(() => {
    // Animate in about section content
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1'
            entry.target.style.transform = 'translateY(0)'
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    const aboutCards = document.querySelectorAll('.about-card')
    aboutCards.forEach((card) => {
      card.style.opacity = '0'
      card.style.transform = 'translateY(20px)'
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease'
      observer.observe(card)
    })

    return () => {
      aboutCards.forEach(card => observer.unobserve(card))
    }
  }, [])

  const teamMembers = [
    {
      name: 'Aprameya D.',
      id: '3PG25CS011',
      role: 'Team Member'
    },
    {
      name: 'Tarun Sai K.',
      id: '3PG25CS095',
      role: 'Team Member'
    },
    {
      name: 'Bhavik Kumar Khandelwal',
      id: '3PG25CS020',
      role: 'Team Member'
    },
    {
      name: 'B. Prashanth Kumar',
      id: '3PG25CS019',
      role: 'Team Member'
    },
    {
      name: 'Dr. Malatesh Kamatar',
      role: 'Guide'
    }
  ]

  return (
    <section className="section about-section" id="about" aria-label="About section">
      <div className="about-container">
        <h2>PROJECT</h2>
        <h1>Rainwater Harvesting Feasibility &amp; Awareness Tool</h1>

        <div className="about-grid">
          <div className="about-card about-card-left">
            <h3>SUBMITTED BY</h3>
            {teamMembers.map((member, index) => (
              <div key={index} className="member-info">
                <p>{member.name}</p>
                <p>{member.id}</p>
              </div>
            ))}
          </div>

          <div className="about-card about-card-right">
            <h3>GUIDE</h3>
            <p>{teamMembers.find(m => m.role === 'Guide').name}</p>
          </div>

          <div className="about-card">
            <h3>DEPARTMENT</h3>
            <p>Department of Computer Science and Engineering</p>
          </div>

          <div className="about-card">
            <h3>COLLEGE</h3>
            <p>Proudhadevaraya Institute of Technology</p>
          </div>

          <div className="about-card">
            <h3>LOCATION</h3>
            <p>T.B. Dam, Hosapete – 583201</p>
          </div>

          <div className="about-card">
            <h3>AFFILIATION</h3>
            <p>Affiliated to Visvesvaraya Technological University, Belagavi, Karnataka</p>
          </div>

          <div className="about-card">
            <h3>ACADEMIC YEAR</h3>
            <p>2026–2027</p>
          </div>
        </div>
      </div>
    </section>
  )
}