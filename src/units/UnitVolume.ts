// src/units/UnitVolume.ts
import { Unit } from "./Unit";

export class UnitVolume extends Unit {
    static liters = new UnitVolume("Liters", "L", "Base unit of measure for volume", 1);
    static megaliters = new UnitVolume("Megaliters", "ML", "1000000 liters", 1e6);
    static kiloliters = new UnitVolume("Kiloliters", "kL", "1000 liters", 1000);
    static deciliters = new UnitVolume("Deciliters", "dL", "0.1 liters", 0.1);
    static centiliters = new UnitVolume("Centiliters", "cL", "0.01 liters", 0.01);
    static milliliters = new UnitVolume("Milliliters", "mL", "0.001 liters", 0.001);
    static cubicKilometers = new UnitVolume("Cubic Kilometers", "km³", "1e12 liters", 1e12);
    static cubicMeters = new UnitVolume("Cubic Meters", "m³", "1000 liters", 1000);
    static cubicDecimeters = new UnitVolume("Cubic Decimeters", "dm³", "1 liter", 1);
    static cubicMillimeters = new UnitVolume("Cubic Millimeters", "mm³", "0.000001 liters", 0.000001);
    static cubicInches = new UnitVolume("Cubic Inches", "in³", "0.0163871 liters", 0.0163871);
    static cubicFeet = new UnitVolume("Cubic Feet", "ft³", "28.3168 liters", 28.3168);
    static cubicYards = new UnitVolume("Cubic Yards", "yd³", "764.555 liters", 764.555);
    static cubicMiles = new UnitVolume("Cubic Miles", "mi³", "4.168e+12 liters", 4.168e+12);
    static acreFeet = new UnitVolume("Acre Feet", "af", "1.233e+6 liters", 1.233e+6);
    static bushels = new UnitVolume("Bushels", "bsh", "35.2391 liters", 35.2391);
    static teaspoons = new UnitVolume("Teaspoons", "tsp", "0.00492892 liters", 0.00492892);
    static tablespoons = new UnitVolume("Tablespoons", "tbsp", "0.0147868 liters", 0.0147868);
    static fluidOunces = new UnitVolume("Fluid Ounces", "fl oz", "0.0295735 liters", 0.0295735);
    static cups = new UnitVolume("Cups", "cup", "0.24 liters", 0.24);
    static pints = new UnitVolume("Pints", "pt", "0.473176 liters", 0.473176);
    static quarts = new UnitVolume("Quarts", "qt", "0.946353 liters", 0.946353);
    static gallons = new UnitVolume("Gallons", "gal", "3.78541 liters", 3.78541);
    static imperialTeaspoons = new UnitVolume("Imperial Teaspoons", "tsp", "0.00591939 liters", 0.00591939);
    static imperialTablespoons = new UnitVolume("Imperial Tablespoons", "tbsp", "0.0177582 liters", 0.0177582);
    static imperialFluidOunces = new UnitVolume("Imperial Fluid Ounces", "fl oz", "0.0284131 liters", 0.0284131);
    static imperialPints = new UnitVolume("Imperial Pints", "pt", "0.568261 liters", 0.568261);
    static imperialQuarts = new UnitVolume("Imperial Quarts", "qt", "1.13652 liters", 1.13652);
    static imperialGallons = new UnitVolume("Imperial Gallons", "gal", "4.54609 liters", 4.54609);
    static metricCups = new UnitVolume("Metric Cups", "metric cup", "0.25 liters", 0.25);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}