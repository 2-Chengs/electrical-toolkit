# Electrical Contractor Toolkit

A web-based toolkit for electrical contractors with quick calculations and CEC code references.

## Tools Included

### 1. **Amperage Calculator**
- Calculate amperage draw from wattage and voltage
- Supports multiple quantities (e.g., 3 × 500W heaters)
- Shows recommended circuit size
- **Example**: 3 × 500W baseboard heaters = 1500W ÷ 240V = 6.25A on a 15A circuit

### 2. **Demand Factor Calculator (CEC 8-200)**
- Calculate total service amperage for a house
- Includes lighting, appliances, heating, and A/C loads
- Applies CEC demand factors automatically
- Recommends service size (100A, 125A, 150A, 200A)

### 3. **Plug Layout Calculator**
- Calculate receptacle placement requirements
- CEC rules: 6' from wall corner, 12' between plugs
- Isolated wall detection (≥35" requires a plug)
- Shows exact number of receptacles needed and spacing

### 4. **Hot Water Tank Sizing**
- Enter tank size in gallons
- Auto-calculates typical element wattage
- Shows amperage draw, circuit size, and wire gauge
- Option for custom wattage input

## Getting Started

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## Tech Stack
- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **shadcn/ui** for components
- **Turbopack** for fast development

## Mobile Friendly
All calculators are fully responsive and work great on phones and tablets for on-site use.

## CEC Compliance
Calculations follow Canadian Electrical Code (CEC) requirements, including:
- Section 8-200 demand factors
- Standard circuit sizing
- Wire gauge recommendations
- Receptacle spacing rules

## Future Enhancements
- Code quick reference search
- Offline PWA support
- Save calculations history
- Print/export results
- Additional calculators as needed
