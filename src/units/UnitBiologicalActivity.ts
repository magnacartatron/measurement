import { Unit } from "./Unit";

export class UnitBiologicalActivity extends Unit {
    static internationalUnit = new UnitBiologicalActivity("International Unit", "IU", "Unit of measure for biological activity", 1.0);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}