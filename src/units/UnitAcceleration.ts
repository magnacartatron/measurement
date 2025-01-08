// src/units/UnitAcceleration.ts
import { Unit } from "./Unit";

export class UnitAcceleration extends Unit {
    static metersPerSecondSquared = new UnitAcceleration(
        "Meters Per Second Squared",
        "m/s²",
        "Unit of measure for acceleration",
        1.0
    );

    static gravity = new UnitAcceleration(
        "Gravity",
        "g",
        "Acceleration due to Earth's gravity",
        9.81
    );

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}