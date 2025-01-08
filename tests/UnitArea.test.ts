// tests/UnitArea.test.ts

import { Measurement } from '../src/Measurement';
import { UnitArea } from '../src/units/UnitArea';

describe('UnitArea Tests', () => {
  // Test creating different area measurements
  const testValues = [
    { unit: UnitArea.squareMegameters, value: 1, expectedConversion: 1e12 },
    { unit: UnitArea.squareKilometers, value: 1, expectedConversion: 1e6 },
    { unit: UnitArea.squareMeters, value: 1, expectedConversion: 1 },
    { unit: UnitArea.squareCentimeters, value: 10000, expectedConversion: 1 },
    { unit: UnitArea.squareMillimeters, value: 1e6, expectedConversion: 1 },
    { unit: UnitArea.squareMicrometers, value: 1e12, expectedConversion: 1 },
    { unit: UnitArea.squareNanometers, value: 1e18, expectedConversion: 1 },
    { unit: UnitArea.squareInches, value: 1550, expectedConversion: 1 },
    { unit: UnitArea.squareFeet, value: 10.7639, expectedConversion: 1 },
    { unit: UnitArea.squareYards, value: 1.19599, expectedConversion: 1 },
    { unit: UnitArea.squareMiles, value: 0.000000386102, expectedConversion: 1 },
    { unit: UnitArea.acres, value: 0.000247105, expectedConversion: 1 },
    { unit: UnitArea.ares, value: 0.01, expectedConversion: 1 },
    { unit: UnitArea.hectares, value: 0.0001, expectedConversion: 1 }
  ];

  testValues.forEach(({ unit, value, expectedConversion }) => {
    test(`Creating Measurement with ${unit.name}`, () => {
      const area = new Measurement(value, unit);
      expect(area.value).toBe(value);
      expect(area.unit).toBe(unit);
    });

    test(`Conversion from ${unit.name} to square meters`, () => {
      const area = new Measurement(value, unit);
      const convertedArea = area.converted(UnitArea.squareMeters);
      expect(convertedArea.value).toBeCloseTo(expectedConversion, 5);
      expect(convertedArea.unit).toBe(UnitArea.squareMeters);
    });
  });

  // Test adding areas with same and different units
  test('Adding areas with same units', () => {
    const area1 = new Measurement(2, UnitArea.squareMeters);
    const area2 = new Measurement(3, UnitArea.squareMeters);
    const result = area1.add(area2);
    expect(result.value).toBe(5);
    expect(result.unit).toBe(UnitArea.squareMeters);
  });

  test('Adding areas with different units', () => {
    const areaSquareMeters = new Measurement(1000, UnitArea.squareMeters);
    const areaSquareKilometers = new Measurement(1, UnitArea.squareKilometers);
    const result = areaSquareMeters.add(areaSquareKilometers.converted(UnitArea.squareMeters));
    expect(result.value).toBe(1001000);
    expect(result.unit).toBe(UnitArea.squareMeters);
  });

  // Test subtracting areas
  test('Subtracting areas with different units', () => {
    const area1 = new Measurement(1, UnitArea.squareKilometers); // 1 km² = 1,000,000 m²
    const area2 = new Measurement(1000, UnitArea.squareMeters);  // 1,000 m²
    const result = area1.subtract(area2);                         // Result in km²: 1 - 0.001 = 0.999 km²
    const resultInSquareMeters = result.converted(UnitArea.squareMeters); // 0.999 km² * 1e6 = 999,000 m²
    expect(resultInSquareMeters.value).toBeCloseTo(999000, 5);
    expect(resultInSquareMeters.unit).toBe(UnitArea.squareMeters);
  });

  // Test equality and comparisons
  test('Comparing equal areas with different units', () => {
    const area1 = new Measurement(1, UnitArea.squareKilometers); // 1000000 square meters
    const area2 = new Measurement(1000000, UnitArea.squareMeters);
    expect(area1.equals(area2)).toBe(true);
    expect(area1.lessThan(area2)).toBe(false);
    expect(area1.greaterThan(area2)).toBe(false);
  });

  test('Comparing unequal areas', () => {
    const area1 = new Measurement(2, UnitArea.squareKilometers); // 2000000 square meters
    const area2 = new Measurement(1000000, UnitArea.squareMeters);
    expect(area1.equals(area2)).toBe(false);
    expect(area1.greaterThan(area2)).toBe(true);
    expect(area1.lessThan(area2)).toBe(false);
  });

  // Test labels
  test('Labels for areas', () => {
    const area = new Measurement(2, UnitArea.squareKilometers);
    expect(area.shortLabel).toBe('2 km²');
    expect(area.longLabel).toBe('2 Square Kilometers');
  });

  // Test edge cases (zero, negative values)
  test('Zero area conversion', () => {
    const areaZero = new Measurement(0, UnitArea.squareMeters);
    const converted = areaZero.converted(UnitArea.squareKilometers);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitArea.squareKilometers);
  });

  test('Negative area conversion', () => {
    const areaNegative = new Measurement(-500, UnitArea.squareMeters);
    const converted = areaNegative.converted(UnitArea.squareKilometers);
    expect(converted.value).toBeCloseTo(-0.0005, 5);
    expect(converted.unit).toBe(UnitArea.squareKilometers);
  });
});