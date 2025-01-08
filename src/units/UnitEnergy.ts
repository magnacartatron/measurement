// src/units/UnitEnergy.ts
import { Unit } from "./Unit";

export class UnitEnergy extends Unit {
    static kilojoules = new UnitEnergy("Kilojoules", "kJ", "Unit of measure for energy", 1000.0);
    static joules = new UnitEnergy("Joules", "J", "Unit of measure for energy", 1.0);
    static kilocalories = new UnitEnergy("Kilocalories", "kCal", "Unit of measure for energy", 4184.0);
    static calories = new UnitEnergy("Calories", "cal", "Unit of measure for energy", 4.184);
    static kilowattHours = new UnitEnergy("Kilowatt Hours", "kWh", "Unit of measure for energy", 3600000.0);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}