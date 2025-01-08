// src/units/UnitPower.ts
import { Unit } from "./Unit";

export class UnitPower extends Unit {
    static watts = new UnitPower("Watts", "W", "Base unit of measure for power", 1);
    static milliwatts = new UnitPower("Milliwatts", "mW", "0.001 watts", 0.001);
    static microwatts = new UnitPower("Microwatts", "µW", "0.000001 watts", 0.000001);
    static nanowatts = new UnitPower("Nanowatts", "nW", "1e-9 watts", 1e-9);
    static picowatts = new UnitPower("Picowatts", "pW", "1e-12 watts", 1e-12);
    static femtowatts = new UnitPower("Femtowatts", "fW", "1e-15 watts", 1e-15);
    static kilowatts = new UnitPower("Kilowatts", "kW", "1000 watts", 1000);
    static megawatts = new UnitPower("Megawatts", "MW", "1000000 watts", 1000000);
    static gigawatts = new UnitPower("Gigawatts", "GW", "1e9 watts", 1e9);
    static terawatts = new UnitPower("Terawatts", "TW", "1e12 watts", 1e12);
    static horsepower = new UnitPower("Horsepower", "hp", "745.7 watts", 745.7);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}