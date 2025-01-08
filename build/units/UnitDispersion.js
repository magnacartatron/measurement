"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitDispersion = void 0;
// src/units/UnitDispersion.ts
const Unit_1 = require("./Unit");
class UnitDispersion extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitDispersion = UnitDispersion;
UnitDispersion.partsPerMillion = new UnitDispersion("Parts Per Million", "ppm", "Unit of measure for dispersion", 1.0);
//# sourceMappingURL=UnitDispersion.js.map