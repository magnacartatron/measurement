// src/units/UnitMass.ts
import { Unit } from "./Unit";

export class UnitMass extends Unit {
    static kilograms = new UnitMass("Kilograms", "kg", "Base unit of measure for mass", 1.0);
    static grams = new UnitMass("Grams", "g", "0.001 kilograms", 0.001);
    static milligrams = new UnitMass("Milligrams", "mg", "0.000001 kilograms", 0.000001);
    static micrograms = new UnitMass("Micrograms", "µg", "1e-9 kilograms", 1e-9);
    static nanograms = new UnitMass("Nanograms", "ng", "1e-12 kilograms", 1e-12);
    static picograms = new UnitMass("Picograms", "pg", "1e-15 kilograms", 1e-15);
    static ounces = new UnitMass("Ounces", "oz", "0.0283495 kilograms", 0.0283495);
    static pounds = new UnitMass("Pounds", "lb", "0.453592 kilograms", 0.453592);
    static stones = new UnitMass("Stones", "st", "6.35029 kilograms", 6.35029);
    static metricTons = new UnitMass("Metric Tons", "t", "1000 kilograms", 1000);
    static shortTons = new UnitMass("Short Tons", "ton", "907.185 kilograms", 907.185);
    static carats = new UnitMass("Carats", "ct", "0.0002 kilograms", 0.0002);
    static ouncesTroy = new UnitMass("Ounces Troy", "oz t", "0.03110348 kilograms", 0.03110348);
    static slugs = new UnitMass("Slugs", "slug", "14.5939 kilograms", 14.5939);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}