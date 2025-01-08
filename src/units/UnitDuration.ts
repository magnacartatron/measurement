// src/units/UnitDuration.ts
import { Unit } from "./Unit";

export class UnitDuration extends Unit {
    static seconds = new UnitDuration("Seconds", "sec", "Unit of measure for duration", 1.0);
    static minutes = new UnitDuration("Minutes", "min", "Unit of measure for duration", 60);
    static hours = new UnitDuration("Hours", "hr", "Unit of measure for duration", 3600);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}