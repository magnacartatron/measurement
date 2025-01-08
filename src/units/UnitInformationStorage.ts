// src/units/UnitInformationStorage.ts
import { Unit } from "./Unit";

export class UnitInformationStorage extends Unit {
    // Decimal units
    static bits = new UnitInformationStorage("Bits", "b", "Base unit of information", 1);
    static kilobits = new UnitInformationStorage("Kilobits", "kb", "1000 bits", 1000);
    static megabits = new UnitInformationStorage("Megabits", "Mb", "1000 kilobits", 1e6);
    static gigabits = new UnitInformationStorage("Gigabits", "Gb", "1000 megabits", 1e9);
    static terabits = new UnitInformationStorage("Terabits", "Tb", "1000 gigabits", 1e12);
    static petabits = new UnitInformationStorage("Petabits", "Pb", "1000 terabits", 1e15);
    static exabits = new UnitInformationStorage("Exabits", "Eb", "1000 petabits", 1e18);
    static zettabits = new UnitInformationStorage("Zettabits", "Zb", "1000 exabits", 1e21);
    static yottabits = new UnitInformationStorage("Yottabits", "Yb", "1000 zettabits", 1e24);

    // Binary units
    static kibibits = new UnitInformationStorage("Kibibits", "Kib", "1024 bits", 1024);
    static mebibits = new UnitInformationStorage("Mebibits", "Mib", "1024^2 bits", 1048576);
    static gibibits = new UnitInformationStorage("Gibibits", "Gib", "1024 mebibits", 1024**3);
    static tebibits = new UnitInformationStorage("Tebibits", "Tib", "1024 gibibits", 1024**4);
    static pebibits = new UnitInformationStorage("Pebibits", "Pib", "1024 tebibits", 1024**5);
    static exbibits = new UnitInformationStorage("Exbibits", "Eib", "1024 pebibits", 1024**6);
    static zebibits = new UnitInformationStorage("Zebibits", "Zib", "1024 exbibits", 1024**7);
    static yobibits = new UnitInformationStorage("Yobibits", "Yib", "1024 zebibits", 1024**8);

    constructor(
        name: string,
        symbol: string,
        description: string,
        baseUnitConversionFactor: number
    ) {
        super(name, symbol, description, baseUnitConversionFactor);
    }
}