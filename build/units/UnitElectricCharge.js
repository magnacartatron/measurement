"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitElectricCharge = void 0;
// src/units/UnitElectricCharge.ts
const Unit_1 = require("./Unit");
class UnitElectricCharge extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitElectricCharge = UnitElectricCharge;
UnitElectricCharge.coulombs = new UnitElectricCharge("Coulombs", "C", "Unit of measure for electric charge", 1.0);
UnitElectricCharge.megaampereHours = new UnitElectricCharge("Megaampere Hours", "MAh", "Unit of measure for large-scale electric charge", 3.6e9);
UnitElectricCharge.kiloampereHours = new UnitElectricCharge("Kiloampere Hours", "kAh", "Unit of measure for large-scale electric charge", 3600000.0);
UnitElectricCharge.ampereHours = new UnitElectricCharge("Ampere Hours", "Ah", "Unit of measure for electric charge", 3600.0);
UnitElectricCharge.milliampereHours = new UnitElectricCharge("Milliampere Hours", "mAh", "Unit of measure for small-scale electric charge", 3.6);
UnitElectricCharge.microampereHours = new UnitElectricCharge("Microampere Hours", "µAh", "Unit of measure for small-scale electric charge", 0.0036);
//# sourceMappingURL=UnitElectricCharge.js.map