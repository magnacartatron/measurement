// src/units/UnitTemperature.ts
import { Unit } from "./Unit";

export class UnitTemperature extends Unit {
    static kelvin = new UnitTemperature("Kelvin", "K", "Absolute temperature scale", 1, 0, 1);
    static celsius = new UnitTemperature("Degree Celsius", "°C", "Relative temperature scale based on the freezing and boiling points of water", 1, 273.15, 1);
    // eslint-disable-next-line no-loss-of-precision
    static fahrenheit = new UnitTemperature("Degree Fahrenheit", "°F", "Relative temperature scale with the freezing point of water at 32°F and boiling point at 212°F", 0.55555555555556, 255.37222222222427, 1);

    constructor(
        name: string,
        symbol: string,
        description: string,
        public coefficient: number,
        public constant: number,
        public baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }

    convert(value: number, toUnit: UnitTemperature): number {
        // Convert input to Kelvin first using the correct formula
        const valueInKelvin = (value * this.coefficient) + this.constant;

        // Then convert from Kelvin to the target unit
        if (toUnit === UnitTemperature.kelvin) {
            return valueInKelvin;
        } else if (toUnit === UnitTemperature.celsius) {
            return valueInKelvin - 273.15;
        } else if (toUnit === UnitTemperature.fahrenheit) {
            return (valueInKelvin - 273.15) * 9 / 5 + 32;
        }

        throw new Error("Unsupported unit conversion.");
    }
}