// src/Measurement.ts
import { Unit } from "./units/Unit";
import { UnitAngle } from "./units/UnitAngle";
import { UnitFuelEfficiency } from "./units/UnitFuelEfficiency";
import { UnitTemperature } from "./units/UnitTemperature";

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

    // Customized short label method for handling degrees specifically
    get shortLabel(): string {
        // Check if the unit is 'degrees'
        if (this.unit === UnitAngle.degrees) {
            return `${this.value}${this.unit.symbol}`;  // No space for degrees
        }
        return `${this.value} ${this.unit.symbol}`;  // Default formatting for others
    }

    get longLabel(): string {
        return `${this.value} ${this.unit.name}`;
    }
}