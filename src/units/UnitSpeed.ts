// src/units/UnitSpeed.ts
import { Unit } from "./Unit";

export class UnitSpeed extends Unit {
    static metersPerSecond = new UnitSpeed("Meters Per Second", "m/s", "Base unit of measure for speed", 1.0);
    static kilometersPerHour = new UnitSpeed("Kilometers Per Hour", "km/h", "0.2777777778 meters per second", 0.2777777778);
    static milesPerHour = new UnitSpeed("Miles Per Hour", "mph", "0.44704 meters per second", 0.44704);
    static knots = new UnitSpeed("Knots", "kn", "0.5144444444 meters per second", 0.5144444444);


    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}