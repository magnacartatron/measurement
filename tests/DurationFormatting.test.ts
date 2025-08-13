import { Measurement } from '../src/Measurement';
import { UnitDuration } from '../src/units/UnitDuration';

describe('Duration Formatting', () => {
    describe('Numeric format (default)', () => {
        it('should display standard numeric format', () => {
            const duration = new Measurement(90, UnitDuration.seconds);
            expect(duration.getDurationLabel('numeric')).toBe('90 sec');
            
            const minutes = new Measurement(5.5, UnitDuration.minutes);
            expect(minutes.getDurationLabel('numeric')).toBe('5.5 min');
        });
    });

    describe('Colon format', () => {
        it('should format seconds only', () => {
            const duration = new Measurement(45, UnitDuration.seconds);
            expect(duration.getDurationLabel('colon', 's')).toBe('45');
            
            const longDuration = new Measurement(7890, UnitDuration.seconds);
            expect(longDuration.getDurationLabel('colon', 's')).toBe('7890');
        });

        it('should format minutes only', () => {
            const duration = new Measurement(90, UnitDuration.seconds);
            expect(duration.getDurationLabel('colon', 'm')).toBe('1.5');
            
            const duration2 = new Measurement(350, UnitDuration.minutes);
            expect(duration2.getDurationLabel('colon', 'm')).toBe('350');
        });

        it('should format hours only', () => {
            const duration = new Measurement(7200, UnitDuration.seconds);
            expect(duration.getDurationLabel('colon', 'h')).toBe('2');
            
            const duration2 = new Measurement(5400, UnitDuration.seconds);
            expect(duration2.getDurationLabel('colon', 'h')).toBe('1.5');
        });

        it('should format minutes and seconds', () => {
            const duration = new Measurement(90, UnitDuration.seconds);
            expect(duration.getDurationLabel('colon', 'ms')).toBe('1:30');
            
            const duration2 = new Measurement(350, UnitDuration.minutes);
            expect(duration2.getDurationLabel('colon', 'ms')).toBe('350:00');
        });

        it('should format hours and minutes', () => {
            const duration = new Measurement(350, UnitDuration.minutes);
            expect(duration.getDurationLabel('colon', 'hm')).toBe('5:50');
            
            const duration2 = new Measurement(90, UnitDuration.minutes);
            expect(duration2.getDurationLabel('colon', 'hm')).toBe('1:30');
        });

        it('should format hours, minutes and seconds', () => {
            const duration = new Measurement(7100, UnitDuration.seconds);
            expect(duration.getDurationLabel('colon', 'hms')).toBe('1:58:20');
            
            const duration2 = new Measurement(3661, UnitDuration.seconds);
            expect(duration2.getDurationLabel('colon', 'hms')).toBe('1:01:01');
        });

        it('should auto-detect format', () => {
            const seconds = new Measurement(45, UnitDuration.seconds);
            expect(seconds.getDurationLabel('colon', 'auto')).toBe('45');
            
            const minutes = new Measurement(90, UnitDuration.seconds);
            expect(minutes.getDurationLabel('colon', 'auto')).toBe('1:30');
            
            const hours = new Measurement(7200, UnitDuration.seconds);
            expect(hours.getDurationLabel('colon', 'auto')).toBe('2:00');
            
            const complex = new Measurement(7265, UnitDuration.seconds);
            expect(complex.getDurationLabel('colon', 'auto')).toBe('2:01:05');
        });
    });

    describe('Labeled format', () => {
        it('should format seconds only', () => {
            const duration = new Measurement(1, UnitDuration.seconds);
            expect(duration.getDurationLabel('labeled', 's')).toBe('1 sec');
            
            const duration2 = new Measurement(45, UnitDuration.seconds);
            expect(duration2.getDurationLabel('labeled', 's')).toBe('45 secs');
        });

        it('should format minutes only', () => {
            const duration = new Measurement(60, UnitDuration.seconds);
            expect(duration.getDurationLabel('labeled', 'm')).toBe('1 min');
            
            const duration2 = new Measurement(90, UnitDuration.seconds);
            expect(duration2.getDurationLabel('labeled', 'm')).toBe('1.5 mins');
            
            const duration3 = new Measurement(350, UnitDuration.minutes);
            expect(duration3.getDurationLabel('labeled', 'm')).toBe('350 mins');
        });

        it('should format hours only', () => {
            const duration = new Measurement(3600, UnitDuration.seconds);
            expect(duration.getDurationLabel('labeled', 'h')).toBe('1 hr');
            
            const duration2 = new Measurement(7200, UnitDuration.seconds);
            expect(duration2.getDurationLabel('labeled', 'h')).toBe('2 hrs');
            
            const duration3 = new Measurement(5400, UnitDuration.seconds);
            expect(duration3.getDurationLabel('labeled', 'h')).toBe('1.5 hrs');
        });

        it('should format minutes and seconds', () => {
            const duration = new Measurement(90, UnitDuration.seconds);
            expect(duration.getDurationLabel('labeled', 'ms')).toBe('1 min 30 secs');
            
            const duration2 = new Measurement(61, UnitDuration.seconds);
            expect(duration2.getDurationLabel('labeled', 'ms')).toBe('1 min 1 sec');
            
            const duration3 = new Measurement(120, UnitDuration.seconds);
            expect(duration3.getDurationLabel('labeled', 'ms')).toBe('2 mins');
        });

        it('should format hours and minutes', () => {
            const duration = new Measurement(350, UnitDuration.minutes);
            expect(duration.getDurationLabel('labeled', 'hm')).toBe('5 hrs 50 mins');
            
            const duration2 = new Measurement(90, UnitDuration.minutes);
            expect(duration2.getDurationLabel('labeled', 'hm')).toBe('1 hr 30 mins');
            
            const duration3 = new Measurement(60, UnitDuration.minutes);
            expect(duration3.getDurationLabel('labeled', 'hm')).toBe('1 hr');
        });

        it('should format hours, minutes and seconds', () => {
            const duration = new Measurement(7100, UnitDuration.seconds);
            expect(duration.getDurationLabel('labeled', 'hms')).toBe('1 hr 58 mins 20 secs');
            
            const duration2 = new Measurement(3661, UnitDuration.seconds);
            expect(duration2.getDurationLabel('labeled', 'hms')).toBe('1 hr 1 min 1 sec');
            
            const duration3 = new Measurement(7200, UnitDuration.seconds);
            expect(duration3.getDurationLabel('labeled', 'hms')).toBe('2 hrs 0 mins 0 secs');
        });

        it('should auto-detect format', () => {
            const seconds = new Measurement(45, UnitDuration.seconds);
            expect(seconds.getDurationLabel('labeled', 'auto')).toBe('45 secs');
            
            const minutes = new Measurement(90, UnitDuration.seconds);
            expect(minutes.getDurationLabel('labeled', 'auto')).toBe('1 min 30 secs');
            
            const hours = new Measurement(7200, UnitDuration.seconds);
            expect(hours.getDurationLabel('labeled', 'auto')).toBe('2 hrs');
            
            const complex = new Measurement(7265, UnitDuration.seconds);
            expect(complex.getDurationLabel('labeled', 'auto')).toBe('2 hrs 1 min 5 secs');
        });
    });

    describe('Edge cases', () => {
        it('should handle zero duration', () => {
            const zero = new Measurement(0, UnitDuration.seconds);
            expect(zero.getDurationLabel('colon', 'auto')).toBe('0');
            expect(zero.getDurationLabel('labeled', 'auto')).toBe('0 secs');
        });

        it('should handle very large durations', () => {
            const large = new Measurement(100000, UnitDuration.seconds);
            expect(large.getDurationLabel('colon', 'hms')).toBe('27:46:40');
            expect(large.getDurationLabel('labeled', 'h')).toBe('27.78 hrs');
        });

        it('should work with different input units', () => {
            const hours = new Measurement(2, UnitDuration.hours);
            expect(hours.getDurationLabel('colon', 'hms')).toBe('2:00:00');
            expect(hours.getDurationLabel('labeled', 'hm')).toBe('2 hrs');
            
            const minutes = new Measurement(125, UnitDuration.minutes);
            expect(minutes.getDurationLabel('colon', 'hms')).toBe('2:05:00');
            expect(minutes.getDurationLabel('labeled', 'auto')).toBe('2 hrs 5 mins');
        });
    });
});