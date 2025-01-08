// tests/UnitElectricCurrent.test.ts

import { Measurement } from '../src/Measurement';
import { UnitElectricCurrent } from '../src/units/UnitElectricCurrent';

describe('UnitElectricCurrent Tests', () => {
  // Test creating electric current measurements for each unit
  test('Creating Measurement with megaamperes', () => {
    const current = new Measurement(1, UnitElectricCurrent.megaamperes);
    expect(current.value).toBe(1);
    expect(current.unit).toBe(UnitElectricCurrent.megaamperes);
  });

  test('Creating Measurement with kiloamperes', () => {
    const current = new Measurement(2, UnitElectricCurrent.kiloamperes);
    expect(current.value).toBe(2);
    expect(current.unit).toBe(UnitElectricCurrent.kiloamperes);
  });

  test('Creating Measurement with amperes', () => {
    const current = new Measurement(100, UnitElectricCurrent.amperes);
    expect(current.value).toBe(100);
    expect(current.unit).toBe(UnitElectricCurrent.amperes);
  });

  test('Creating Measurement with milliamperes', () => {
    const current = new Measurement(1000, UnitElectricCurrent.milliamperes);
    expect(current.value).toBe(1000);
    expect(current.unit).toBe(UnitElectricCurrent.milliamperes);
  });

  test('Creating Measurement with microamperes', () => {
    const current = new Measurement(1e6, UnitElectricCurrent.microamperes);
    expect(current.value).toBe(1e6);
    expect(current.unit).toBe(UnitElectricCurrent.microamperes);
  });

  // Test conversions between units
  test('Conversion from amperes to milliamperes', () => {
    const currentInAmperes = new Measurement(1, UnitElectricCurrent.amperes);
    const currentInMilliamperes = currentInAmperes.converted(UnitElectricCurrent.milliamperes);
    expect(currentInMilliamperes.value).toBe(1000);
    expect(currentInMilliamperes.unit).toBe(UnitElectricCurrent.milliamperes);
  });

  test('Conversion from milliamperes to amperes', () => {
    const currentInMilliamperes = new Measurement(1000, UnitElectricCurrent.milliamperes);
    const currentInAmperes = currentInMilliamperes.converted(UnitElectricCurrent.amperes);
    expect(currentInAmperes.value).toBe(1);
    expect(currentInAmperes.unit).toBe(UnitElectricCurrent.amperes);
  });

  // Test arithmetic operations with electric current measurements
  test('Adding currents with different units', () => {
    const currentInAmperes = new Measurement(1, UnitElectricCurrent.amperes);
    const currentInMilliamperes = new Measurement(500, UnitElectricCurrent.milliamperes);
    const result = currentInAmperes.add(currentInMilliamperes.converted(UnitElectricCurrent.amperes));
    expect(result.value).toBe(1.5);
    expect(result.unit).toBe(UnitElectricCurrent.amperes);
  });

  test('Subtracting currents with different units', () => {
    const currentInAmperes = new Measurement(2, UnitElectricCurrent.amperes);
    const currentInMilliamperes = new Measurement(500, UnitElectricCurrent.milliamperes);
    const result = currentInAmperes.subtract(currentInMilliamperes.converted(UnitElectricCurrent.amperes));
    expect(result.value).toBe(1.5);
    expect(result.unit).toBe(UnitElectricCurrent.amperes);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal currents', () => {
    const current1 = new Measurement(1000, UnitElectricCurrent.milliamperes);
    const current2 = new Measurement(1, UnitElectricCurrent.amperes);
    expect(current1.equals(current2)).toBe(true);
    expect(current1.lessThan(current2)).toBe(false);
    expect(current1.greaterThan(current2)).toBe(false);
  });

  test('Comparing unequal currents', () => {
    const current1 = new Measurement(1500, UnitElectricCurrent.milliamperes);
    const current2 = new Measurement(1, UnitElectricCurrent.amperes);
    expect(current1.equals(current2)).toBe(false);
    expect(current1.greaterThan(current2)).toBe(true);
    expect(current1.lessThan(current2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for electric currents', () => {
    const current = new Measurement(2, UnitElectricCurrent.kiloamperes);
    expect(current.shortLabel).toBe('2 kA');
    expect(current.longLabel).toBe('2 Kiloamperes');
  });

  // Edge cases such as zero and negative values
  test('Zero current conversion', () => {
    const currentZero = new Measurement(0, UnitElectricCurrent.amperes);
    const converted = currentZero.converted(UnitElectricCurrent.kiloamperes);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitElectricCurrent.kiloamperes);
  });

  test('Negative current conversion', () => {
    const currentNegative = new Measurement(-10, UnitElectricCurrent.amperes);
    const converted = currentNegative.converted(UnitElectricCurrent.kiloamperes);
    expect(converted.value).toBe(-0.01);
    expect(converted.unit).toBe(UnitElectricCurrent.kiloamperes);
  });
});