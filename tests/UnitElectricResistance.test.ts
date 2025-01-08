// tests/UnitElectricResistance.test.ts

import { Measurement } from '../src/Measurement';
import { UnitElectricResistance } from '../src/units/UnitElectricResistance';

describe('UnitElectricResistance Tests', () => {
  // Test creating electric resistance measurements for each unit
  test('Creating Measurement with megaohms', () => {
    const resistance = new Measurement(2, UnitElectricResistance.megaohms);
    expect(resistance.value).toBe(2);
    expect(resistance.unit).toBe(UnitElectricResistance.megaohms);
  });

  test('Creating Measurement with kiloohms', () => {
    const resistance = new Measurement(5, UnitElectricResistance.kiloohms);
    expect(resistance.value).toBe(5);
    expect(resistance.unit).toBe(UnitElectricResistance.kiloohms);
  });

  test('Creating Measurement with ohms', () => {
    const resistance = new Measurement(100, UnitElectricResistance.ohms);
    expect(resistance.value).toBe(100);
    expect(resistance.unit).toBe(UnitElectricResistance.ohms);
  });

  test('Creating Measurement with milliohms', () => {
    const resistance = new Measurement(1000, UnitElectricResistance.milliohms);
    expect(resistance.value).toBe(1000);
    expect(resistance.unit).toBe(UnitElectricResistance.milliohms);
  });

  test('Creating Measurement with microohms', () => {
    const resistance = new Measurement(1e6, UnitElectricResistance.microohms);
    expect(resistance.value).toBe(1e6);
    expect(resistance.unit).toBe(UnitElectricResistance.microohms);
  });

  // Test conversions between units
  test('Conversion from ohms to kiloohms', () => {
    const resistanceInOhms = new Measurement(1000, UnitElectricResistance.ohms);
    const resistanceInKiloohms = resistanceInOhms.converted(UnitElectricResistance.kiloohms);
    expect(resistanceInKiloohms.value).toBe(1);
    expect(resistanceInKiloohms.unit).toBe(UnitElectricResistance.kiloohms);
  });

  test('Conversion from kiloohms to megaohms', () => {
    const resistanceInKiloohms = new Measurement(1000, UnitElectricResistance.kiloohms);
    const resistanceInMegaohms = resistanceInKiloohms.converted(UnitElectricResistance.megaohms);
    expect(resistanceInMegaohms.value).toBe(1);
    expect(resistanceInMegaohms.unit).toBe(UnitElectricResistance.megaohms);
  });

  // Test arithmetic operations with electric resistance measurements
  test('Adding resistances with different units', () => {
    const resistanceInOhms = new Measurement(1000, UnitElectricResistance.ohms);
    const resistanceInKiloohms = new Measurement(1, UnitElectricResistance.kiloohms);
    const result = resistanceInOhms.add(resistanceInKiloohms.converted(UnitElectricResistance.ohms));
    expect(result.value).toBe(2000);
    expect(result.unit).toBe(UnitElectricResistance.ohms);
  });

  test('Subtracting resistances with different units', () => {
    const resistanceInKiloohms = new Measurement(2, UnitElectricResistance.kiloohms);
    const resistanceInOhms = new Measurement(500, UnitElectricResistance.ohms);
    const result = resistanceInKiloohms.subtract(resistanceInOhms.converted(UnitElectricResistance.kiloohms));
    expect(result.value).toBe(1.5);
    expect(result.unit).toBe(UnitElectricResistance.kiloohms);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal resistances', () => {
    const resistance1 = new Measurement(1000, UnitElectricResistance.milliohms);
    const resistance2 = new Measurement(1, UnitElectricResistance.ohms);
    expect(resistance1.equals(resistance2)).toBe(true);
    expect(resistance1.lessThan(resistance2)).toBe(false);
    expect(resistance1.greaterThan(resistance2)).toBe(false);
  });

  test('Comparing unequal resistances', () => {
    const resistance1 = new Measurement(2000, UnitElectricResistance.milliohms);
    const resistance2 = new Measurement(1, UnitElectricResistance.ohms);
    expect(resistance1.equals(resistance2)).toBe(false);
    expect(resistance1.greaterThan(resistance2)).toBe(true);
    expect(resistance1.lessThan(resistance2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for electric resistances', () => {
    const resistance = new Measurement(3, UnitElectricResistance.megaohms);
    expect(resistance.shortLabel).toBe('3 MΩ');
    expect(resistance.longLabel).toBe('3 Megaohms');
  });

  // Edge cases such as zero and negative values
  test('Zero resistance conversion', () => {
    const resistanceZero = new Measurement(0, UnitElectricResistance.ohms);
    const converted = resistanceZero.converted(UnitElectricResistance.kiloohms);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitElectricResistance.kiloohms);
  });

  test('Negative resistance conversion', () => {
    const resistanceNegative = new Measurement(-10, UnitElectricResistance.ohms);
    const converted = resistanceNegative.converted(UnitElectricResistance.kiloohms);
    expect(converted.value).toBe(-0.01);
    expect(converted.unit).toBe(UnitElectricResistance.kiloohms);
  });
});