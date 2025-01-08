// tests/UnitElectricCharge.test.ts

import { Measurement } from '../src/Measurement';
import { UnitElectricCharge } from '../src/units/UnitElectricCharge';

describe('UnitElectricCharge Tests', () => {
  // Test creating electric charge measurements for each unit
  test('Creating Measurement with coulombs', () => {
    const charge = new Measurement(5, UnitElectricCharge.coulombs);
    expect(charge.value).toBe(5);
    expect(charge.unit).toBe(UnitElectricCharge.coulombs);
  });

  test('Creating Measurement with megaampere hours', () => {
    const charge = new Measurement(2, UnitElectricCharge.megaampereHours);
    expect(charge.value).toBe(2);
    expect(charge.unit).toBe(UnitElectricCharge.megaampereHours);
  });

  test('Creating Measurement with kiloampere hours', () => {
    const charge = new Measurement(3, UnitElectricCharge.kiloampereHours);
    expect(charge.value).toBe(3);
    expect(charge.unit).toBe(UnitElectricCharge.kiloampereHours);
  });

  test('Creating Measurement with ampere hours', () => {
    const charge = new Measurement(10, UnitElectricCharge.ampereHours);
    expect(charge.value).toBe(10);
    expect(charge.unit).toBe(UnitElectricCharge.ampereHours);
  });

  test('Creating Measurement with milliampere hours', () => {
    const charge = new Measurement(1000, UnitElectricCharge.milliampereHours);
    expect(charge.value).toBe(1000);
    expect(charge.unit).toBe(UnitElectricCharge.milliampereHours);
  });

  test('Creating Measurement with microampere hours', () => {
    const charge = new Measurement(1000000, UnitElectricCharge.microampereHours);
    expect(charge.value).toBe(1000000);
    expect(charge.unit).toBe(UnitElectricCharge.microampereHours);
  });

  // Test conversions between units
  test('Conversion from coulombs to ampere hours', () => {
    const chargeInCoulombs = new Measurement(3600, UnitElectricCharge.coulombs);
    const chargeInAmpereHours = chargeInCoulombs.converted(UnitElectricCharge.ampereHours);
    expect(chargeInAmpereHours.value).toBe(1);
    expect(chargeInAmpereHours.unit).toBe(UnitElectricCharge.ampereHours);
  });

  test('Conversion from ampere hours to coulombs', () => {
    const chargeInAmpereHours = new Measurement(1, UnitElectricCharge.ampereHours);
    const chargeInCoulombs = chargeInAmpereHours.converted(UnitElectricCharge.coulombs);
    expect(chargeInCoulombs.value).toBe(3600);
    expect(chargeInCoulombs.unit).toBe(UnitElectricCharge.coulombs);
  });

  // Test arithmetic operations with electric charge measurements
  test('Adding charges with different units', () => {
    const chargeInCoulombs = new Measurement(1800, UnitElectricCharge.coulombs);
    const chargeInAmpereHours = new Measurement(0.5, UnitElectricCharge.ampereHours);
    const convertedCharge = chargeInAmpereHours.converted(UnitElectricCharge.coulombs);
    const result = chargeInCoulombs.add(convertedCharge);
    
    expect(result.value).toBe(3600); // Corrected expected value
    expect(result.unit).toBe(UnitElectricCharge.coulombs);
});
  test('Subtracting charges with different units', () => {
    const chargeInCoulombs = new Measurement(3600, UnitElectricCharge.coulombs);
    const chargeInAmpereHours = new Measurement(0.5, UnitElectricCharge.ampereHours);
    const result = chargeInCoulombs.subtract(chargeInAmpereHours.converted(UnitElectricCharge.coulombs));
    expect(result.value).toBe(1800);
    expect(result.unit).toBe(UnitElectricCharge.coulombs);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal charges', () => {
    const charge1 = new Measurement(3600, UnitElectricCharge.coulombs);
    const charge2 = new Measurement(1, UnitElectricCharge.ampereHours);
    expect(charge1.equals(charge2)).toBe(true);
    expect(charge1.lessThan(charge2)).toBe(false);
    expect(charge1.greaterThan(charge2)).toBe(false);
  });

  test('Comparing unequal charges', () => {
    const charge1 = new Measurement(7200, UnitElectricCharge.coulombs);
    const charge2 = new Measurement(1, UnitElectricCharge.ampereHours);
    expect(charge1.equals(charge2)).toBe(false);
    expect(charge1.greaterThan(charge2)).toBe(true);
    expect(charge1.lessThan(charge2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for electric charges', () => {
    const charge = new Measurement(2, UnitElectricCharge.ampereHours);
    expect(charge.shortLabel).toBe('2 Ah');
    expect(charge.longLabel).toBe('2 Ampere Hours');
  });

  // Edge cases such as zero and negative values
  test('Zero charge conversion', () => {
    const chargeZero = new Measurement(0, UnitElectricCharge.coulombs);
    const converted = chargeZero.converted(UnitElectricCharge.ampereHours);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitElectricCharge.ampereHours);
  });

  test('Negative charge conversion', () => {
    const chargeNegative = new Measurement(-100, UnitElectricCharge.coulombs);
    const converted = chargeNegative.converted(UnitElectricCharge.ampereHours);
    expect(converted.value).toBeCloseTo(-0.02778, 5);
    expect(converted.unit).toBe(UnitElectricCharge.ampereHours);
  });
});