// src/units/UnitFuelEfficiency.ts
import { Unit } from "./Unit";

export class UnitFuelEfficiency extends Unit {
    static litersPer100Kilometers = new UnitFuelEfficiency("Liters Per 100 Kilometers", "L/100km", "Standard unit of measure for fuel efficiency in most countries", 1);
    static milesPerGallon = new UnitFuelEfficiency("Miles Per Gallon", "mpg", "Standard unit of measure for fuel efficiency in the United States", 235.215);
    static milesPerImperialGallon = new UnitFuelEfficiency("Miles Per Imperial Gallon", "mpg", "Standard unit of measure for fuel efficiency in the United Kingdom", 282.481);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }

    convert(value: number, toUnit: UnitFuelEfficiency): number {
        if (this === toUnit) {
            return value;
        } else if (this === UnitFuelEfficiency.litersPer100Kilometers && toUnit === UnitFuelEfficiency.milesPerGallon) {
            return 235.215 / value;
        } else if (this === UnitFuelEfficiency.milesPerGallon && toUnit === UnitFuelEfficiency.litersPer100Kilometers) {
            return 235.215 / value;
        } else if (this === UnitFuelEfficiency.litersPer100Kilometers && toUnit === UnitFuelEfficiency.milesPerImperialGallon) {
            return 282.481 / value;
        } else if (this === UnitFuelEfficiency.milesPerImperialGallon && toUnit === UnitFuelEfficiency.litersPer100Kilometers) {
            return 282.481 / value;
        }
        throw new Error("Unsupported unit conversion.");
    }
}