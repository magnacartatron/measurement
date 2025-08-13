// src/Measurement.ts
import { Unit } from "./units/Unit";
import { UnitAngle } from "./units/UnitAngle";
import { UnitFuelEfficiency } from "./units/UnitFuelEfficiency";
import { UnitTemperature } from "./units/UnitTemperature";
import { UnitAcceleration } from "./units/UnitAcceleration";
import { UnitArea } from "./units/UnitArea";
import { UnitConcentrationMass } from "./units/UnitConcentrationMass";
import { UnitDispersion } from "./units/UnitDispersion";
import { UnitDuration } from "./units/UnitDuration";
import { UnitElectricCharge } from "./units/UnitElectricCharge";
import { UnitElectricCurrent } from "./units/UnitElectricCurrent";
import { UnitElectricPotentialDifference } from "./units/UnitElectricPotentialDifference";
import { UnitElectricResistance } from "./units/UnitElectricResistance";
import { UnitEnergy } from "./units/UnitEnergy";
import { UnitFrequency } from "./units/UnitFrequency";
import { UnitIlluminance } from "./units/UnitIlluminance";
import { UnitInformationStorage } from "./units/UnitInformationStorage";
import { UnitLength } from "./units/UnitLength";
import { UnitMass } from "./units/UnitMass";
import { UnitPower } from "./units/UnitPower";
import { UnitPressure } from "./units/UnitPressure";
import { UnitSpeed } from "./units/UnitSpeed";
import { UnitVolume } from "./units/UnitVolume";
import { UnitBiologicalActivity } from "./units/UnitBiologicalActivity";
import { CompactMeasurement, CompactMeasurementBase, UnitType } from "./types/DatabaseTypes";
import { getUnitByTypeAndSymbol, getUnitType } from "./UnitRegistry";

// Static registry of all unit classes for detection
const UNIT_CLASSES = [
    { name: 'UnitAcceleration', class: UnitAcceleration },
    { name: 'UnitAngle', class: UnitAngle },
    { name: 'UnitArea', class: UnitArea },
    { name: 'UnitConcentrationMass', class: UnitConcentrationMass },
    { name: 'UnitDispersion', class: UnitDispersion },
    { name: 'UnitDuration', class: UnitDuration },
    { name: 'UnitElectricCharge', class: UnitElectricCharge },
    { name: 'UnitElectricCurrent', class: UnitElectricCurrent },
    { name: 'UnitElectricPotentialDifference', class: UnitElectricPotentialDifference },
    { name: 'UnitElectricResistance', class: UnitElectricResistance },
    { name: 'UnitEnergy', class: UnitEnergy },
    { name: 'UnitFrequency', class: UnitFrequency },
    { name: 'UnitFuelEfficiency', class: UnitFuelEfficiency },
    { name: 'UnitIlluminance', class: UnitIlluminance },
    { name: 'UnitInformationStorage', class: UnitInformationStorage },
    { name: 'UnitLength', class: UnitLength },
    { name: 'UnitMass', class: UnitMass },
    { name: 'UnitPower', class: UnitPower },
    { name: 'UnitPressure', class: UnitPressure },
    { name: 'UnitSpeed', class: UnitSpeed },
    { name: 'UnitTemperature', class: UnitTemperature },
    { name: 'UnitVolume', class: UnitVolume },
    { name: 'UnitBiologicalActivity', class: UnitBiologicalActivity },
];

export interface SerializedMeasurement {
    value: number;
    unit: {
        name: string;
        symbol: string;
        description: string;
        baseUnitConversionFactor: number;
        // Temperature and fuel efficiency units have additional properties
        coefficient?: number;
        constant?: number;
        baseUnitForConversion?: number;
    };
}

export class Measurement<U extends Unit> {
    constructor(public value: number, public unit: U) { }

    // Adjusted to handle specialized conversions
    converted<V extends Unit>(targetUnit: V): Measurement<V> {
        if (this.unit.constructor !== targetUnit.constructor) {
            throw new Error(`Cannot convert from ${this.unit.name} (${this.unit.constructor.name}) to ${targetUnit.name} (${targetUnit.constructor.name}): incompatible unit types.`);
        }

        // Handle specialized conversions if necessary
        if (this.unit instanceof UnitFuelEfficiency && targetUnit instanceof UnitFuelEfficiency) {
            const convertedValue = (this.unit as UnitFuelEfficiency).convert(this.value, targetUnit as UnitFuelEfficiency);
            return new Measurement<V>(convertedValue, targetUnit);
        }

        if (this.unit instanceof UnitTemperature && targetUnit instanceof UnitTemperature) {
            const convertedValue = (this.unit as UnitTemperature).convert(this.value, targetUnit as UnitTemperature);
            return new Measurement<V>(convertedValue, targetUnit);
        }

        // Default linear conversion for all other units
        const conversionFactor = this.unit.baseUnitConversionFactor / targetUnit.baseUnitConversionFactor;
        return new Measurement<V>(this.value * conversionFactor, targetUnit);
    }

