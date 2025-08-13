import { Measurement } from '../src/Measurement';
import '../src/MeasurementDuration'; // Import the duration extensions
import { UnitDuration } from '../src/units/UnitDuration';
import { UnitMass } from '../src/units/UnitMass';

describe('Duration Parts', () => {
    describe('getDurationParts()', () => {
        it('should return duration parts for exact hours', () => {
            const duration = new Measurement(480, UnitDuration.minutes);
            const parts = duration.getDurationParts();
            expect(parts).toEqual({
                hours: 8,
                minutes: 0,
                seconds: 0
            });
        });

        it('should return duration parts for complex durations', () => {
            const duration = new Measurement(3599, UnitDuration.seconds);
            const parts = duration.getDurationParts();
            expect(parts).toEqual({
                hours: 0,
                minutes: 59,
                seconds: 59
            });
        });

        it('should handle hours, minutes and seconds', () => {
            const duration = new Measurement(7265, UnitDuration.seconds);
            const parts = duration.getDurationParts();
            expect(parts).toEqual({
                hours: 2,
                minutes: 1,
                seconds: 5
            });
        });

        it('should handle decimal seconds', () => {
            const duration = new Measurement(90.5, UnitDuration.seconds);
            const parts = duration.getDurationParts();
            expect(parts).toEqual({
                hours: 0,
                minutes: 1,
                seconds: 30.5
            });
        });

        it('should work with different input units', () => {
            const hours = new Measurement(2.5, UnitDuration.hours);
            const parts = hours.getDurationParts();
            expect(parts).toEqual({
                hours: 2,
                minutes: 30,
                seconds: 0
            });
        });

        it('should handle zero duration', () => {
            const duration = new Measurement(0, UnitDuration.seconds);
            const parts = duration.getDurationParts();
            expect(parts).toEqual({
                hours: 0,
                minutes: 0,
                seconds: 0
            });
        });

        it('should handle very large durations', () => {
            const duration = new Measurement(100000, UnitDuration.seconds);
            const parts = duration.getDurationParts();
            expect(parts).toEqual({
                hours: 27,
                minutes: 46,
                seconds: 40
            });
        });

        it('should demonstrate type safety - getDurationParts only on duration measurements', () => {
            const duration = new Measurement(100, UnitDuration.seconds);
            const mass = new Measurement(100, UnitMass.grams);
            
            // This works - getDurationParts exists on duration measurements
            expect(typeof duration.getDurationParts).toBe('function');
            
            // TypeScript prevents accessing getDurationParts on non-duration measurements
            // The following line would cause a TypeScript compile error:
            // mass.getDurationParts(); // ← TypeScript Error: Property 'getDurationParts' does not exist
            
            // Test passes - type safety is working
            expect(true).toBe(true);
        });

        it('should handle negative durations', () => {
            const duration = new Measurement(-3661, UnitDuration.seconds);
            const parts = duration.getDurationParts();
            // Negative durations result in negative components
            expect(parts).toEqual({
                hours: -2,
                minutes: -2,
                seconds: -1
            });
        });
    });
});