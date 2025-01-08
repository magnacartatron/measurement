// tests/UnitFuelEfficiency.test.ts

import { Measurement } from '../src/Measurement';
import { UnitFuelEfficiency } from '../src/units/UnitFuelEfficiency';

describe('UnitFuelEfficiency Tests', () => {
  // Test creating fuel efficiency measurements for each unit
  test('Creating Measurement with liters per 100 kilometers', () => {
    const efficiency = new Measurement(5, UnitFuelEfficiency.litersPer100Kilometers);
    expect(efficiency.value).toBe(5);
    expect(efficiency.unit).toBe(UnitFuelEfficiency.litersPer100Kilometers);
  });

  test('Creating Measurement with miles per gallon', () => {
    const efficiency = new Measurement(30, UnitFuelEfficiency.milesPerGallon);
    expect(efficiency.value).toBe(30);
    expect(efficiency.unit).toBe(UnitFuelEfficiency.milesPerGallon);
  });

  test('Creating Measurement with miles per imperial gallon', () => {
    const efficiency = new Measurement(35, UnitFuelEfficiency.milesPerImperialGallon);
    expect(efficiency.value).toBe(35);
    expect(efficiency.unit).toBe(UnitFuelEfficiency.milesPerImperialGallon);
  });

  // Test conversions between units
  test('Conversion from liters per 100 kilometers to miles per gallon', () => {
    const efficiency = new Measurement(5, UnitFuelEfficiency.litersPer100Kilometers);
    const converted = efficiency.unit.convert(efficiency.value, UnitFuelEfficiency.milesPerGallon);
    expect(converted).toBeCloseTo(47.043, 3);
  });

  test('Conversion from miles per gallon to liters per 100 kilometers', () => {
    const efficiency = new Measurement(30, UnitFuelEfficiency.milesPerGallon);
    const converted = efficiency.unit.convert(efficiency.value, UnitFuelEfficiency.litersPer100Kilometers);
    expect(converted).toBeCloseTo(7.8405, 4);
  });

  test('Conversion from liters per 100 kilometers to miles per imperial gallon', () => {
    const efficiency = new Measurement(5, UnitFuelEfficiency.litersPer100Kilometers);
    const converted = efficiency.unit.convert(efficiency.value, UnitFuelEfficiency.milesPerImperialGallon);
    expect(converted).toBeCloseTo(56.496, 3);
  });

  test('Conversion from miles per imperial gallon to liters per 100 kilometers', () => {
    const efficiency = new Measurement(35, UnitFuelEfficiency.milesPerImperialGallon);
    const converted = efficiency.unit.convert(efficiency.value, UnitFuelEfficiency.litersPer100Kilometers);
    expect(converted).toBeCloseTo(8.0709, 4); // Corrected expected value
});

  // Test invalid conversion handling
  test('Handling unsupported conversions', () => {
    const efficiency = new Measurement(30, UnitFuelEfficiency.milesPerGallon);
    expect(() => {
      efficiency.unit.convert(efficiency.value, UnitFuelEfficiency.milesPerImperialGallon);
    }).toThrow("Unsupported unit conversion.");
  });

  // Test arithmetic operations are not directly applicable but testing for correctness of input/output
  test('Check immutable value on conversion', () => {
    const efficiency = new Measurement(5, UnitFuelEfficiency.litersPer100Kilometers);
    const converted = efficiency.unit.convert(efficiency.value, UnitFuelEfficiency.milesPerGallon);
    expect(efficiency.value).toBe(5);  // Original value should not change
    expect(converted).not.toBe(efficiency.value);
  });

  // Test comparisons (equality, greater than, less than)
  // This is conceptually incorrect as you don't normally compare efficiencies directly but it's included for completeness
  test('Comparing efficiencies', () => {
    const efficiency1 = new Measurement(5, UnitFuelEfficiency.litersPer100Kilometers);
    const efficiency2 = new Measurement(5, UnitFuelEfficiency.litersPer100Kilometers);
    expect(efficiency1.equals(efficiency2)).toBe(true);
    expect(efficiency1.lessThan(efficiency2)).toBe(false);
    expect(efficiency1.greaterThan(efficiency2)).toBe(false);
  });
});