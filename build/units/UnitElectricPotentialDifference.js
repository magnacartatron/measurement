"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitElectricPotentialDifference = void 0;
// src/units/UnitElectricPotentialDifference.ts
const Unit_1 = require("./Unit");
class UnitElectricPotentialDifference extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitElectricPotentialDifference = UnitElectricPotentialDifference;
UnitElectricPotentialDifference.megavolts = new UnitElectricPotentialDifference("Megavolts", "MV", "Unit of measure for very large electric potential difference", 1000000.0);
UnitElectricPotentialDifference.kilovolts = new UnitElectricPotentialDifference("Kilovolts", "kV", "Unit of measure for large electric potential difference", 1000.0);
UnitElectricPotentialDifference.volts = new UnitElectricPotentialDifference("Volts", "V", "Base unit of measure for electric potential difference", 1.0);
UnitElectricPotentialDifference.millivolts = new UnitElectricPotentialDifference("Millivolts", "mV", "Unit of measure for small electric potential difference", 0.001);
UnitElectricPotentialDifference.microvolts = new UnitElectricPotentialDifference("Microvolts", "µV", "Unit of measure for very small electric potential difference", 0.000001);
//# sourceMappingURL=UnitElectricPotentialDifference.js.map