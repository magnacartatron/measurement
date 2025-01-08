import { Unit } from "./Unit";
export declare class UnitTemperature extends Unit {
    coefficient: number;
    constant: number;
    baseUnitConversionFactor: number;
    static kelvin: UnitTemperature;
    static celsius: UnitTemperature;
    static fahrenheit: UnitTemperature;
    constructor(name: string, symbol: string, description: string, coefficient: number, constant: number, baseUnitConversionFactor: number);
    convert(value: number, toUnit: UnitTemperature): number;
}
//# sourceMappingURL=UnitTemperature.d.ts.map