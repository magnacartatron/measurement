// src/units/UnitPressure.ts
import { Unit } from "./Unit";

export class UnitPressure extends Unit {
    static newtonsPerMetersSquared = new UnitPressure("Newtons Per Meter Squared", "N/m²", "Base unit of measure for pressure, equivalent to Pascals", 1);
    static gigapascals = new UnitPressure("Gigapascals", "GPa", "1e9 Pascals", 1e9);
    static megapascals = new UnitPressure("Megapascals", "MPa", "1 million Pascals", 1e6);
    static kilopascals = new UnitPressure("Kilopascals", "kPa", "1000 Pascals", 1000);
    static hectopascals = new UnitPressure("Hectopascals", "hPa", "100 Pascals", 100);
    static bars = new UnitPressure("Bars", "bar", "100000 Pascals", 100000);
    static millibars = new UnitPressure("Millibars", "mbar", "100 Pascals", 100);
    static millimetersOfMercury = new UnitPressure("Millimeters of Mercury", "mmHg", "133.322 Pascals", 133.322);
    static inchesOfMercury = new UnitPressure("Inches of Mercury", "inHg", "3386.39 Pascals", 3386.39);
    static poundsForcePerSquareInch = new UnitPressure("Pounds Per Square Inch", "psi", "6894.76 Pascals", 6894.76);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}