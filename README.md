# Rainwater Harvesting Feasibility & Awareness Tool

A premium immersive 4D-style interactive website for estimating rooftop rainwater harvesting potential.

## Project Title
**Rainwater Harvesting Feasibility & Awareness Tool**

## Short Brand Name
**RHAT**

## Problem Statement
Rainwater falling on rooftops is often allowed to flow away without being collected or used. Many building occupants may not know the amount of rainwater their roof could potentially yield. Estimating this requires combining roof area, local rainfall and an appropriate runoff factor. Users may also be uncertain about harvesting components, storage capacity and maintenance.

## Objectives
1. Estimate rooftop rainwater harvesting potential using roof area and local rainfall data
2. Allow users to enter roof dimensions or total catchment area in square metres
3. Support location selection or manual entry of rainfall values for a stated period
4. Apply a suitable runoff coefficient and clearly display assumptions
5. Present estimated water availability in litres or kilolitres
6. Help users compare estimated collection with proposed storage-tank capacity
7. Provide awareness information about rooftop collection, filtration, first-flush diversion, storage and maintenance
8. Promote responsible water conservation and encourage users to explore feasible harvesting options

## Calculator Formula

The core calculation uses the formula:
```
Estimated harvest (litres) = Rainfall (mm) × Roof Area (m²) × Runoff Coefficient
```

Where:
- **Rainfall (mm)**: Total rainfall for the selected period
- **Roof Area (m²)**: Horizontal catchment area of the roof
- **Runoff Coefficient**: Approximate coefficient based on roof surface type

1 kL = 1,000 L

### Test Cases
- **TEST A**: 100 mm × 100 m² × 0.8 = 8,000 L = 8 kL ✓
- **TEST B**: 500 mm × 50 m² × 0.8 = 20,000 L = 20 kL ✓
- **TEST C**: 0 mm → validation error ✓
- **TEST D**: negative rainfall → validation error ✓
- **TEST E**: negative coefficient → validation error ✓
- **TEST F**: 8,000 L / 10,000 L storage → 80% coverage ✓
- **TEST G**: 8,000 L / 5,000 L storage → storage capacity warning ✓

## Features

- **Immersive 4D-style interactive environment**
  - 3D rain and atmospheric scene
  - Mouse/keyboard/touch interaction
  - Scroll-driven section transitions
  - Dynamic visual feedback

- **Calculator**
  - Input: roof area, rainfall, roof surface type, storage capacity
  - Output: litres, kilolitres, storage coverage percentage
  - Full validation with user-friendly error messages
  - Visual storage tank that responds to calculation results

- **3D Environment**
  - Cloud system with rain particles
  - Rooftop with gutter and downpipe
  - First-flush diversion visualization
  - Filtration system visualization
  - Animated storage tank

- **Interactions**
  - Mouse movement: subtle camera/parallax movement
  - Mouse click: ripple effects on water
  - Keyboard arrows: section navigation
  - Space: rain burst interaction
  - Touch: swipe, tap, drag interactions
  - Reduced motion support

- **Awareness & Education**
  - Rooftop collection explanation
  - First-flush diversion
  - Filtration information
  - Storage guidance
  - Maintenance tips
  - Water conservation information

- **Survey Section**
  - Proposed primary survey questions
  - Awaiting field responses (no fabricated data)

- **Responsive Design**
  - Works at: 320px, 375px, 390px, 414px, 768px, 1024px, 1280px, 1440px, 1920px
  - Mobile menu with hamburger
  - Reduced motion support

- **Accessibility**
  - Semantic HTML with proper headings
  - Keyboard navigation
  - Focus states
  - Screen reader-friendly calculator
  - Accessible form errors with aria-labels
  - Sufficient color contrast

- **WebGL Fallback**
  - Polished 2D rain-themed interface if WebGL unavailable
  - All functionality remains available

## Technology Stack

- **Frontend**: React 19, Vite 6
- **3D**: Three.js, @react-three/fiber, @react-three/drei
- **Styling**: CSS with design variables
- **Animation**: GSAP (where genuinely useful)
- **Icons**: Lucide React
- **Build**: Vite + Rolldown

## Project Structure

```
src/
  components/     # UI components
  data/           # Roof type coefficients
  hooks/          # Custom React hooks
  utils/          # Utility functions (calculator)
  index.css       # Global styles with CSS variables
App.jsx           # Main application component
main.jsx          # Entry point

public/
  favicon.svg     # Site favicon
```

## Team

- **Aprameya D.** (3PG25CS011)
- **Tarun Sai K.** (3PG25CS095)
- **Bhavik Kumar Khandelwal** (3PG25CS020)
- **B. Prashanth Kumar** (3PG25CS019)
- **Guide**: Dr. Malatesh Kamatar
- **College**: Proudhadevaraya Institute of Technology
- **Department**: Department of Computer Science and Engineering
- **Location**: T.B. Dam, Hosapete – 583201
- **Affiliation**: Affiliated to Visvesvaraya Technological University, Belagavi, Karnataka
- **Academic Year**: 2026–2027

## Calculator Coefficients

| Roof Type | Coefficient | Description |
|-----------|-------------|-------------|
| Concrete | 0.8 | Approximate runoff coefficient for preliminary estimation |
| Metal | 0.9 | Approximate runoff coefficient for preliminary estimation |
| Tile | 0.6 | Approximate runoff coefficient for preliminary estimation |
| Other | 0.7 | Approximate runoff coefficient for preliminary estimation |

**Important**: These are preliminary assumptions. The interface must clearly say: "Approximate coefficient for preliminary estimation."

## Deployment

### Build
```
npm install
npm run build
```

### Render Static Site
- Build command: `npm install && npm run build`
- Publish directory: `dist`
- Configure `render.yaml` for static site deployment

## Testing

All calculator formulas produce correct results as verified by test cases. Build completes successfully with no errors. All interactive features work across desktop and mobile.

## License

Educational/preliminary feasibility tool. Does not replace professional engineering design or site inspection.
