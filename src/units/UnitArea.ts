// src/units/UnitArea.ts
import { Unit } from "./Unit";

export class UnitArea extends Unit {
    static squareMegameters = new UnitArea("Square Megameters", "Mm²", "Unit of measure for area", 1e12);
    static squareKilometers = new UnitArea("Square Kilometers", "km²", "Unit of measure for area", 1e6);
    static squareMeters = new UnitArea("Square Meters", "m²", "Unit of measure for area", 1.0);
    static squareCentimeters = new UnitArea("Square Centimeters", "cm²", "Unit of measure for area", 0.0001);
    static squareMillimeters = new UnitArea("Square Millimeters", "mm²", "Unit of measure for area", 0.000001);
    static squareMicrometers = new UnitArea("Square Micrometers", "µm²", "Unit of measure for area", 1e-12);
    static squareNanometers = new UnitArea("Square Nanometers", "nm²", "Unit of measure for area", 1e-18);
    static squareInches = new UnitArea("Square Inches", "in²", "Unit of measure for area", 0.00064516);
    static squareFeet = new UnitArea("Square Feet", "ft²", "Unit of measure for area", 0.092903);
    static squareYards = new UnitArea("Square Yards", "yd²", "Unit of measure for area", 0.836127);
    static squareMiles = new UnitArea("Square Miles", "mi²", "Unit of measure for area", 2.59e6);
    static acres = new UnitArea("Acres", "ac", "Unit of measure for area", 4046.86);
    static ares = new UnitArea("Ares", "a", "Unit of measure for area", 100);
    static hectares = new UnitArea("Hectares", "ha", "Unit of measure for area", 10000);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}