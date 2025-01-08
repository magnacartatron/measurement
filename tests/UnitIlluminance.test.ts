// tests/UnitIlluminance.test.ts

import { Measurement } from '../src/Measurement';
import { UnitIlluminance } from '../src/units/UnitIlluminance';

describe('UnitIlluminance Tests', () => {
  // Test creating illuminance measurements
  test('Creating Measurement with lux', () => {
    const illuminance = new Measurement(500, UnitIlluminance.lux);
    expect(illuminance.value).toBe(500);
    expect(illuminance.unit).toBe(UnitIlluminance.lux);
  });

  // Since lux is the only unit, we'll test operations within this unit
  test('Adding illuminance measurements', () => {
    const illuminance1 = new Measurement(300, UnitIlluminance.lux);
    const illuminance2 = new Measurement(200, UnitIlluminance.lux);
    const result = illuminance1.add(illuminance2);
    expect(result.value).toBe(500);
    expect(result.unit).toBe(UnitIlluminance.lux);
  });

  test('Subtracting illuminance measurements', () => {
    const illuminance1 = new Measurement(500, UnitIlluminance.lux);
    const illuminance2 = new Measurement(200, UnitIlluminance.lux);
    const result = illuminance1.subtract(illuminance2);
    expect(result.value).toBe(300);
    expect(result.unit).toBe(UnitIlluminance.lux);
  });

  // Test handling of edge cases such as zero and negative values
  test('Zero illuminance', () => {
    const illuminanceZero = new Measurement(0, UnitIlluminance.lux);
    expect(illuminanceZero.value).toBe(0);
    expect(illuminanceZero.unit).toBe(UnitIlluminance.lux);
  });

  test('Negative illuminance', () => {
    const illuminanceNegative = new Measurement(-100, UnitIlluminance.lux);
    expect(illuminanceNegative.value).toBe(-100);
    expect(illuminanceNegative.unit).toBe(UnitIlluminance.lux);
  });

  // Although conversions are not applicable, we'll include a simple test to reflect the typical usage of the unit
  test('Identity conversion for illuminance', () => {
    const illuminance = new Measurement(100, UnitIlluminance.lux);
    const converted = illuminance.converted(UnitIlluminance.lux);  // No conversion needed, but for formalities
    expect(converted.value).toBe(100);
    expect(converted.unit).toBe(UnitIlluminance.lux);
  });

  // Test labels for clarity and accuracy
  test('Labels for illuminance', () => {
    const illuminance = new Measurement(100, UnitIlluminance.lux);
    expect(illuminance.shortLabel).toBe('100 lx');
    expect(illuminance.longLabel).toBe('100 Lux');
  });
});