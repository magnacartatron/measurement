// src/units/UnitElectricCharge.ts
import { Unit } from "./Unit";

export class UnitElectricCharge extends Unit {
    static coulombs = new UnitElectricCharge("Coulombs", "C", "Unit of measure for electric charge", 1.0);
    static megaampereHours = new UnitElectricCharge("Megaampere Hours", "MAh", "Unit of measure for large-scale electric charge", 3.6e9);
    static kiloampereHours = new UnitElectricCharge("Kiloampere Hours", "kAh", "Unit of measure for large-scale electric charge", 3600000.0);
    static ampereHours = new UnitElectricCharge("Ampere Hours", "Ah", "Unit of measure for electric charge", 3600.0);
    static milliampereHours = new UnitElectricCharge("Milliampere Hours", "mAh", "Unit of measure for small-scale electric charge", 3.6);
    static microampereHours = new UnitElectricCharge("Microampere Hours", "µAh", "Unit of measure for small-scale electric charge", 0.0036);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}