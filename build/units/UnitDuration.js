"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitDuration = void 0;
// src/units/UnitDuration.ts
const Unit_1 = require("./Unit");
class UnitDuration extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitDuration = UnitDuration;
UnitDuration.seconds = new UnitDuration("Seconds", "sec", "Unit of measure for duration", 1.0);
UnitDuration.minutes = new UnitDuration("Minutes", "min", "Unit of measure for duration", 60);
UnitDuration.hours = new UnitDuration("Hours", "hr", "Unit of measure for duration", 3600);
//# sourceMappingURL=UnitDuration.js.map