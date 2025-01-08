// src/units/UnitDispersion.ts
import { Unit } from "./Unit";

export class UnitDispersion extends Unit {
    static partsPerMillion = new UnitDispersion("Parts Per Million", "ppm", "Unit of measure for dispersion", 1.0);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}