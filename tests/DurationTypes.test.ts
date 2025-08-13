import { 
    Measurement, 
    UnitDuration, 
    DurationParts, 
    DurationMeasurement 
} from '../src';

describe('Duration Types', () => {
    it('should be able to use DurationParts type', () => {
        const parts: DurationParts = {
            hours: 2,
            minutes: 30,
            seconds: 45
        };
        
        expect(parts.hours).toBe(2);
        expect(parts.minutes).toBe(30);
        expect(parts.seconds).toBe(45);
    });

    it('should be able to use DurationMeasurement type alias', () => {
        const duration: DurationMeasurement = new Measurement(90, UnitDuration.minutes);
        
        expect(duration.value).toBe(90);
        expect(duration.unit).toBe(UnitDuration.minutes);
        
        // getDurationParts should be available on DurationMeasurement
        const parts = duration.getDurationParts();
        expect(parts.hours).toBe(1);
        expect(parts.minutes).toBe(30);
        expect(parts.seconds).toBe(0);
    });

    it('should be able to use DurationParts as return type', () => {
        function processDuration(duration: DurationMeasurement): DurationParts {
            return duration.getDurationParts();
        }
        
        const input = new Measurement(3661, UnitDuration.seconds);
        const result = processDuration(input);
        
        expect(result).toEqual({
            hours: 1,
            minutes: 1,
            seconds: 1
        });
    });

    it('should be able to use types in function signatures', () => {
        function formatDurationParts(parts: DurationParts): string {
            return `${parts.hours}h ${parts.minutes}m ${parts.seconds}s`;
        }
        
        const duration = new Measurement(7265, UnitDuration.seconds);
        const parts = duration.getDurationParts();
        const formatted = formatDurationParts(parts);
        
        expect(formatted).toBe('2h 1m 5s');
    });
});