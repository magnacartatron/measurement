"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitConcentrationMass = void 0;
// src/units/UnitConcentrationMass.ts
const Unit_1 = require("./Unit");
class UnitConcentrationMass extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitConcentrationMass = UnitConcentrationMass;
UnitConcentrationMass.gramsPerLiter = new UnitConcentrationMass("Grams Per Liter", "g/L", "Unit of measure for concentration of mass", 1.0);
UnitConcentrationMass.milligramsPerDeciliter = new UnitConcentrationMass("Milligrams Per Deciliter", "mg/dL", "Unit of measure for concentration of mass", 0.01);
UnitConcentrationMass.millimolesPerLiter = (gramsPerMole) => new UnitConcentrationMass("Millimoles Per Liter", "mmol/L", "Unit of measure for concentration of mass", gramsPerMole / 1000 // Correct conversion factor
);
//# sourceMappingURL=UnitConcentrationMass.js.map