    // Instance method for addition
    add(other: Measurement<U>): Measurement<U> {
        return Measurement.add(this, other);
    }

    // Static method for addition
    static add<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): Measurement<U> {
        if (measurement1.unit === measurement2.unit) {
            return new Measurement<U>(measurement1.value + measurement2.value, measurement1.unit);
        } else {
            const convertedMeasurement2 = measurement2.converted(measurement1.unit);
            return new Measurement<U>(measurement1.value + convertedMeasurement2.value, measurement1.unit);
        }
    }

    // Instance method for subtraction
    subtract(other: Measurement<U>): Measurement<U> {
        return Measurement.subtract(this, other);
    }

    // Static method for subtraction
    static subtract<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): Measurement<U> {
        if (measurement1.unit === measurement2.unit) {
            return new Measurement<U>(measurement1.value - measurement2.value, measurement1.unit);
        } else {
            const convertedMeasurement2 = measurement2.converted(measurement1.unit);
            return new Measurement<U>(measurement1.value - convertedMeasurement2.value, measurement1.unit);
        }
    }

    // Equality check
    equals(other: Measurement<U>): boolean {
        return Measurement.equals(this, other);
    }

    static equals<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value === convertedMeasurement2.value;
    }

    closeTo(other: Measurement<U>, tolerance: number): boolean {
        return Measurement.closeTo(this, other, tolerance);
    }

    static closeTo<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>, tolerance: number): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        if(tolerance < 0) {
            throw new Error("Tolerance must be a non-negative number.");
        }
        return Math.abs(measurement1.value - convertedMeasurement2.value) <= tolerance;
    }

    // Comparison methods implemented similarly
    greaterThan(other: Measurement<U>): boolean {
        return Measurement.greaterThan(this, other);
    }

    static greaterThan<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value > convertedMeasurement2.value;
    }

    lessThan(other: Measurement<U>): boolean {
        return Measurement.lessThan(this, other);
    }

    static lessThan<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value < convertedMeasurement2.value;
    }

    greaterThanOrEqual(other: Measurement<U>): boolean {
        return Measurement.greaterThanOrEqual(this, other);
    }

    static greaterThanOrEqual<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value >= convertedMeasurement2.value;
    }

    lessThanOrEqual(other: Measurement<U>): boolean {
        return Measurement.lessThanOrEqual(this, other);
    }

    static lessThanOrEqual<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value <= convertedMeasurement2.value;
    }

    ratioTo(other: Measurement<U>): number {
        return Measurement.ratioTo(this, other);
    }

    static ratioTo<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): number {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        if (convertedMeasurement2.value === 0) {
            throw new Error("Cannot calculate ratio: denominator measurement has zero value");
        }
        return measurement1.value / convertedMeasurement2.value;
    }

    scaledBy(factor: number): Measurement<U> {
        return Measurement.scaledBy(this, factor);
    }

    static scaledBy<U extends Unit>(measurement: Measurement<U>, factor: number): Measurement<U> {
        return new Measurement<U>(measurement.value * factor, measurement.unit);
    }

    // Helper method to format value with intelligent decimal places
    private formatValue(value: number, decimalPlaces?: number, showApprox: boolean = false): string {
        if (decimalPlaces !== undefined) {
            // Use specified decimal places, but avoid showing 0 for significant values
            const rounded = Number(value.toFixed(decimalPlaces));
            if (rounded === 0 && value > 0) {
                // If rounding to 0 but value is positive, show with more decimals or approx
                if (showApprox) {
                    return `~${rounded}`;
                }
                // Find minimum decimal places needed to avoid 0
                for (let i = decimalPlaces + 1; i <= 6; i++) {
                    const testRounded = Number(value.toFixed(i));
                    if (testRounded > 0) {
                        return testRounded.toString();
                    }
                }
                return showApprox ? `~0` : `<0.000001`;
            }
            return rounded.toString();
        }
        
        // Intelligent default decimal places
        const absValue = Math.abs(value);
        let defaultDecimals: number;
        
        if (absValue >= 100) {
            defaultDecimals = 0;
        } else if (absValue >= 10) {
            defaultDecimals = 1;
        } else if (absValue >= 1) {
            defaultDecimals = 2;
        } else if (absValue >= 0.1) {
            defaultDecimals = 3;
        } else {
            defaultDecimals = 4;
        }
        
        const rounded = Number(value.toFixed(defaultDecimals));
        if (rounded === 0 && value > 0) {
            return showApprox ? `~0` : `<${Math.pow(10, -defaultDecimals)}`;
        }
        
        return rounded.toString();
    }

    // Customized short label method for handling degrees specifically
    get shortLabel(): string {
        return this.getShortLabel();
    }

    getShortLabel(decimalPlaces?: number, showApprox: boolean = false, simple: boolean = false): string {
        const formattedValue = this.formatValue(this.value, decimalPlaces, showApprox);
        
        // Check if the unit is 'degrees'
        if (this.unit === UnitAngle.degrees) {
            return `${formattedValue}${this.unit.symbol}`;  // No space for degrees
        }
         if(this.unit === UnitEnergy.kilocalories && simple) {
            return `${formattedValue} Cal`;
        }
        return `${formattedValue} ${this.unit.symbol}`;  // Default formatting for others
    }

    get longLabel(): string {
        return this.getLongLabel();
    }

    getLongLabel(decimalPlaces?: number, showApprox: boolean = false): string {
        const formattedValue = this.formatValue(this.value, decimalPlaces, showApprox);
        return `${formattedValue} ${this.unit.name}`;
    }

    // Hydrate when you know the unit type
    static hydrate<T extends typeof Unit, U extends InstanceType<T>>(
        UnitClass: T, 
        data: SerializedMeasurement
    ): Measurement<U> {
        const { value, unit: unitData } = data;
        
        // Find matching unit in the specified unit class
        const staticProps = Object.getOwnPropertyNames(UnitClass);
        
        for (const propName of staticProps) {
            const staticUnit = (UnitClass as any)[propName];
            
            // Skip non-unit properties
            if (!staticUnit || typeof staticUnit !== 'object' || !(staticUnit instanceof Unit)) {
                continue;
            }
            
            // Check if this unit matches our serialized data
            if (staticUnit.name === unitData.name &&
                staticUnit.symbol === unitData.symbol &&
                staticUnit.baseUnitConversionFactor === unitData.baseUnitConversionFactor) {
                return new Measurement<U>(value, staticUnit as U);
            }
        }
        
        throw new Error(`Unable to hydrate measurement: No matching unit found in ${UnitClass.name} for "${unitData.name}"`);
    }

    // Auto-hydrate by detecting the unit type first
    static hydrateAuto(data: SerializedMeasurement): Measurement<any> {
        for (const { class: UnitClass } of UNIT_CLASSES) {
            // Get all static properties that are unit instances
            const staticProps = Object.getOwnPropertyNames(UnitClass);
            
            for (const propName of staticProps) {
                const staticUnit = (UnitClass as any)[propName];
                
                // Skip non-unit properties
                if (!staticUnit || typeof staticUnit !== 'object' || !(staticUnit instanceof Unit)) {
                    continue;
                }
                
                // Check if this unit matches our serialized data
                if (staticUnit.name === data.unit.name &&
                    staticUnit.symbol === data.unit.symbol &&
                    staticUnit.baseUnitConversionFactor === data.unit.baseUnitConversionFactor) {
                    return new Measurement(data.value, staticUnit);
                }
            }
        }
        
        throw new Error(`Unable to hydrate measurement: Unknown unit with name "${data.unit.name}", symbol "${data.unit.symbol}"`);
    }

    // Detect what unit type a serialized measurement is (for advanced use cases)
    static detectUnitType(data: SerializedMeasurement): string | null {
        for (const { name: className, class: UnitClass } of UNIT_CLASSES) {
            // Get all static properties that are unit instances
            const staticProps = Object.getOwnPropertyNames(UnitClass);
            
            for (const propName of staticProps) {
                const staticUnit = (UnitClass as any)[propName];
                
                // Skip non-unit properties
                if (!staticUnit || typeof staticUnit !== 'object' || !(staticUnit instanceof Unit)) {
                    continue;
                }
                
                // Check if this unit matches our serialized data
                if (staticUnit.name === data.unit.name &&
                    staticUnit.symbol === data.unit.symbol &&
                    staticUnit.baseUnitConversionFactor === data.unit.baseUnitConversionFactor) {
                    return className;
                }
            }
        }
        
        return null;
    }

    // Convert to compact format for database storage
    toCompact(): CompactMeasurementBase {
        const type = getUnitType(this.unit);
        if (!type) {
            throw new Error(`Unable to determine unit type for ${this.unit.name}`);
        }
        
        return {
            type,
            unit: this.unit.symbol,
            value: this.value
        };
    }

    // Create from compact format
    static fromCompact(data: CompactMeasurementBase | CompactMeasurement<any>): Measurement<Unit> {
        const unit = getUnitByTypeAndSymbol(data.type, data.unit);
        
        if (!unit) {
            throw new Error(`Unknown unit: type="${data.type}", symbol="${data.unit}"`);
        }
        
        return new Measurement(data.value, unit);
    }

}