// tests/UnitElectricPotentialDifference.test.ts

import { Measurement } from '../src/Measurement';
import { UnitElectricPotentialDifference } from '../src/units/UnitElectricPotentialDifference';

describe('UnitElectricPotentialDifference Tests', () => {
  // Test creating electric potential difference measurements for each unit
  test('Creating Measurement with megavolts', () => {
    const potential = new Measurement(1, UnitElectricPotentialDifference.megavolts);
    expect(potential.value).toBe(1);
    expect(potential.unit).toBe(UnitElectricPotentialDifference.megavolts);
  });

  test('Creating Measurement with kilovolts', () => {
    const potential = new Measurement(2, UnitElectricPotentialDifference.kilovolts);
    expect(potential.value).toBe(2);
    expect(potential.unit).toBe(UnitElectricPotentialDifference.kilovolts);
  });

  test('Creating Measurement with volts', () => {
    const potential = new Measurement(100, UnitElectricPotentialDifference.volts);
    expect(potential.value).toBe(100);
    expect(potential.unit).toBe(UnitElectricPotentialDifference.volts);
  });

  test('Creating Measurement with millivolts', () => {
    const potential = new Measurement(1000, UnitElectricPotentialDifference.millivolts);
    expect(potential.value).toBe(1000);
    expect(potential.unit).toBe(UnitElectricPotentialDifference.millivolts);
  });

  test('Creating Measurement with microvolts', () => {
    const potential = new Measurement(1e6, UnitElectricPotentialDifference.microvolts);
    expect(potential.value).toBe(1e6);
    expect(potential.unit).toBe(UnitElectricPotentialDifference.microvolts);
  });

  // Test conversions between units
  test('Conversion from volts to millivolts', () => {
    const potentialInVolts = new Measurement(1, UnitElectricPotentialDifference.volts);
    const potentialInMillivolts = potentialInVolts.converted(UnitElectricPotentialDifference.millivolts);
    expect(potentialInMillivolts.value).toBe(1000);
    expect(potentialInMillivolts.unit).toBe(UnitElectricPotentialDifference.millivolts);
  });

  test('Conversion from millivolts to volts', () => {
    const potentialInMillivolts = new Measurement(1000, UnitElectricPotentialDifference.millivolts);
    const potentialInVolts = potentialInMillivolts.converted(UnitElectricPotentialDifference.volts);
    expect(potentialInVolts.value).toBe(1);
    expect(potentialInVolts.unit).toBe(UnitElectricPotentialDifference.volts);
  });

  // Test arithmetic operations with electric potential difference measurements
  test('Adding potentials with different units', () => {
    const potentialInVolts = new Measurement(1, UnitElectricPotentialDifference.volts);
    const potentialInMillivolts = new Measurement(500, UnitElectricPotentialDifference.millivolts);
    const result = potentialInVolts.add(potentialInMillivolts.converted(UnitElectricPotentialDifference.volts));
    expect(result.value).toBe(1.5);
    expect(result.unit).toBe(UnitElectricPotentialDifference.volts);
  });

  test('Subtracting potentials with different units', () => {
    const potentialInVolts = new Measurement(2, UnitElectricPotentialDifference.volts);
    const potentialInMillivolts = new Measurement(500, UnitElectricPotentialDifference.millivolts);
    const result = potentialInVolts.subtract(potentialInMillivolts.converted(UnitElectricPotentialDifference.volts));
    expect(result.value).toBe(1.5);
    expect(result.unit).toBe(UnitElectricPotentialDifference.volts);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal potentials', () => {
    const potential1 = new Measurement(1000, UnitElectricPotentialDifference.millivolts);
    const potential2 = new Measurement(1, UnitElectricPotentialDifference.volts);
    expect(potential1.equals(potential2)).toBe(true);
    expect(potential1.lessThan(potential2)).toBe(false);
    expect(potential1.greaterThan(potential2)).toBe(false);
  });

  test('Comparing unequal potentials', () => {
    const potential1 = new Measurement(1500, UnitElectricPotentialDifference.millivolts);
    const potential2 = new Measurement(1, UnitElectricPotentialDifference.volts);
    expect(potential1.equals(potential2)).toBe(false);
    expect(potential1.greaterThan(potential2)).toBe(true);
    expect(potential1.lessThan(potential2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for electric potentials', () => {
    const potential = new Measurement(2, UnitElectricPotentialDifference.kilovolts);
    expect(potential.shortLabel).toBe('2 kV');
    expect(potential.longLabel).toBe('2 Kilovolts');
  });

  // Edge cases such as zero and negative values
  test('Zero potential conversion', () => {
    const potentialZero = new Measurement(0, UnitElectricPotentialDifference.volts);
    const converted = potentialZero.converted(UnitElectricPotentialDifference.kilovolts);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitElectricPotentialDifference.kilovolts);
  });

  test('Negative potential conversion', () => {
    const potentialNegative = new Measurement(-10, UnitElectricPotentialDifference.volts);
    const converted = potentialNegative.converted(UnitElectricPotentialDifference.kilovolts);
    expect(converted.value).toBe(-0.01);
    expect(converted.unit).toBe(UnitElectricPotentialDifference.kilovolts);
  });
});