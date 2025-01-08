// src/units/UnitElectricPotentialDifference.ts
import { Unit } from "./Unit";

export class UnitElectricPotentialDifference extends Unit {
    static megavolts = new UnitElectricPotentialDifference("Megavolts", "MV", "Unit of measure for very large electric potential difference", 1000000.0);
    static kilovolts = new UnitElectricPotentialDifference("Kilovolts", "kV", "Unit of measure for large electric potential difference", 1000.0);
    static volts = new UnitElectricPotentialDifference("Volts", "V", "Base unit of measure for electric potential difference", 1.0);
    static millivolts = new UnitElectricPotentialDifference("Millivolts", "mV", "Unit of measure for small electric potential difference", 0.001);
    static microvolts = new UnitElectricPotentialDifference("Microvolts", "µV", "Unit of measure for very small electric potential difference", 0.000001);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}