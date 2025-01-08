// src/units/UnitFrequency.ts
import { Unit } from "./Unit";

export class UnitFrequency extends Unit {
    static terahertz = new UnitFrequency("Terahertz", "THz", "Unit of measure for extremely high frequency", 1e12);
    static gigahertz = new UnitFrequency("Gigahertz", "GHz", "Unit of measure for very high frequency", 1e9);
    static megahertz = new UnitFrequency("Megahertz", "MHz", "Unit of measure for high frequency", 1e6);
    static kilohertz = new UnitFrequency("Kilohertz", "kHz", "Unit of measure for moderate frequency", 1e3);
    static hertz = new UnitFrequency("Hertz", "Hz", "Base unit of measure for frequency", 1);
    static millihertz = new UnitFrequency("Millihertz", "mHz", "Unit of measure for low frequency", 0.001);
    static microhertz = new UnitFrequency("Microhertz", "µHz", "Unit of measure for very low frequency", 0.000001);
    static nanohertz = new UnitFrequency("Nanohertz", "nHz", "Unit of measure for extremely low frequency", 1e-9);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}