// src/units/UnitIlluminance.ts
import { Unit } from "./Unit";

export class UnitIlluminance extends Unit {
    static lux = new UnitIlluminance("Lux", "lx", "Unit of measure for illuminance", 1.0);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}