// src/units/UnitConcentrationMass.ts
import { Unit } from "./Unit";

export class UnitConcentrationMass extends Unit {
    static gramsPerLiter = new UnitConcentrationMass(
        "Grams Per Liter", 
        "g/L", 
        "Unit of measure for concentration of mass", 
        1.0
    );
    static milligramsPerDeciliter = new UnitConcentrationMass(
        "Milligrams Per Deciliter", 
        "mg/dL", 
        "Unit of measure for concentration of mass", 
        0.01
    );
    static millimolesPerLiter = (gramsPerMole: number) => 
        new UnitConcentrationMass(
            "Millimoles Per Liter", 
            "mmol/L", 
            "Unit of measure for concentration of mass", 
            gramsPerMole / 1000 // Correct conversion factor
        );

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}