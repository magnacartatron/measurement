"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitAcceleration = void 0;
// src/units/UnitAcceleration.ts
const Unit_1 = require("./Unit");
class UnitAcceleration extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitAcceleration = UnitAcceleration;
UnitAcceleration.metersPerSecondSquared = new UnitAcceleration("Meters Per Second Squared", "m/s²", "Unit of measure for acceleration", 1.0);
UnitAcceleration.gravity = new UnitAcceleration("Gravity", "g", "Acceleration due to Earth's gravity", 9.81);
//# sourceMappingURL=UnitAcceleration.js.map