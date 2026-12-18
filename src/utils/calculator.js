import { roofTypes } from '../data/roofTypes'

export function calculateHarvest(rainfall, roofArea, runoffCoefficient) {
  // Validate inputs
  if (isNaN(rainfall) || isNaN(roofArea) || isNaN(runoffCoefficient)) {
    return { litres: NaN, kilolitres: NaN, error: 'Invalid input values' }
  }
  if (rainfall < 0 || roofArea < 0 || runoffCoefficient < 0) {
    return { litres: NaN, kilolitres: NaN, error: 'Values cannot be negative' }
  }
  if (roofArea === 0) {
    return { litres: 0, kilolitres: 0, error: 'Roof area cannot be zero' }
  }

  // Calculate: rainfall (mm) * roofArea (m²) * runoffCoefficient
  // 1 mm of rain over 1 m² = 1 litre of water
  // So: mm * m² * coefficient = litres
  const litres = rainfall * roofArea * runoffCoefficient
  const kilolitres = litres / 1000

  return { litres, kilolitres, error: null }
}

export function calculateKilolitres(rainfall, roofArea, runoffCoefficient) {
  const { kilolitres } = calculateHarvest(rainfall, roofArea, runoffCoefficient)
  return kilolitres
}

export function calculateStorageCoverage(estimatedLitres, storageCapacityLitres) {
  if (storageCapacityLitres <= 0) {
    return { percentage: null, error: 'Storage capacity must be positive' }
  }
  const percentage = (estimatedLitres / storageCapacityLitres) * 100
  return { percentage: Math.min(percentage, 100), error: null }
}

export function getRunoffCoefficient(id) {
  const type = roofTypes.find(t => t.id === id)
  return type ? type.coefficient : 0.7
}

export function getRunoffCoefficientLabel(id) {
  const type = roofTypes.find(t => t.id === id)
  return type ? type.label : 'Other'
}

export function getRunoffCoefficientDescription(id) {
  const type = roofTypes.find(t => t.id === id)
  return type ? type.description : ''
}

export function getAllCoefficients() {
  return roofTypes.map(t => ({
    id: t.id,
    label: t.label,
    coefficient: t.coefficient,
    description: t.description,
  }))
}

export function validateInputs(roofArea, rainfall, runoffCoefficient, storageCapacity) {
  const errors = {}

  if (!roofArea || roofArea === '') {
    errors.roofArea = 'Enter a roof area greater than 0.'
  } else if (Number(roofArea) <= 0) {
    errors.roofArea = 'Roof area must be greater than 0 m².'
  }

  if (!rainfall || rainfall === '') {
    errors.rainfall = 'Enter rainfall greater than 0.'
  } else if (Number(rainfall) <= 0) {
    errors.rainfall = 'Rainfall cannot be negative.'
  }

  if (runoffCoefficient !== undefined && runoffCoefficient !== '' && Number(runoffCoefficient) < 0) {
    errors.runoffCoefficient = 'Runoff coefficient cannot be negative.'
  } else if (runoffCoefficient !== undefined && runoffCoefficient !== '' && isNaN(Number(runoffCoefficient))) {
    errors.runoffCoefficient = 'Please enter a valid runoff coefficient.'
  }

  if (storageCapacity !== undefined && storageCapacity !== '' && storageCapacity !== null) {
    if (Number(storageCapacity) < 0) {
      errors.storageCapacity = 'Storage capacity cannot be negative.'
    }
  }

  return errors
}

export function formatNumber(num) {
  if (isNaN(num)) return '0'
  if (!isFinite(num)) return '∞'
  // Round to 2 decimal places for display, but show whole numbers when possible
  const rounded = Math.round(num * 100) / 100
  return rounded.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 2 })
}