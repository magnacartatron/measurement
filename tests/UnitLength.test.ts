// tests/UnitLength.test.ts

import { Measurement } from '../src/Measurement';
import { UnitLength } from '../src/units/UnitLength';

describe('UnitLength Tests', () => {
  // Test creating length measurements for each unit
  const testUnits = [
    { unit: UnitLength.meters, value: 100, expected: 100 },
    { unit: UnitLength.kilometers, value: 1, expected: 1000 },
    { unit: UnitLength.centimeters, value: 100, expected: 1 },
    { unit: UnitLength.millimeters, value: 1000, expected: 1 },
    { unit: UnitLength.micrometers, value: 1e6, expected: 1 },
    { unit: UnitLength.nanometers, value: 1e9, expected: 1 },
    { unit: UnitLength.picometers, value: 1e12, expected: 1 },
    { unit: UnitLength.inches, value: 39.3701, expected: 1 },
    { unit: UnitLength.feet, value: 3.28084, expected: 1 },
    { unit: UnitLength.yards, value: 1.09361, expected: 1 },
    { unit: UnitLength.miles, value: 0.000621371, expected: 1 },
    { unit: UnitLength.nauticalMiles, value: 0.000539957, expected: 1 },
    { unit: UnitLength.lightYears, value: 1, expected: 9.461e+15 },
    { unit: UnitLength.astronomicalUnits, value: 1, expected: 1.496e+11 },
    { unit: UnitLength.parsecs, value: 1, expected: 3.086e+16 },
  ];

  testUnits.forEach(({ unit, value, expected }) => {
    test(`Creating Measurement with ${unit.name}`, () => {
      const measurement = new Measurement(value, unit);
      expect(measurement.value).toBe(value);
      expect(measurement.unit).toBe(unit);
      // Convert to meters and check
      const convertedToMeters = measurement.converted(UnitLength.meters);
      expect(convertedToMeters.value).toBeCloseTo(expected, 5);
    });
  });

  // Test conversions between metric and imperial units
  test('Conversion from feet to meters', () => {
    const feet = new Measurement(1, UnitLength.feet);
    const convertedToMeters = feet.converted(UnitLength.meters);
    expect(convertedToMeters.value).toBeCloseTo(0.3048, 5);
  });

  test('Conversion from meters to inches', () => {
    const meters = new Measurement(1, UnitLength.meters);
    const convertedToInches = meters.converted(UnitLength.inches);
    expect(convertedToInches.value).toBeCloseTo(39.3701, 4);
  });

  // Test arithmetic operations with length measurements
  test('Adding lengths with different units', () => {
    const meters = new Measurement(100, UnitLength.meters);
    const kilometers = new Measurement(1, UnitLength.kilometers);
    const result = meters.add(kilometers.converted(UnitLength.meters));
    expect(result.value).toBe(1100);
    expect(result.unit).toBe(UnitLength.meters);
  });

  test('Subtracting lengths with different units', () => {
    const meters = new Measurement(1000, UnitLength.meters);
    const kilometers = new Measurement(1, UnitLength.kilometers);
    const result = meters.subtract(kilometers.converted(UnitLength.meters));
    expect(result.value).toBe(0);
    expect(result.unit).toBe(UnitLength.meters);
  });

  // Test edge cases such as zero and negative values
  test('Zero length', () => {
    const zeroMeters = new Measurement(0, UnitLength.meters);
    expect(zeroMeters.value).toBe(0);
    expect(zeroMeters.unit).toBe(UnitLength.meters);
  });

  test('Negative length', () => {
    const negativeMeters = new Measurement(-100, UnitLength.meters);
    expect(negativeMeters.value).toBe(-100);
    expect(negativeMeters.unit).toBe(UnitLength.meters);
  });

  // Test labels for clarity and accuracy
  test('Labels for length', () => {
    const kilometers = new Measurement(2, UnitLength.kilometers);
    expect(kilometers.shortLabel).toBe('2 km');
    expect(kilometers.longLabel).toBe('2 Kilometers');
  });
});