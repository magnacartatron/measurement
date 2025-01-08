// src/units/UnitElectricCurrent.ts
import { Unit } from "./Unit";

export class UnitElectricCurrent extends Unit {
    static megaamperes = new UnitElectricCurrent("Megaamperes", "MA", "Unit of measure for very large electric current", 1000000.0);
    static kiloamperes = new UnitElectricCurrent("Kiloamperes", "kA", "Unit of measure for large electric current", 1000.0);
    static amperes = new UnitElectricCurrent("Amperes", "A", "Base unit of measure for electric current", 1.0);
    static milliamperes = new UnitElectricCurrent("Milliamperes", "mA", "Unit of measure for small electric current", 0.001);
    static microamperes = new UnitElectricCurrent("Microamperes", "µA", "Unit of measure for very small electric current", 0.000001);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}