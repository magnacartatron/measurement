// src/units/UnitElectricResistance.ts
import { Unit } from "./Unit";

export class UnitElectricResistance extends Unit {
    static megaohms = new UnitElectricResistance("Megaohms", "MΩ", "Unit of measure for very large electric resistance", 1_000_000.0);
    static kiloohms = new UnitElectricResistance("Kiloohms", "kΩ", "Unit of measure for large electric resistance", 1_000.0);
    static ohms = new UnitElectricResistance("Ohms", "Ω", "Base unit of measure for electric resistance", 1.0);
    static milliohms = new UnitElectricResistance("Milliohms", "mΩ", "Unit of measure for small electric resistance", 0.001);
    static microohms = new UnitElectricResistance("Microohms", "µΩ", "Unit of measure for very small electric resistance", 0.000_001);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}