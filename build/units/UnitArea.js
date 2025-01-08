"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitArea = void 0;
// src/units/UnitArea.ts
const Unit_1 = require("./Unit");
class UnitArea extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitArea = UnitArea;
UnitArea.squareMegameters = new UnitArea("Square Megameters", "Mm²", "Unit of measure for area", 1e12);
UnitArea.squareKilometers = new UnitArea("Square Kilometers", "km²", "Unit of measure for area", 1e6);
UnitArea.squareMeters = new UnitArea("Square Meters", "m²", "Unit of measure for area", 1.0);
UnitArea.squareCentimeters = new UnitArea("Square Centimeters", "cm²", "Unit of measure for area", 0.0001);
UnitArea.squareMillimeters = new UnitArea("Square Millimeters", "mm²", "Unit of measure for area", 0.000001);
UnitArea.squareMicrometers = new UnitArea("Square Micrometers", "µm²", "Unit of measure for area", 1e-12);
UnitArea.squareNanometers = new UnitArea("Square Nanometers", "nm²", "Unit of measure for area", 1e-18);
UnitArea.squareInches = new UnitArea("Square Inches", "in²", "Unit of measure for area", 0.00064516);
UnitArea.squareFeet = new UnitArea("Square Feet", "ft²", "Unit of measure for area", 0.092903);
UnitArea.squareYards = new UnitArea("Square Yards", "yd²", "Unit of measure for area", 0.836127);
UnitArea.squareMiles = new UnitArea("Square Miles", "mi²", "Unit of measure for area", 2.59e6);
UnitArea.acres = new UnitArea("Acres", "ac", "Unit of measure for area", 4046.86);
UnitArea.ares = new UnitArea("Ares", "a", "Unit of measure for area", 100);
UnitArea.hectares = new UnitArea("Hectares", "ha", "Unit of measure for area", 10000);
//# sourceMappingURL=UnitArea.js.map