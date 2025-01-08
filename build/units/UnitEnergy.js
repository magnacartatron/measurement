"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitEnergy = void 0;
// src/units/UnitEnergy.ts
const Unit_1 = require("./Unit");
class UnitEnergy extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitEnergy = UnitEnergy;
UnitEnergy.kilojoules = new UnitEnergy("Kilojoules", "kJ", "Unit of measure for energy", 1000.0);
UnitEnergy.joules = new UnitEnergy("Joules", "J", "Unit of measure for energy", 1.0);
UnitEnergy.kilocalories = new UnitEnergy("Kilocalories", "kCal", "Unit of measure for energy", 4184.0);
UnitEnergy.calories = new UnitEnergy("Calories", "cal", "Unit of measure for energy", 4.184);
UnitEnergy.kilowattHours = new UnitEnergy("Kilowatt Hours", "kWh", "Unit of measure for energy", 3600000.0);
//# sourceMappingURL=UnitEnergy.js.map