import { Measurement } from '../src/Measurement';
import { UnitVolume } from '../src/units/UnitVolume';

describe('Imperial Volume Units from Compact', () => {
    describe('US Customary Units (default)', () => {
        test('should use US teaspoons by default', () => {
            const data = { type: 'volume' as const, unit: 'tsp', value: 1 };
            const measurement = Measurement.fromCompact(data);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(4.92892, 4);
        });

        test('should use US tablespoons by default', () => {
            const data = { type: 'volume' as const, unit: 'tbsp', value: 1 };
            const measurement = Measurement.fromCompact(data);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(14.7868, 4);
        });

        test('should use US fluid ounces by default', () => {
            const data = { type: 'volume' as const, unit: 'fl oz', value: 1 };
            const measurement = Measurement.fromCompact(data);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(29.5735, 4);
        });

        test('should use US pints by default', () => {
            const data = { type: 'volume' as const, unit: 'pt', value: 1 };
            const measurement = Measurement.fromCompact(data);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(473.176, 3);
        });

        test('should use US quarts by default', () => {
            const data = { type: 'volume' as const, unit: 'qt', value: 1 };
            const measurement = Measurement.fromCompact(data);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(946.353, 3);
        });

        test('should use US gallons by default', () => {
            const data = { type: 'volume' as const, unit: 'gal', value: 1 };
            const measurement = Measurement.fromCompact(data);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(3785.41, 2);
        });
    });

    describe('Imperial Units (useImperial = true)', () => {
        test('should use Imperial teaspoons when specified', () => {
            const data = { type: 'volume' as const, unit: 'tsp', value: 1 };
            const measurement = Measurement.fromCompact(data, true);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(5.91939, 4);
        });

        test('should use Imperial tablespoons when specified', () => {
            const data = { type: 'volume' as const, unit: 'tbsp', value: 1 };
            const measurement = Measurement.fromCompact(data, true);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(17.7582, 4);
        });

        test('should use Imperial fluid ounces when specified', () => {
            const data = { type: 'volume' as const, unit: 'fl oz', value: 1 };
            const measurement = Measurement.fromCompact(data, true);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(28.4131, 4);
        });

        test('should use Imperial pints when specified', () => {
            const data = { type: 'volume' as const, unit: 'pt', value: 1 };
            const measurement = Measurement.fromCompact(data, true);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(568.261, 3);
        });

        test('should use Imperial quarts when specified', () => {
            const data = { type: 'volume' as const, unit: 'qt', value: 1 };
            const measurement = Measurement.fromCompact(data, true);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(1136.52, 2);
        });

        test('should use Imperial gallons when specified', () => {
            const data = { type: 'volume' as const, unit: 'gal', value: 1 };
            const measurement = Measurement.fromCompact(data, true);
            const ml = measurement.converted(UnitVolume.milliliters).value;
            expect(ml).toBeCloseTo(4546.09, 2);
        });
    });

    describe('Non-volume units should ignore imperial flag', () => {
        test('should handle mass units normally', () => {
            const data = { type: 'mass' as const, unit: 'g', value: 100 };
            const measurement1 = Measurement.fromCompact(data, false);
            const measurement2 = Measurement.fromCompact(data, true);
            expect(measurement1.value).toBe(measurement2.value);
        });

        test('should handle length units normally', () => {
            const data = { type: 'length' as const, unit: 'm', value: 10 };
            const measurement1 = Measurement.fromCompact(data, false);
            const measurement2 = Measurement.fromCompact(data, true);
            expect(measurement1.value).toBe(measurement2.value);
        });
    });
});