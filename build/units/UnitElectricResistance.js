"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitElectricResistance = void 0;
// src/units/UnitElectricResistance.ts
const Unit_1 = require("./Unit");
class UnitElectricResistance extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitElectricResistance = UnitElectricResistance;
UnitElectricResistance.megaohms = new UnitElectricResistance("Megaohms", "MΩ", "Unit of measure for very large electric resistance", 1000000);
UnitElectricResistance.kiloohms = new UnitElectricResistance("Kiloohms", "kΩ", "Unit of measure for large electric resistance", 1000);
UnitElectricResistance.ohms = new UnitElectricResistance("Ohms", "Ω", "Base unit of measure for electric resistance", 1.0);
UnitElectricResistance.milliohms = new UnitElectricResistance("Milliohms", "mΩ", "Unit of measure for small electric resistance", 0.001);
UnitElectricResistance.microohms = new UnitElectricResistance("Microohms", "µΩ", "Unit of measure for very small electric resistance", 0.000001);
//# sourceMappingURL=UnitElectricResistance.js.map