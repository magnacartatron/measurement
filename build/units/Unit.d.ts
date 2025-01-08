export interface IUnit {
    symbol: string;
    description: string;
    baseUnitConversionFactor: number;
}
export declare class Unit implements IUnit {
    name: string;
    symbol: string;
    description: string;
    baseUnitConversionFactor: number;
    constructor(name: string, symbol: string, description: string, baseUnitConversionFactor: number);
}
//# sourceMappingURL=Unit.d.ts.map