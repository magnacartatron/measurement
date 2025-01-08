// src/units/UnitLength.ts
import { Unit } from "./Unit";

export class UnitLength extends Unit {
    static meters = new UnitLength("Meters", "m", "Base unit of measure for length", 1);
    static kilometers = new UnitLength("Kilometers", "km", "1000 meters", 1000);
    static centimeters = new UnitLength("Centimeters", "cm", "0.01 meters", 0.01);
    static millimeters = new UnitLength("Millimeters", "mm", "0.001 meters", 0.001);
    static micrometers = new UnitLength("Micrometers", "µm", "0.000001 meters", 0.000001);
    static nanometers = new UnitLength("Nanometers", "nm", "1e-9 meters", 1e-9);
    static picometers = new UnitLength("Picometers", "pm", "1e-12 meters", 1e-12);
    static inches = new UnitLength("Inches", "in", "0.0254 meters", 0.0254);
    static feet = new UnitLength("Feet", "ft", "0.3048 meters", 0.3048);
    static yards = new UnitLength("Yards", "yd", "0.9144 meters", 0.9144);
    static miles = new UnitLength("Miles", "mi", "1609.34 meters", 1609.34);
    static nauticalMiles = new UnitLength("Nautical Miles", "NM", "1852 meters", 1852);
    static lightYears = new UnitLength("Light Years", "ly", "9.461e+15 meters", 9.461e+15);
    static astronomicalUnits = new UnitLength("Astronomical Units", "au", "1.496e+11 meters", 1.496e+11);
    static parsecs = new UnitLength("Parsecs", "pc", "3.086e+16 meters", 3.086e+16);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}