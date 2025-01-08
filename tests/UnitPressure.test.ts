import { Measurement } from '../src/Measurement';
import { UnitLength } from '../src/units/UnitLength';
import { UnitPressure } from '../src/units/UnitPressure';

describe('UnitPressure', () => {
    describe('Static Properties', () => {
        it('should have all pressure units correctly defined', () => {
            const units = [
                { unit: UnitPressure.newtonsPerMetersSquared, name: "Newtons Per Meter Squared", symbol: "N/m²", factor: 1 },
                { unit: UnitPressure.gigapascals, name: "Gigapascals", symbol: "GPa", factor: 1e9 },
                { unit: UnitPressure.megapascals, name: "Megapascals", symbol: "MPa", factor: 1e6 },
                { unit: UnitPressure.kilopascals, name: "Kilopascals", symbol: "kPa", factor: 1000 },
                { unit: UnitPressure.hectopascals, name: "Hectopascals", symbol: "hPa", factor: 100 },
                { unit: UnitPressure.bars, name: "Bars", symbol: "bar", factor: 100000 },
                { unit: UnitPressure.millibars, name: "Millibars", symbol: "mbar", factor: 100 },
                { unit: UnitPressure.millimetersOfMercury, name: "Millimeters of Mercury", symbol: "mmHg", factor: 133.322 },
                { unit: UnitPressure.inchesOfMercury, name: "Inches of Mercury", symbol: "inHg", factor: 3386.39 },
                { unit: UnitPressure.poundsForcePerSquareInch, name: "Pounds Per Square Inch", symbol: "psi", factor: 6894.76 }
            ];

            units.forEach(({ unit, name, symbol, factor }) => {
                expect(unit).toBeDefined();
                expect(unit.name).toBe(name);
                expect(unit.symbol).toBe(symbol);
                expect(unit.baseUnitConversionFactor).toBe(factor);
            });
        });
    });

    describe('Conversion Logic', () => {
        it('should correctly convert bars to kilopascals', () => {
            const measurement = new Measurement(1, UnitPressure.bars);
            const converted = measurement.converted(UnitPressure.kilopascals);
            expect(converted.value).toBeCloseTo(100, 5);
        });

        it('should correctly convert psi to bars', () => {
            const measurement = new Measurement(1, UnitPressure.poundsForcePerSquareInch);
            const converted = measurement.converted(UnitPressure.bars);
            expect(converted.value).toBeCloseTo(0.06895, 5);
        });
    });

    describe('Measurement Interaction', () => {
        it('should correctly add two pressure measurements', () => {
            const pressure1 = new Measurement(1, UnitPressure.bars);
            const pressure2 = new Measurement(100, UnitPressure.kilopascals);
            const result = pressure1.add(pressure2.converted(UnitPressure.bars));
            expect(result.value).toBeCloseTo(2, 5);  // 1 bar + 100 kPa = 2 bars
            expect(result.unit).toBe(UnitPressure.bars);
        });

        it('should correctly subtract two pressure measurements', () => {
            const pressure1 = new Measurement(1, UnitPressure.bars);
            const pressure2 = new Measurement(50, UnitPressure.kilopascals);
            const result = pressure1.subtract(pressure2.converted(UnitPressure.bars));
            expect(result.value).toBeCloseTo(0.5, 5);  // 1 bar - 50 kPa = 0.5 bar
            expect(result.unit).toBe(UnitPressure.bars);
        });
    });

    describe('Error Handling and Edge Cases', () => {
        it('should throw an error for conversion between incompatible units', () => {
            const pressure = new Measurement(1, UnitPressure.bars);
            expect(() => {
                // Assuming UnitLength is incompatible
                pressure.converted(UnitLength.feet);
            }).toThrowError();
        });

        it('should handle extremely high pressure values without overflow', () => {
            const pressure = new Measurement(1e12, UnitPressure.gigapascals);
            const converted = pressure.converted(UnitPressure.newtonsPerMetersSquared);
            expect(converted.value).toBeCloseTo(1e21, 5);
        });

        it('should handle extremely low pressure values accurately', () => {
            const pressure = new Measurement(1e-6, UnitPressure.millibars);
            const converted = pressure.converted(UnitPressure.bars);
            expect(converted.value).toBeCloseTo(1e-9, 12); // Updated expected value
        });
    });
});