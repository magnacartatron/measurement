// src/UnitRegistry.ts
import { Unit } from "./units/Unit";
import { UnitAcceleration } from "./units/UnitAcceleration";
import { UnitAngle } from "./units/UnitAngle";
import { UnitArea } from "./units/UnitArea";
import { UnitBiologicalActivity } from "./units/UnitBiologicalActivity";
import { UnitConcentrationMass } from "./units/UnitConcentrationMass";
import { UnitDispersion } from "./units/UnitDispersion";
import { UnitDuration } from "./units/UnitDuration";
import { UnitElectricCharge } from "./units/UnitElectricCharge";
import { UnitElectricCurrent } from "./units/UnitElectricCurrent";
import { UnitElectricPotentialDifference } from "./units/UnitElectricPotentialDifference";
import { UnitElectricResistance } from "./units/UnitElectricResistance";
import { UnitEnergy } from "./units/UnitEnergy";
import { UnitFrequency } from "./units/UnitFrequency";
import { UnitFuelEfficiency } from "./units/UnitFuelEfficiency";
import { UnitIlluminance } from "./units/UnitIlluminance";
import { UnitInformationStorage } from "./units/UnitInformationStorage";
import { UnitLength } from "./units/UnitLength";
import { UnitMass } from "./units/UnitMass";
import { UnitPower } from "./units/UnitPower";
import { UnitPressure } from "./units/UnitPressure";
import { UnitSpeed } from "./units/UnitSpeed";
import { UnitTemperature } from "./units/UnitTemperature";
import { UnitVolume } from "./units/UnitVolume";
import { UnitType } from "./types/DatabaseTypes";

// Type for unit class constructors
type UnitConstructor = new (...args: any[]) => Unit;

// Registry mapping unit types to their classes
export const UNIT_TYPE_REGISTRY: Record<UnitType, UnitConstructor> = {
  "acceleration": UnitAcceleration,
  "angle": UnitAngle,
  "area": UnitArea,
  "biological_activity": UnitBiologicalActivity,
  "concentration_mass": UnitConcentrationMass,
  "dispersion": UnitDispersion,
  "duration": UnitDuration,
  "electric_charge": UnitElectricCharge,
  "electric_current": UnitElectricCurrent,
  "electric_potential_difference": UnitElectricPotentialDifference,
  "electric_resistance": UnitElectricResistance,
  "energy": UnitEnergy,
  "frequency": UnitFrequency,
  "fuel_efficiency": UnitFuelEfficiency,
  "illuminance": UnitIlluminance,
  "information_storage": UnitInformationStorage,
  "length": UnitLength,
  "mass": UnitMass,
  "power": UnitPower,
  "pressure": UnitPressure,
  "speed": UnitSpeed,
  "temperature": UnitTemperature,
  "volume": UnitVolume,
};

// Cache for unit symbol lookups
const unitSymbolCache = new Map<string, { type: UnitType, unit: Unit }>();

// Initialize the cache on first import
function initializeUnitSymbolCache() {
  if (unitSymbolCache.size > 0) return;

  for (const [typeName, UnitClass] of Object.entries(UNIT_TYPE_REGISTRY)) {
    const type = typeName as UnitType;
    const staticProps = Object.getOwnPropertyNames(UnitClass);
    
    for (const propName of staticProps) {
      const staticUnit = (UnitClass as any)[propName];
      
      if (staticUnit && typeof staticUnit === 'object' && staticUnit instanceof Unit) {
        const key = `${type}:${staticUnit.symbol}`;
        unitSymbolCache.set(key, { type, unit: staticUnit });
      }
    }
  }
}

// Get unit instance by type and symbol
export function getUnitByTypeAndSymbol(type: UnitType, symbol: string, useImperial: boolean = false): Unit | null {
  // For volume units with imperial/US variants, handle them specially
  if (type === 'volume' && useImperial !== undefined) {
    const UnitClass = UNIT_TYPE_REGISTRY[type];
    if (!UnitClass) return null;

    const staticProps = Object.getOwnPropertyNames(UnitClass);

    for (const propName of staticProps) {
      const staticUnit = (UnitClass as any)[propName];

      if (staticUnit && typeof staticUnit === 'object' &&
          staticUnit instanceof Unit && staticUnit.symbol === symbol) {
        // Check if this is an imperial unit or regular unit based on the property name
        const isImperialUnit = propName.toLowerCase().includes('imperial');

        // Return the unit if it matches the imperial preference
        if (isImperialUnit === useImperial) {
          return staticUnit;
        }
      }
    }

    // If no matching imperial/non-imperial unit found, fall through to regular logic
  }

  // Regular logic for non-volume units or when imperial preference doesn't matter
  initializeUnitSymbolCache();

  const key = `${type}:${symbol}`;
  const cached = unitSymbolCache.get(key);

  if (cached) {
    return cached.unit;
  }

  // Fallback: search without cache (shouldn't happen if cache is initialized)
  const UnitClass = UNIT_TYPE_REGISTRY[type];
  if (!UnitClass) return null;

  const staticProps = Object.getOwnPropertyNames(UnitClass);

  for (const propName of staticProps) {
    const staticUnit = (UnitClass as any)[propName];

    if (staticUnit && typeof staticUnit === 'object' &&
        staticUnit instanceof Unit && staticUnit.symbol === symbol) {
      return staticUnit;
    }
  }

  return null;
}

// Get unit type from a Unit instance
export function getUnitType(unit: Unit): UnitType | null {
  for (const [typeName, UnitClass] of Object.entries(UNIT_TYPE_REGISTRY)) {
    if (unit.constructor === UnitClass) {
      return typeName as UnitType;
    }
  }
  return null;
}

// Validate if a symbol is valid for a given unit type
export function isValidUnitSymbol(type: UnitType, symbol: string): boolean {
  initializeUnitSymbolCache();
  const key = `${type}:${symbol}`;
  return unitSymbolCache.has(key);
}

// Get all available symbols for a unit type
export function getAvailableSymbols(type: UnitType): string[] {
  initializeUnitSymbolCache();
  
  const symbols: string[] = [];
  const UnitClass = UNIT_TYPE_REGISTRY[type];
  
  if (!UnitClass) return symbols;
  
  const staticProps = Object.getOwnPropertyNames(UnitClass);
  
  for (const propName of staticProps) {
    const staticUnit = (UnitClass as any)[propName];
    
    if (staticUnit && typeof staticUnit === 'object' && staticUnit instanceof Unit) {
      symbols.push(staticUnit.symbol);
    }
  }
  
  return symbols;
}