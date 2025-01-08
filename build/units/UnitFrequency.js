"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UnitFrequency = void 0;
// src/units/UnitFrequency.ts
const Unit_1 = require("./Unit");
class UnitFrequency extends Unit_1.Unit {
    constructor(name, symbol, description, baseUnitConversionFactor) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}
exports.UnitFrequency = UnitFrequency;
UnitFrequency.terahertz = new UnitFrequency("Terahertz", "THz", "Unit of measure for extremely high frequency", 1e12);
UnitFrequency.gigahertz = new UnitFrequency("Gigahertz", "GHz", "Unit of measure for very high frequency", 1e9);
UnitFrequency.megahertz = new UnitFrequency("Megahertz", "MHz", "Unit of measure for high frequency", 1e6);
UnitFrequency.kilohertz = new UnitFrequency("Kilohertz", "kHz", "Unit of measure for moderate frequency", 1e3);
UnitFrequency.hertz = new UnitFrequency("Hertz", "Hz", "Base unit of measure for frequency", 1);
UnitFrequency.millihertz = new UnitFrequency("Millihertz", "mHz", "Unit of measure for low frequency", 0.001);
UnitFrequency.microhertz = new UnitFrequency("Microhertz", "µHz", "Unit of measure for very low frequency", 0.000001);
UnitFrequency.nanohertz = new UnitFrequency("Nanohertz", "nHz", "Unit of measure for extremely low frequency", 1e-9);
//# sourceMappingURL=UnitFrequency.js.map