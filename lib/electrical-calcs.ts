/**
 * Electrical calculation utilities for contractors
 */

// Amperage Calculator
export function calculateAmperage(wattage: number, voltage: number): number {
  if (voltage === 0) return 0;
  return wattage / voltage;
}

export function calculateWattage(amperage: number, voltage: number): number {
  return amperage * voltage;
}

export function calculateVoltage(wattage: number, amperage: number): number {
  if (amperage === 0) return 0;
  return wattage / amperage;
}

// Hot Water Tank Sizing
// Based on CEC requirements for water heater capacity
export interface HotWaterTank {
  gallons: number;
  watts?: number;
  voltage?: number;
  amperage?: number;
}

export function calculateTankAmperage(gallons: number, voltage: number = 240): number {
  // Typical sizing: 4500W for 40-50 gal, 5500W for 60+ gal
  let watts = 4500;
  if (gallons >= 60) watts = 5500;
  if (gallons >= 80) watts = 6000;

  return calculateAmperage(watts, voltage);
}

export function getRecommendedCircuit(amperage: number): number {
  // Return the next standard circuit size (15A, 20A, 30A, 40A, 50A)
  if (amperage <= 12) return 15; // 80% of 15A = 12A
  if (amperage <= 16) return 20; // 80% of 20A = 16A
  if (amperage <= 24) return 30; // 80% of 30A = 24A
  if (amperage <= 32) return 40; // 80% of 40A = 32A
  return 50;
}

// Demand Factor Calculations (CEC 8-200)
export interface DemandFactorInputs {
  houseArea: number; // in square feet
  rangeWattage?: number;
  dryerWattage?: number;
  hotWaterHeaterWattage?: number;
  heatingWattage?: number;
  acWattage?: number;
}

export function calculateDemandLoad(inputs: DemandFactorInputs): {
  totalLoad: number;
  recommendedService: number;
  breakdown: {
    lighting: number;
    appliances: number;
    heating: number;
    total: number;
  };
} {
  // Basic lighting and receptacle load (CEC 8-200)
  // First 90 m² (968 sq ft) @ 5000W, remainder @ 1000W per 90 m²
  const areaM2 = inputs.houseArea * 0.092903; // Convert sq ft to m²
  let lightingLoad = 5000;
  if (areaM2 > 90) {
    lightingLoad += Math.ceil((areaM2 - 90) / 90) * 1000;
  }

  // Appliances (with demand factors)
  let applianceLoad = 0;
  if (inputs.rangeWattage) applianceLoad += inputs.rangeWattage * 0.8; // 80% demand factor for range
  if (inputs.dryerWattage) applianceLoad += inputs.dryerWattage * 0.75; // 75% demand factor
  if (inputs.hotWaterHeaterWattage) applianceLoad += inputs.hotWaterHeaterWattage * 0.75;

  // Heating/AC (100% demand factor for largest only)
  const heatingLoad = Math.max(inputs.heatingWattage || 0, inputs.acWattage || 0);

  const totalLoad = lightingLoad + applianceLoad + heatingLoad;

  // Recommend service size
  let recommendedService = 100;
  const totalAmperage = totalLoad / 240; // Assume 240V service
  if (totalAmperage > 80) recommendedService = 100;
  if (totalAmperage > 100) recommendedService = 125;
  if (totalAmperage > 125) recommendedService = 150;
  if (totalAmperage > 150) recommendedService = 200;

  return {
    totalLoad,
    recommendedService,
    breakdown: {
      lighting: lightingLoad,
      appliances: applianceLoad,
      heating: heatingLoad,
      total: totalLoad,
    },
  };
}

// Plug Layout Calculations
export interface PlugLayoutRequirements {
  wallLength: number; // in inches
  isIsolated: boolean;
}

export function calculatePlugRequirements(wall: PlugLayoutRequirements): {
  plugsNeeded: number;
  spacing: number;
  notes: string[];
} {
  const notes: string[] = [];
  let plugsNeeded = 0;

  // Isolated wall >= 35" needs a plug
  if (wall.isIsolated && wall.wallLength >= 35) {
    plugsNeeded = 1;
    notes.push("Isolated wall ≥35\" requires at least one receptacle");
  }

  // Convert to feet for standard calculations
  const wallLengthFeet = wall.wallLength / 12;

  // Standard: 6' from wall corner, 12' between plugs
  if (wallLengthFeet > 6) {
    // At least one plug needed if wall > 6'
    plugsNeeded = Math.max(plugsNeeded, 1);

    // Additional plugs every 12'
    const additionalLength = wallLengthFeet - 6;
    if (additionalLength > 12) {
      plugsNeeded += Math.ceil(additionalLength / 12);
    }
  }

  const spacing = plugsNeeded > 1 ? wallLengthFeet / (plugsNeeded - 1) : wallLengthFeet;

  if (wallLengthFeet <= 6) {
    notes.push("Wall ≤6' from corner - no receptacle required");
  } else {
    notes.push(`Wall length: ${wallLengthFeet.toFixed(1)}'`);
    notes.push(`Receptacles required: ${plugsNeeded}`);
    if (plugsNeeded > 1) {
      notes.push(`Maximum spacing: ${spacing.toFixed(1)}' apart`);
    }
  }

  return {
    plugsNeeded,
    spacing,
    notes,
  };
}
