// src/index.ts
export { Measurement, SerializedMeasurement, LocaleFormat, DurationFormat, DurationUnits } from "./Measurement";
// Import duration extensions
import "./MeasurementDuration";
// Export duration types
export { DurationParts, DurationMeasurement } from "./MeasurementDuration";
export { Unit } from "./units/Unit";
export { UnitAcceleration } from "./units/UnitAcceleration";
export { UnitAngle } from "./units/UnitAngle";
export { UnitArea } from "./units/UnitArea";
export { UnitConcentrationMass } from "./units/UnitConcentrationMass";
export { UnitDispersion } from "./units/UnitDispersion";
export { UnitDuration } from "./units/UnitDuration";
export { UnitElectricCharge } from "./units/UnitElectricCharge";
export { UnitElectricCurrent } from "./units/UnitElectricCurrent";
export { UnitElectricPotentialDifference } from "./units/UnitElectricPotentialDifference";
export { UnitElectricResistance } from "./units/UnitElectricResistance";
export { UnitEnergy } from "./units/UnitEnergy";
export { UnitFrequency } from "./units/UnitFrequency";
export { UnitFuelEfficiency } from "./units/UnitFuelEfficiency";
export { UnitIlluminance } from "./units/UnitIlluminance";
export { UnitInformationStorage } from "./units/UnitInformationStorage";
export { UnitLength } from "./units/UnitLength";
export { UnitMass } from "./units/UnitMass";
export { UnitPower } from "./units/UnitPower";
export { UnitPressure } from "./units/UnitPressure";
export { UnitSpeed } from "./units/UnitSpeed";
export { UnitTemperature } from "./units/UnitTemperature";
export { UnitVolume } from "./units/UnitVolume";
export { UnitBiologicalActivity } from "./units/UnitBiologicalActivity";

// Export compact measurement types and utilities
export {
    CompactMeasurement,
    CompactMeasurementBase,
    CompactMassMeasurement,
    CompactEnergyMeasurement,
    CompactVolumeMeasurement,
    UnitType,
    UnitSymbolMap,
    MassUnitSymbol,
    EnergyUnitSymbol,
    VolumeUnitSymbol,
    isCompactMeasurement,
    isCompactMassMeasurement,
    isCompactEnergyMeasurement,
    isCompactVolumeMeasurement
} from "./types/DatabaseTypes";

// Export registry utilities
export {
    getUnitByTypeAndSymbol,
    getUnitType,
    isValidUnitSymbol,
    getAvailableSymbols
} from "./UnitRegistry";