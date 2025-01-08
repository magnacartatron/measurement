import { Measurement } from '../src/Measurement';
import { UnitLength } from '../src/units/UnitLength';
import { UnitMass } from '../src/units/UnitMass';

describe('UnitMass', () => {
    describe('Static Properties', () => {
        it('should have all mass units correctly defined', () => {
            const units = [
                { unit: UnitMass.kilograms, name: "Kilograms", symbol: "kg", factor: 1.0 },
                { unit: UnitMass.grams, name: "Grams", symbol: "g", factor: 0.001 },
                { unit: UnitMass.milligrams, name: "Milligrams", symbol: "mg", factor: 0.000001 },
                { unit: UnitMass.micrograms, name: "Micrograms", symbol: "µg", factor: 1e-9 },
                { unit: UnitMass.nanograms, name: "Nanograms", symbol: "ng", factor: 1e-12 },
                { unit: UnitMass.picograms, name: "Picograms", symbol: "pg", factor: 1e-15 },
                { unit: UnitMass.ounces, name: "Ounces", symbol: "oz", factor: 0.0283495 },
                { unit: UnitMass.pounds, name: "Pounds", symbol: "lb", factor: 0.453592 },
                { unit: UnitMass.stones, name: "Stones", symbol: "st", factor: 6.35029 },
                { unit: UnitMass.metricTons, name: "Metric Tons", symbol: "t", factor: 1000 },
                { unit: UnitMass.shortTons, name: "Short Tons", symbol: "ton", factor: 907.185 },
                { unit: UnitMass.carats, name: "Carats", symbol: "ct", factor: 0.0002 },
                { unit: UnitMass.ouncesTroy, name: "Ounces Troy", symbol: "oz t", factor: 0.03110348 },
                { unit: UnitMass.slugs, name: "Slugs", symbol: "slug", factor: 14.5939 }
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
        it('should correctly convert kilograms to pounds', () => {
            const measurement = new Measurement(1, UnitMass.kilograms);
            const converted = measurement.converted(UnitMass.pounds);
            expect(converted.value).toBeCloseTo(2.20462, 5);
            expect(converted.unit).toBe(UnitMass.pounds);
        });

        it('should correctly convert pounds to ounces', () => {
            const measurement = new Measurement(1, UnitMass.pounds);
            const converted = measurement.converted(UnitMass.ounces);
            expect(converted.value).toBeCloseTo(16, 5);
            expect(converted.unit).toBe(UnitMass.ounces);
        });
    });

    describe('Measurement Interaction', () => {
        it('should add two mass measurements correctly', () => {
            const mass1 = new Measurement(500, UnitMass.grams);
            const mass2 = new Measurement(0.5, UnitMass.kilograms);
            const result = mass1.add(mass2.converted(UnitMass.grams));
            expect(result.value).toBe(1000);
            expect(result.unit).toBe(UnitMass.grams);
        });

        it('should subtract two mass measurements correctly', () => {
            const mass1 = new Measurement(2, UnitMass.kilograms);
            const mass2 = new Measurement(500, UnitMass.grams);
            const result = mass1.subtract(mass2.converted(UnitMass.kilograms));
            expect(result.value).toBe(1.5);
            expect(result.unit).toBe(UnitMass.kilograms);
        });
    });

    describe('Error Handling', () => {
        it('should throw an error when attempting to convert mass to an incompatible unit', () => {
            const mass = new Measurement(1, UnitMass.kilograms);
            expect(() => {
                // Assuming UnitLength is incompatible with UnitMass
                mass.converted(UnitLength.feet);
            }).toThrow();
        });
    });
});