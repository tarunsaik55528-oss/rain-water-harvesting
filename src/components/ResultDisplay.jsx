import { useEffect, useRef } from 'react'
import { formatNumber, calculateStorageCoverage } from '../utils/calculator'

export default function ResultDisplay({ calculation, onClose, isMobile }) {
  if (!calculation) return null

  const { litres, kilolitres, roofArea, rainfall, runoffCoefficient, storageCapacity, coverage, coverageClass } = calculation

  return (
    <div className="result-display" role="dialog" aria-label="Calculation Results">
      {onClose && (
        <button
          type="button"
          className="close-btn"
          onClick={onClose}
          aria-label="Close results"
        >
          Close
        </button>
      )}

      <h3>ESTIMATED HARVEST</h3>

      <div className="litres">{formatNumber(litres)} L</div>
      <div className="kilolitres">{formatNumber(kilolitres)} kL</div>

      <div className="formula">
        {formatNumber(rainfall)} mm × {formatNumber(roofArea)} m² × {formatNumber(runoffCoefficient)}
        <br />
        =
        {formatNumber(litres)} L
        <br />
        {formatNumber(kilolitres)} kL
      </div>

      {storageCapacity && storageCapacity > 0 && (
        <div className="storage-info">
          <p>Storage Capacity</p>
          <div
            className={`storage-percentage ${coverageClass}`}
            role="status"
            aria-label={`Storage coverage: ${formatNumber(coverage)}%`}
          >
            {formatNumber(coverage)}%
          </div>
          <p>
            {coverageClass === 'covered'
              ? `The estimated harvest is approximately ${formatNumber(coverage)}% of the proposed storage capacity.`
              : 'Estimated rainfall yield is greater than the proposed storage capacity. This does not mean all rainfall will be stored at once.'}
          </p>
        </div>
      )}

      <p className="disclaimer">
        This is a preliminary estimate. Actual collection depends on rainfall distribution,
        roof condition, conveyance losses, system design and maintenance.
        The tool is an educational feasibility aid and does not replace a site inspection
        or professional engineering design.
      </p>
    </div>
  )
}