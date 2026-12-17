export function getAllCoefficients() {
  return roofTypes.map(t => ({
    id: t.id,
    label: t.label,
    coefficient: t.coefficient,
    description: t.description,
  }))
}

export const roofTypes = [
  { id: 'concrete', label: 'Concrete', coefficient: 0.8, description: 'Approximate runoff coefficient for preliminary estimation' },
  { id: 'metal', label: 'Metal', coefficient: 0.9, description: 'Approximate runoff coefficient for preliminary estimation' },
  { id: 'tile', label: 'Tile', coefficient: 0.6, description: 'Approximate runoff coefficient for preliminary estimation' },
  { id: 'other', label: 'Other', coefficient: 0.7, description: 'Approximate runoff coefficient for preliminary estimation' },
]