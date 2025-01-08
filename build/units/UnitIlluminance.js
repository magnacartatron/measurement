"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitIlluminance = void 0;
// src/units/UnitIlluminance.ts
const Unit_1 = require("./Unit");
class UnitIlluminance extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitIlluminance = UnitIlluminance;
UnitIlluminance.lux = new UnitIlluminance("Lux", "lx", "Unit of measure for illuminance", 1.0);
//# sourceMappingURL=UnitIlluminance.js.map