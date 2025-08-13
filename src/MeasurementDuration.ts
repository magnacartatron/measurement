import { Measurement } from './Measurement';
import { UnitDuration } from './units/UnitDuration';

// Export the DurationParts type for external use
export interface DurationParts {
    hours: number;
    minutes: number;
    seconds: number;
}

// Export a type alias for Duration measurements
export type DurationMeasurement = Measurement<UnitDuration>;

// Extend the Measurement class specifically for UnitDuration
declare module './Measurement' {
    interface Measurement<U> {
        getDurationParts: U extends UnitDuration 
            ? () => DurationParts
            : never;
    }
}

// Implementation of getDurationParts - only available for Measurement<UnitDuration>
// Use Object.defineProperty to make it non-enumerable so it doesn't get serialized
Object.defineProperty(Measurement.prototype, 'getDurationParts', {
    value: function(this: Measurement<UnitDuration>) {
        // Convert to seconds for calculations
        const totalSeconds = this.converted(UnitDuration.seconds).value;
        
        // Calculate hours, minutes, and seconds
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;

        return {
            hours,
            minutes,
            seconds
        };
    },
    writable: true,
    configurable: true,
    enumerable: false // This prevents the method from being serialized
});

export {};