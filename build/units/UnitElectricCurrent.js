"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitElectricCurrent = void 0;
// src/units/UnitElectricCurrent.ts
const Unit_1 = require("./Unit");
class UnitElectricCurrent extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitElectricCurrent = UnitElectricCurrent;
UnitElectricCurrent.megaamperes = new UnitElectricCurrent("Megaamperes", "MA", "Unit of measure for very large electric current", 1000000.0);
UnitElectricCurrent.kiloamperes = new UnitElectricCurrent("Kiloamperes", "kA", "Unit of measure for large electric current", 1000.0);
UnitElectricCurrent.amperes = new UnitElectricCurrent("Amperes", "A", "Base unit of measure for electric current", 1.0);
UnitElectricCurrent.milliamperes = new UnitElectricCurrent("Milliamperes", "mA", "Unit of measure for small electric current", 0.001);
UnitElectricCurrent.microamperes = new UnitElectricCurrent("Microamperes", "µA", "Unit of measure for very small electric current", 0.000001);
//# sourceMappingURL=UnitElectricCurrent.js.map