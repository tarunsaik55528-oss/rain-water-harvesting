import { useState, useEffect } from 'react'

export default function ResultDisplay({ calculation, onClose, isMobile }) {
  if (!calculation) return null

  const {
    litres,
    kilolitres,
    roofArea,
    rainfall,
    runoffCoefficient,
    storageCapacity,
    coverage,
    coverageClass,
  } = calculation

  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    let start = 0
    const target = litres
    const duration = 1200
    const startTime = performance.now()

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3)
      setAnimatedValue(start + (target - start) * ease)
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [litres])

  const formatNum = (num) => {
    if (isNaN(num) || !isFinite(num)) return '0'
    const rounded = Math.round(num * 100) / 100
    return rounded.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })
  }

  return (
    <div className="result-display" role="dialog" aria-label="Calculation Results">
      {onClose && (
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close results"
        >
          ✕
        </button>
      )}

      <span className="result-label">Estimated Harvest</span>
      <div className="result-value">{formatNum(animatedValue)} L</div>
      <div className="result-kilolitres">{formatNum(kilolitres)} kL</div>

      <div className="result-formula">
        {formatNum(rainfall)} mm × {formatNum(roofArea)} m² × {formatNum(runoffCoefficient)}
        <br />
        =
        <br />
        {formatNum(litres)} L
        <br />
        {formatNum(kilolitres)} kL
      </div>

      {storageCapacity && storageCapacity > 0 && (
        <div className="storage-coverage">
          <p>Storage Capacity</p>
          <div
            className={`storage-percentage ${coverageClass}`}
            role="status"
            aria-label={`Storage coverage: ${formatNum(coverage)}%`}
          >
            {formatNum(coverage)}%
          </div>
          <p>
            {coverageClass === 'covered'
              ? `The estimated harvest is approximately ${formatNum(coverage)}% of the proposed storage capacity.`
              : 'Estimated rainfall yield is greater than the proposed storage capacity. This does not mean all rainfall will be stored at once.'}
          </p>
          {coverageClass === 'over' && (
            <div className="storage-warning">
              Warning: estimated harvest exceeds the specified storage capacity.
            </div>
          )}
        </div>
      )}

      <p className="calculator-disclaimer">
        This is a preliminary estimate. Actual collection depends on rainfall distribution,
        roof condition, conveyance losses, system design and maintenance.
        <br />
        The tool is an educational feasibility aid and does not replace a site inspection
        or professional engineering design.
      </p>
    </div>
  )
}