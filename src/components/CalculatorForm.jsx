import { useState, useEffect } from 'react'
import { roofTypes, getAllCoefficients } from '../data/roofTypes'
import { validateInputs } from '../utils/calculator'

export default function CalculatorForm({ onCalculate, onClose, isMobile }) {
  const [formData, setFormData] = useState({
    roofArea: '',
    rainfall: '',
    runoffCoefficient: '0.8',
    storageCapacity: '',
    roofType: 'concrete',
    rainfallPeriod: 'annual'
  })
  const [errors, setErrors] = useState({})
  const [showCoefficients, setShowCoefficients] = useState(false)

  // Update runoff coefficient when roof type changes
  useEffect(() => {
    const coeffs = getAllCoefficients()
    const selected = coeffs.find(c => c.id === formData.roofType)
    if (selected) {
      setFormData(prev => ({
        ...prev,
        runoffCoefficient: selected.coefficient.toString()
      }))
    }
  }, [formData.roofType])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }))
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const validation = validateInputs(
      formData.roofArea,
      formData.rainfall,
      formData.runoffCoefficient,
      formData.storageCapacity
    )

    if (Object.keys(validation).length > 0) {
      setErrors(validation)
      return
    }

    onCalculate({
      roofArea: Number(formData.roofArea),
      rainfall: Number(formData.rainfall),
      runoffCoefficient: Number(formData.runoffCoefficient),
      storageCapacity: formData.storageCapacity ? Number(formData.storageCapacity) : null
    })
  }

  return (
    <div className="calculator-form" role="dialog" aria-label="Rainwater Harvesting Calculator">
      <h3>Rainwater Harvesting Calculator</h3>

      <form onSubmit={handleSubmit} noValidate>
        {/* Roof Area */}
        <div className="form-group">
          <label htmlFor="roofArea">Roof Area <span aria-hidden="true">*</span></label>
          <input
            type="number"
            id="roofArea"
            name="roofArea"
            value={formData.roofArea}
            onChange={handleInputChange}
            placeholder="Enter roof area in m²"
            min="0"
            step="0.1"
            aria-describedby="roofArea-error"
            aria-invalid={!!errors.roofArea}
          />
          <small>Horizontal catchment area of your roof</small>
          <div
            id="roofArea-error"
            className={`error-message ${errors.roofArea ? 'visible' : ''}`}
            role="alert"
          >
            {errors.roofArea}
          </div>
        </div>

        {/* Rainfall */}
        <div className="form-group">
          <label htmlFor="rainfall">Rainfall <span aria-hidden="true">*</span></label>
          <input
            type="number"
            id="rainfall"
            name="rainfall"
            value={formData.rainfall}
            onChange={handleInputChange}
            placeholder="Enter rainfall in mm"
            min="0"
            step="0.1"
            aria-describedby="rainfall-error"
            aria-invalid={!!errors.rainfall}
          />
          <small>Total rainfall for the selected period</small>
          <div
            id="rainfall-error"
            className={`error-message ${errors.rainfall ? 'visible' : ''}`}
            role="alert"
          >
            {errors.rainfall}
          </div>
        </div>

        {/* Rainfall Period */}
        <div className="form-group">
          <label htmlFor="rainfallPeriod">Rainfall Period</label>
          <select
            id="rainfallPeriod"
            name="rainfallPeriod"
            value={formData.rainfallPeriod}
            onChange={handleInputChange}
            aria-describedby="rainfallPeriod-help"
          >
            <option value="monthly">Monthly</option>
            <option value="annual" selected>Annual</option>
            <option value="custom">Custom Period</option>
          </select>
          <small id="rainfallPeriod-help">
            If annual rainfall is entered, do NOT multiply by 12
          </small>
        </div>

        {/* Roof Type */}
        <div className="form-group">
          <label htmlFor="roofType">Roof Surface Type</label>
          <select
            id="roofType"
            name="roofType"
            value={formData.roofType}
            onChange={handleInputChange}
            aria-describedby="roofType-help"
          >
            <option value="concrete">Concrete</option>
            <option value="metal">Metal</option>
            <option value="tile">Tile</option>
            <option value="other">Other</option>
          </select>
          <small id="roofType-help">
            Approximate coefficient for preliminary estimation
          </small>
        </div>

        {/* Runoff Coefficient */}
        <div className="form-group">
          <label htmlFor="runoffCoefficient">
            Runoff Coefficient
            <button
              type="button"
              onClick={() => setShowCoefficients(!showCoefficients)}
              className="info-toggle"
              aria-expanded={showCoefficients}
            >
              ℹ️
            </button>
          </label>
          <input
            type="number"
            id="runoffCoefficient"
            name="runoffCoefficient"
            value={formData.runoffCoefficient}
            onChange={handleInputChange}
            min="0"
            max="1"
            step="0.01"
            aria-describedby="runoffCoefficient-help"
            aria-invalid={!!errors.runoffCoefficient}
          />
          <small id="runoffCoefficient-help">
            Value between 0 and 1. Higher = more runoff.
          </small>
          {showCoefficients && (
            <div className="coefficient-table" role="list">
              <small style={{display: 'block', marginTop: '0.5rem', fontWeight: '500'}}>
                Approximate Runoff Coefficients:
              </small>
              {getAllCoefficients().map(c => (
                <div key={c.id} className="coefficient-row" role="listitem">
                  <span>{c.label}</span>
                  <span>{c.coefficient}</span>
                </div>
              ))}
            </div>
          )}
          <div
            id="runoffCoefficient-error"
            className={`error-message ${errors.runoffCoefficient ? 'visible' : ''}`}
            role="alert"
          >
            {errors.runoffCoefficient}
          </div>
        </div>

        {/* Storage Capacity (Optional) */}
        <div className="form-group">
          <label htmlFor="storageCapacity">Storage Capacity (Optional)</label>
          <input
            type="number"
            id="storageCapacity"
            name="storageCapacity"
            value={formData.storageCapacity}
            onChange={handleInputChange}
            placeholder="Enter storage capacity in litres"
            min="0"
            step="100"
            aria-describedby="storageCapacity-error storageCapacity-help"
            aria-invalid={!!errors.storageCapacity}
          />
          <small id="storageCapacity-help">
            If provided, shows estimated storage coverage percentage
          </small>
          <div
            id="storageCapacity-error"
            className={`error-message ${errors.storageCapacity ? 'visible' : ''}`}
            role="alert"
          >
            {errors.storageCapacity}
          </div>
        </div>

        <button
          type="submit"
          className="btn-calculate"
          aria-label="Calculate Potential"
        >
          Calculate Harvest
        </button>
      </form>

      {onClose && (
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close calculator"
        >
          Close
        </button>
      )}
    </div>
  )
}