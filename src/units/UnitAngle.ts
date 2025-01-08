// src/units/UnitAngle.ts
import { Unit } from "./Unit";

export class UnitAngle extends Unit {
    static degrees = new UnitAngle("Degrees", "°", "Unit of measure for planar angle", 1.0);
    static arcMinutes = new UnitAngle("Arc Minutes", "ʹ", "1/60 of a degree", 1 / 60); // Increased precision
    static arcSeconds = new UnitAngle("Arc Seconds", "ʺ", "1/3600 of a degree", 1 / 3600); // Increased precision
    static radians = new UnitAngle(
        "Radians",
        "rad",
        "Angle subtended by an arc equal in length to the radius of a circle",
        180 / Math.PI // More precise conversion factor
    );
    static gradians = new UnitAngle("Gradians", "grad", "1/400 of a revolution", 0.9);
    static revolutions = new UnitAngle("Revolutions", "rev", "360 degrees", 360.0);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}