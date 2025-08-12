// src/types/DatabaseTypes.ts

// Define all available unit types as string literals
export type UnitType = 
  | "acceleration"
  | "angle"
  | "area"
  | "biological_activity"
  | "concentration_mass"
  | "dispersion"
  | "duration"
  | "electric_charge"
  | "electric_current"
  | "electric_potential_difference"
  | "electric_resistance"
  | "energy"
  | "frequency"
  | "fuel_efficiency"
  | "illuminance"
  | "information_storage"
  | "length"
  | "mass"
  | "power"
  | "pressure"
  | "speed"
  | "temperature"
  | "volume";

// Define unit symbols for each type
export type MassUnitSymbol = "kg" | "g" | "mg" | "µg" | "ng" | "pg" | "oz" | "lb" | "st" | "t" | "ton" | "ct" | "oz t" | "slug";
export type EnergyUnitSymbol = "kJ" | "J" | "kCal" | "cal" | "kWh";
export type VolumeUnitSymbol = "L" | "ML" | "kL" | "dL" | "cL" | "mL" | "km³" | "m³" | "dm³" | "mm³" | "in³" | "ft³" | "yd³" | "mi³" | "af" | "bsh" | "tsp" | "tbsp" | "fl oz" | "cup" | "pt" | "qt" | "gal" | "metric cup";
export type LengthUnitSymbol = "m" | "km" | "dm" | "cm" | "mm" | "µm" | "nm" | "pm" | "in" | "ft" | "yd" | "mi" | "smi" | "ly" | "nmi" | "fath" | "fur" | "au" | "pc";
export type TemperatureUnitSymbol = "K" | "°C" | "°F";
export type DurationUnitSymbol = "s" | "min" | "hr" | "ms" | "µs" | "ns" | "ps";
export type SpeedUnitSymbol = "m/s" | "km/h" | "mi/h" | "kn";
export type AreaUnitSymbol = "m²" | "km²" | "cm²" | "mm²" | "µm²" | "ha" | "mi²" | "yd²" | "ft²" | "in²" | "ac";
export type PressureUnitSymbol = "N/m²" | "GPa" | "MPa" | "kPa" | "hPa" | "inHg" | "bar" | "mbar" | "mmHg" | "psi" | "atm";
export type PowerUnitSymbol = "W" | "mW" | "kW" | "MW" | "GW" | "hp" | "hp(M)" | "ft⋅lbf/s" | "BTU/hr";
export type FrequencyUnitSymbol = "Hz" | "kHz" | "MHz" | "GHz" | "µHz" | "nHz" | "rpm" | "FPM";
export type AngleUnitSymbol = "°" | "rad" | "grad" | "rev" | "arcmin" | "arcsec";
export type AccelerationUnitSymbol = "m/s²" | "g";
export type BiologicalActivityUnitSymbol = "IU";
export type ConcentrationMassUnitSymbol = "g/L" | "mg/dL" | "µg/mL";
export type DispersionUnitSymbol = "ppm" | "ppb" | "ppt";
export type ElectricChargeUnitSymbol = "C" | "MAh" | "kAh" | "Ah" | "mAh" | "µAh";
export type ElectricCurrentUnitSymbol = "A" | "MA" | "kA" | "mA" | "µA";
export type ElectricPotentialDifferenceUnitSymbol = "V" | "MV" | "kV" | "mV" | "µV";
export type ElectricResistanceUnitSymbol = "Ω" | "MΩ" | "kΩ" | "mΩ" | "µΩ";
export type FuelEfficiencyUnitSymbol = "L/100km" | "mpg" | "mpg (UK)";
export type IlluminanceUnitSymbol = "lx" | "ft-cd";
export type InformationStorageUnitSymbol = "B" | "KB" | "MB" | "GB" | "TB" | "PB" | "EB" | "ZB" | "YB" | "Kibit" | "Mibit" | "Gibit" | "Tibit" | "Pibit" | "Eibit" | "Zibit" | "Yibit" | "KiB" | "MiB" | "GiB" | "TiB" | "PiB" | "EiB" | "ZiB" | "YiB";

// Map unit types to their respective symbol types
export type UnitSymbolMap = {
  "mass": MassUnitSymbol;
  "energy": EnergyUnitSymbol;
  "volume": VolumeUnitSymbol;
  "length": LengthUnitSymbol;
  "temperature": TemperatureUnitSymbol;
  "duration": DurationUnitSymbol;
  "speed": SpeedUnitSymbol;
  "area": AreaUnitSymbol;
  "pressure": PressureUnitSymbol;
  "power": PowerUnitSymbol;
  "frequency": FrequencyUnitSymbol;
  "angle": AngleUnitSymbol;
  "acceleration": AccelerationUnitSymbol;
  "biological_activity": BiologicalActivityUnitSymbol;
  "concentration_mass": ConcentrationMassUnitSymbol;
  "dispersion": DispersionUnitSymbol;
  "electric_charge": ElectricChargeUnitSymbol;
  "electric_current": ElectricCurrentUnitSymbol;
  "electric_potential_difference": ElectricPotentialDifferenceUnitSymbol;
  "electric_resistance": ElectricResistanceUnitSymbol;
  "fuel_efficiency": FuelEfficiencyUnitSymbol;
  "illuminance": IlluminanceUnitSymbol;
  "information_storage": InformationStorageUnitSymbol;
};

// Base compact measurement interface (loose typing for runtime)
export interface CompactMeasurementBase {
  type: UnitType;
  unit: string;
  value: number;
}

// Generic compact measurement interface with strict typing
export interface CompactMeasurement<T extends UnitType = UnitType> {
  type: T;
  unit: T extends keyof UnitSymbolMap ? UnitSymbolMap[T] : string;
  value: number;
}

// Specific typed versions for common use cases
export type CompactMassMeasurement = CompactMeasurement<"mass">;
export type CompactEnergyMeasurement = CompactMeasurement<"energy">;
export type CompactVolumeMeasurement = CompactMeasurement<"volume">;

// Type guard functions
export function isCompactMeasurement(obj: any): obj is CompactMeasurementBase {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    typeof obj.type === 'string' &&
    typeof obj.unit === 'string' &&
    typeof obj.value === 'number'
  );
}

export function isCompactMassMeasurement(obj: any): obj is CompactMassMeasurement {
  return isCompactMeasurement(obj) && obj.type === 'mass';
}

export function isCompactEnergyMeasurement(obj: any): obj is CompactEnergyMeasurement {
  return isCompactMeasurement(obj) && obj.type === 'energy';
}

export function isCompactVolumeMeasurement(obj: any): obj is CompactVolumeMeasurement {
  return isCompactMeasurement(obj) && obj.type === 'volume';
}