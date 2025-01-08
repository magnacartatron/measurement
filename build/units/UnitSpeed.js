"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitSpeed = void 0;
// src/units/UnitSpeed.ts
const Unit_1 = require("./Unit");
class UnitSpeed extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitSpeed = UnitSpeed;
UnitSpeed.metersPerSecond = new UnitSpeed("Meters Per Second", "m/s", "Base unit of measure for speed", 1.0);
UnitSpeed.kilometersPerHour = new UnitSpeed("Kilometers Per Hour", "km/h", "0.2777777778 meters per second", 0.2777777778);
UnitSpeed.milesPerHour = new UnitSpeed("Miles Per Hour", "mph", "0.44704 meters per second", 0.44704);
UnitSpeed.knots = new UnitSpeed("Knots", "kn", "0.5144444444 meters per second", 0.5144444444);
//# sourceMappingURL=UnitSpeed.js.map