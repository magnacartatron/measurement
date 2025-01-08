// tests/UnitDispersion.test.ts

import { Measurement } from '../src/Measurement';
import { UnitDispersion } from '../src/units/UnitDispersion';

describe('UnitDispersion Tests', () => {
  // Test creating dispersion measurements
  test('Creating Measurement with parts per million', () => {
    const dispersion = new Measurement(50, UnitDispersion.partsPerMillion);
    expect(dispersion.value).toBe(50);
    expect(dispersion.unit).toBe(UnitDispersion.partsPerMillion);
  });

  // Test adding dispersions with the same unit
  test('Adding dispersions with the same unit', () => {
    const dispersion1 = new Measurement(100, UnitDispersion.partsPerMillion);
    const dispersion2 = new Measurement(200, UnitDispersion.partsPerMillion);
    const result = dispersion1.add(dispersion2);
    expect(result.value).toBe(300);
    expect(result.unit).toBe(UnitDispersion.partsPerMillion);
  });

  // Test subtracting dispersions
  test('Subtracting dispersions with the same unit', () => {
    const dispersion1 = new Measurement(300, UnitDispersion.partsPerMillion);
    const dispersion2 = new Measurement(100, UnitDispersion.partsPerMillion);
    const result = dispersion1.subtract(dispersion2);
    expect(result.value).toBe(200);
    expect(result.unit).toBe(UnitDispersion.partsPerMillion);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal dispersions', () => {
    const dispersion1 = new Measurement(100, UnitDispersion.partsPerMillion);
    const dispersion2 = new Measurement(100, UnitDispersion.partsPerMillion);
    expect(dispersion1.equals(dispersion2)).toBe(true);
    expect(dispersion1.lessThan(dispersion2)).toBe(false);
    expect(dispersion1.greaterThan(dispersion2)).toBe(false);
  });

  test('Comparing unequal dispersions', () => {
    const dispersion1 = new Measurement(150, UnitDispersion.partsPerMillion);
    const dispersion2 = new Measurement(100, UnitDispersion.partsPerMillion);
    expect(dispersion1.equals(dispersion2)).toBe(false);
    expect(dispersion1.greaterThan(dispersion2)).toBe(true);
    expect(dispersion1.lessThan(dispersion2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for dispersions', () => {
    const dispersion = new Measurement(50, UnitDispersion.partsPerMillion);
    expect(dispersion.shortLabel).toBe('50 ppm');
    expect(dispersion.longLabel).toBe('50 Parts Per Million');
  });

  // Edge cases such as zero and negative values
  test('Zero dispersion conversion', () => {
    const dispersionZero = new Measurement(0, UnitDispersion.partsPerMillion);
    expect(dispersionZero.value).toBe(0);
    expect(dispersionZero.unit).toBe(UnitDispersion.partsPerMillion);
  });

  test('Negative dispersion values', () => {
    const dispersionNegative = new Measurement(-100, UnitDispersion.partsPerMillion);
    expect(dispersionNegative.value).toBe(-100);
    expect(dispersionNegative.unit).toBe(UnitDispersion.partsPerMillion);
  });

  // Test large values
  test('Handling large dispersion values', () => {
    const largeDispersion = new Measurement(1e6, UnitDispersion.partsPerMillion);
    expect(largeDispersion.value).toBe(1e6);
    expect(largeDispersion.unit).toBe(UnitDispersion.partsPerMillion);
  });
});