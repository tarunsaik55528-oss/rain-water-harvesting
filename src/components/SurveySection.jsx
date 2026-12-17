import { useState } from 'react'

export default function SurveySection() {
  const [surveyQuestions, setSurveyQuestions] = useState([
    {
      id: 1,
      question: 'Are you familiar with the concept of rooftop rainwater harvesting?',
      type: 'checkbox',
      options: []
    },
    {
      id: 2,
      question: 'Does your home or building currently have a rainwater harvesting arrangement?',
      type: 'checkbox',
      options: []
    },
    {
      id: 3,
      question: 'Have you experienced water shortages during any part of the year?',
      type: 'checkbox',
      options: []
    },
    {
      id: 4,
      question: 'Do you know how rooftop area and rainfall can be used to estimate collected water?',
      type: 'checkbox',
      options: []
    },
    {
      id: 5,
      question: 'Would you use a digital tool to estimate the rainwater collection potential of your roof?',
      type: 'checkbox',
      options: []
    },
    {
      id: 6,
      question: 'Which information would be most useful: estimated water quantity, storage guidance or awareness tips?',
      type: 'radio',
      options: [
        'estimated water quantity',
        'storage guidance',
        'awareness tips'
      ]
    },
    {
      id: 7,
      question: 'Do you believe rooftop rainwater harvesting can contribute to water conservation?',
      type: 'checkbox',
      options: []
    }
  ])

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="section survey-section" id="survey" aria-label="Survey section">
      <div className="survey-form" role="form" aria-labelledby="survey-heading">
        <h3 id="survey-heading" className="survey-question">Proposed Primary Survey</h3>
        <p className="survey-description">
          The field survey has not yet been conducted. Numerical findings will be added after actual responses are collected.
        </p>

        <div className="survey-questions">
          {surveyQuestions.map((question, index) => (
            <div key={question.id} className="survey-question" role="group" aria-labelledby={`survey-question-${question.id}`}>
              <label htmlFor={`survey-question-${question.id}`} className="survey-label">
                {question.question}
              </label>

              {question.type === 'checkbox' && (
                <div className="survey-options">
                  {question.options.map((option, idx) => (
                    <div key={idx} className="survey-option">
                      <input
                        type="checkbox"
                        id={`survey-question-${question.id}-${idx}`}
                        name={`question-${question.id}`}
                        value={option}
                      />
                      <span>{option}</span>
                    </div>
                  ))}
                </div>
              )}

              {question.type === 'radio' && (
                <div className="survey-options">
                  {question.options.map((option, idx) => (
                    <div key={idx} className="survey-option">
                      <input
                        type="radio"
                        id={`survey-question-${question.id}-${idx}`}
                        name={`question-${question.id}`}
                        value={option}
                      />
                      <span>{option}</span>
                    </div>
                  ))}
                </div>
              )}

              {question.type === 'checkbox' && <br />}
            </div>
          ))}
        </div>

        {submitted && (
          <div className="survey-confirmation">
            <h4>Survey Submitted</h4>
            <p>Awaiting field responses. The survey is currently in a pending state.</p>
          </div>
        )}
      </div>
    </section>
  )
}