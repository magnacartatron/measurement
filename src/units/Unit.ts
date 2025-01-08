// src/units/Unit.ts
export interface IUnit {
    symbol: string;
    description: string;
    baseUnitConversionFactor: number;
}

export class Unit implements IUnit {
    constructor(
        public name: string,
        public symbol: string,
        public description: string,
        public baseUnitConversionFactor: number
    ) { }
}