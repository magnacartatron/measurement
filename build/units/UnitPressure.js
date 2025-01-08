"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitPressure = void 0;
// src/units/UnitPressure.ts
const Unit_1 = require("./Unit");
class UnitPressure extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitPressure = UnitPressure;
UnitPressure.newtonsPerMetersSquared = new UnitPressure("Newtons Per Meter Squared", "N/m²", "Base unit of measure for pressure, equivalent to Pascals", 1);
UnitPressure.gigapascals = new UnitPressure("Gigapascals", "GPa", "1e9 Pascals", 1e9);
UnitPressure.megapascals = new UnitPressure("Megapascals", "MPa", "1 million Pascals", 1e6);
UnitPressure.kilopascals = new UnitPressure("Kilopascals", "kPa", "1000 Pascals", 1000);
UnitPressure.hectopascals = new UnitPressure("Hectopascals", "hPa", "100 Pascals", 100);
UnitPressure.bars = new UnitPressure("Bars", "bar", "100000 Pascals", 100000);
UnitPressure.millibars = new UnitPressure("Millibars", "mbar", "100 Pascals", 100);
UnitPressure.millimetersOfMercury = new UnitPressure("Millimeters of Mercury", "mmHg", "133.322 Pascals", 133.322);
UnitPressure.inchesOfMercury = new UnitPressure("Inches of Mercury", "inHg", "3386.39 Pascals", 3386.39);
UnitPressure.poundsForcePerSquareInch = new UnitPressure("Pounds Per Square Inch", "psi", "6894.76 Pascals", 6894.76);
//# sourceMappingURL=UnitPressure.js.map