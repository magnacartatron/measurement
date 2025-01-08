import { Measurement } from '../src/Measurement';
import { UnitLength } from '../src/units/UnitLength';
import { UnitSpeed } from '../src/units/UnitSpeed';

describe('UnitSpeed', () => {
    describe('Static Properties', () => {
        it('should have all speed units correctly defined', () => {
            expect(UnitSpeed.metersPerSecond).toBeDefined();
            expect(UnitSpeed.metersPerSecond.name).toBe("Meters Per Second");
            expect(UnitSpeed.metersPerSecond.symbol).toBe("m/s");
            expect(UnitSpeed.metersPerSecond.baseUnitConversionFactor).toBe(1.0);

            expect(UnitSpeed.kilometersPerHour).toBeDefined();
            expect(UnitSpeed.kilometersPerHour.name).toBe("Kilometers Per Hour");
            expect(UnitSpeed.kilometersPerHour.symbol).toBe("km/h");
            expect(UnitSpeed.kilometersPerHour.baseUnitConversionFactor).toBe(0.2777777778);

            expect(UnitSpeed.milesPerHour).toBeDefined();
            expect(UnitSpeed.milesPerHour.name).toBe("Miles Per Hour");
            expect(UnitSpeed.milesPerHour.symbol).toBe("mph");
            expect(UnitSpeed.milesPerHour.baseUnitConversionFactor).toBe(0.44704);

            expect(UnitSpeed.knots).toBeDefined();
            expect(UnitSpeed.knots.name).toBe("Knots");
            expect(UnitSpeed.knots.symbol).toBe("kn");
            expect(UnitSpeed.knots.baseUnitConversionFactor).toBe(0.5144444444);
        });
    });

    describe('Conversion Logic', () => {
        it('should correctly convert kilometers per hour to meters per second', () => {
            const measurement = new Measurement(1, UnitSpeed.kilometersPerHour);
            const converted = measurement.converted(UnitSpeed.metersPerSecond);
            expect(converted.value).toBeCloseTo(0.277778, 5);
        });

        it('should correctly convert miles per hour to knots', () => {
            const measurement = new Measurement(1, UnitSpeed.milesPerHour);
            const converted = measurement.converted(UnitSpeed.knots);
            expect(converted.value).toBeCloseTo(0.868976, 5);  // Using the correct conversion factor calculated separately
        });
    });

    describe('Measurement Interaction', () => {
        it('should correctly add two speed measurements', () => {
            const speed1 = new Measurement(100, UnitSpeed.kilometersPerHour);
            const speed2 = new Measurement(60, UnitSpeed.milesPerHour);
            const result = speed1.add(speed2.converted(UnitSpeed.kilometersPerHour));
            expect(result.value).toBeCloseTo(196.56064, 3);  // Adding speeds with conversion
            expect(result.unit).toBe(UnitSpeed.kilometersPerHour);
        });

        it('should correctly subtract two speed measurements', () => {
            const speed1 = new Measurement(100, UnitSpeed.kilometersPerHour);
            const speed2 = new Measurement(60, UnitSpeed.milesPerHour);
            const result = speed1.subtract(speed2.converted(UnitSpeed.kilometersPerHour));
            expect(result.value).toBeCloseTo(3.43936, 3);  // Subtracting speeds with conversion
            expect(result.unit).toBe(UnitSpeed.kilometersPerHour);
        });
    });

    describe('Error Handling and Edge Cases', () => {
        it('should handle conversions with zero value correctly', () => {
            const speed = new Measurement(0, UnitSpeed.kilometersPerHour);
            const converted = speed.converted(UnitSpeed.milesPerHour);
            expect(converted.value).toBe(0);
        });

        it('should handle very high speed values without errors', () => {
            const speed = new Measurement(1e6, UnitSpeed.kilometersPerHour);
            const converted = speed.converted(UnitSpeed.milesPerHour);
            expect(converted.value).toBeCloseTo(621371.192, 3);
        });

        it('should throw an error for conversion to an incompatible unit', () => {
            const speed = new Measurement(100, UnitSpeed.kilometersPerHour);
            expect(() => {
                // Assuming UnitMass is incompatible with UnitSpeed
                speed.converted(UnitLength.feet);
            }).toThrowError();
        });
    });
});