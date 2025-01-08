import { Measurement } from '../src/Measurement';
import { UnitLength } from '../src/units/UnitLength';
import { UnitPower } from '../src/units/UnitPower';

describe('UnitPower', () => {
    describe('Static Properties', () => {
        it('should have all power units correctly defined', () => {
            const units = [
                { unit: UnitPower.watts, name: "Watts", symbol: "W", factor: 1 },
                { unit: UnitPower.milliwatts, name: "Milliwatts", symbol: "mW", factor: 0.001 },
                { unit: UnitPower.microwatts, name: "Microwatts", symbol: "µW", factor: 0.000001 },
                { unit: UnitPower.nanowatts, name: "Nanowatts", symbol: "nW", factor: 1e-9 },
                { unit: UnitPower.picowatts, name: "Picowatts", symbol: "pW", factor: 1e-12 },
                { unit: UnitPower.femtowatts, name: "Femtowatts", symbol: "fW", factor: 1e-15 },
                { unit: UnitPower.kilowatts, name: "Kilowatts", symbol: "kW", factor: 1000 },
                { unit: UnitPower.megawatts, name: "Megawatts", symbol: "MW", factor: 1000000 },
                { unit: UnitPower.gigawatts, name: "Gigawatts", symbol: "GW", factor: 1e9 },
                { unit: UnitPower.terawatts, name: "Terawatts", symbol: "TW", factor: 1e12 },
                { unit: UnitPower.horsepower, name: "Horsepower", symbol: "hp", factor: 745.7 }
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
        const testCases = [
            { from: UnitPower.watts, to: UnitPower.kilowatts, input: 1000, expected: 1 },
            { from: UnitPower.kilowatts, to: UnitPower.watts, input: 1, expected: 1000 },
            { from: UnitPower.megawatts, to: UnitPower.gigawatts, input: 1000, expected: 1 },
            // Add more complex conversions, especially involving small and very large units
        ];

        testCases.forEach(({ from, to, input, expected }) => {
            it(`should correctly convert ${input} ${from.name} to ${expected} ${to.name}`, () => {
                const measurement = new Measurement(input, from);
                const converted = measurement.converted(to);
                expect(converted.value).toBeCloseTo(expected, 5);
            });
        });
    });

    describe('Measurement Interaction', () => {
        it('should correctly add two power measurements', () => {
            const power1 = new Measurement(500, UnitPower.kilowatts);
            const power2 = new Measurement(0.5, UnitPower.megawatts);
            const result = power1.add(power2.converted(UnitPower.kilowatts));
            expect(result.value).toBe(1000);
            expect(result.unit).toBe(UnitPower.kilowatts);
        });

        it('should correctly subtract two power measurements', () => {
            const power1 = new Measurement(2, UnitPower.megawatts);
            const power2 = new Measurement(500, UnitPower.kilowatts);
            const result = power1.subtract(power2.converted(UnitPower.megawatts));
            expect(result.value).toBe(1.5);
            expect(result.unit).toBe(UnitPower.megawatts);
        });
    });

    describe('Error Handling', () => {
        it('should throw an error when attempting to convert power to an incompatible unit', () => {
            const power = new Measurement(1, UnitPower.watts);
            expect(() => {
                // Assuming UnitLength is incompatible with UnitPower
                power.converted(UnitLength.feet);
            }).toThrowError();
        });
    });

    describe('Edge Cases', () => {
        it('should handle conversions involving extremely small values', () => {
            const power = new Measurement(1, UnitPower.femtowatts);
            const converted = power.converted(UnitPower.watts);
            expect(converted.value).toBe(1e-15);
        });

        it('should handle conversions involving extremely large values', () => {
            const power = new Measurement(1, UnitPower.terawatts);
            const converted = power.converted(UnitPower.watts);
            expect(converted.value).toBe(1e12);
        });
    });
});