import { Measurement } from '../src/Measurement';
import { UnitEnergy } from '../src/units/UnitEnergy';
import { UnitLength } from '../src/units/UnitLength';
import { UnitMass } from '../src/units/UnitMass';
import { UnitVolume } from '../src/units/UnitVolume';

// A conversion is a multiplication by a ratio of two factors, and in floating point that leaves
// noise in the last digit: 0.27 g used to come out as 270.00000000000006 mg. A caller that then
// asks "is this at or under 270?" gets the wrong answer. Conversions drop that noise.
describe('Conversion precision', () => {
    it('converts grams to whole milligrams without noise in the last digit', () => {
        for (const [grams, milligrams] of [[0.27, 270], [0.001, 1], [0.003, 3], [0.45, 450], [0.9, 900], [1.8, 1800], [2.7, 2700], [0.853, 853]]) {
            expect(new Measurement(grams, UnitMass.grams).converted(UnitMass.milligrams).value).toBe(milligrams);
        }
    });

    it('converts every thousandth of a gram up to five grams to the same whole number of milligrams', () => {
        for (let milligrams = 1; milligrams <= 5000; milligrams++) {
            expect(new Measurement(milligrams / 1000, UnitMass.grams).converted(UnitMass.milligrams).value).toBe(milligrams);
        }
    });

    it('converts milligrams and micrograms back to grams without noise', () => {
        expect(new Measurement(270, UnitMass.milligrams).converted(UnitMass.grams).value).toBe(0.27);
        expect(new Measurement(853, UnitMass.milligrams).converted(UnitMass.grams).value).toBe(0.853);
        expect(new Measurement(500, UnitMass.micrograms).converted(UnitMass.milligrams).value).toBe(0.5);
    });

    it('keeps values that are already exact', () => {
        expect(new Measurement(36, UnitMass.milligrams).converted(UnitMass.milligrams).value).toBe(36);
        expect(new Measurement(1, UnitMass.kilograms).converted(UnitMass.grams).value).toBe(1000);
        expect(new Measurement(153, UnitEnergy.kilocalories).converted(UnitEnergy.kilojoules).value).toBe(640.152);
        expect(new Measurement(1, UnitLength.inches).converted(UnitLength.centimeters).value).toBe(2.54);
        expect(new Measurement(250, UnitVolume.milliliters).converted(UnitVolume.liters).value).toBe(0.25);
    });

    it('keeps the significant digits of very large and very small values', () => {
        expect(new Measurement(123456789.123456, UnitMass.kilograms).converted(UnitMass.grams).value).toBe(123456789123.456);
        expect(new Measurement(0.000000123456789, UnitMass.grams).converted(UnitMass.milligrams).value).toBe(0.000123456789);
    });

    it('leaves exact values alone, however many digits they need', () => {
        // 2^50 bits in a pebibit: sixteen digits, and exact.
        expect(Math.pow(2, 50)).toBe(1125899906842624);
        expect(new Measurement(1125899906842624, UnitMass.grams).converted(UnitMass.grams).value).toBe(1125899906842624);
        // A value this large with a fraction is exact too, and is not to be rounded to fifteen digits.
        expect(new Measurement(1125899906842624.25, UnitMass.grams).converted(UnitMass.grams).value).toBe(1125899906842624.25);
        expect(new Measurement(9007199254740991, UnitMass.grams).converted(UnitMass.grams).value).toBe(9007199254740991);
    });

    it('passes through zero, negatives and values that are not finite', () => {
        expect(new Measurement(0, UnitMass.grams).converted(UnitMass.milligrams).value).toBe(0);
        expect(new Measurement(-0.27, UnitMass.grams).converted(UnitMass.milligrams).value).toBe(-270);
        expect(new Measurement(NaN, UnitMass.grams).converted(UnitMass.milligrams).value).toBeNaN();
        expect(new Measurement(Infinity, UnitMass.grams).converted(UnitMass.milligrams).value).toBe(Infinity);
    });
});
