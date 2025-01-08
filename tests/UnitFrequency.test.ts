// tests/UnitFrequency.test.ts

import { Measurement } from '../src/Measurement';
import { UnitFrequency } from '../src/units/UnitFrequency';

describe('UnitFrequency Tests', () => {
  // Test creating frequency measurements for each unit
  test('Creating Measurement with terahertz', () => {
    const frequency = new Measurement(2, UnitFrequency.terahertz);
    expect(frequency.value).toBe(2);
    expect(frequency.unit).toBe(UnitFrequency.terahertz);
  });

  test('Creating Measurement with gigahertz', () => {
    const frequency = new Measurement(3, UnitFrequency.gigahertz);
    expect(frequency.value).toBe(3);
    expect(frequency.unit).toBe(UnitFrequency.gigahertz);
  });

  test('Creating Measurement with megahertz', () => {
    const frequency = new Measurement(100, UnitFrequency.megahertz);
    expect(frequency.value).toBe(100);
    expect(frequency.unit).toBe(UnitFrequency.megahertz);
  });

  test('Creating Measurement with kilohertz', () => {
    const frequency = new Measurement(500, UnitFrequency.kilohertz);
    expect(frequency.value).toBe(500);
    expect(frequency.unit).toBe(UnitFrequency.kilohertz);
  });

  test('Creating Measurement with hertz', () => {
    const frequency = new Measurement(1000, UnitFrequency.hertz);
    expect(frequency.value).toBe(1000);
    expect(frequency.unit).toBe(UnitFrequency.hertz);
  });

  test('Creating Measurement with millihertz', () => {
    const frequency = new Measurement(2000, UnitFrequency.millihertz);
    expect(frequency.value).toBe(2000);
    expect(frequency.unit).toBe(UnitFrequency.millihertz);
  });

  test('Creating Measurement with microhertz', () => {
    const frequency = new Measurement(1e6, UnitFrequency.microhertz);
    expect(frequency.value).toBe(1e6);
    expect(frequency.unit).toBe(UnitFrequency.microhertz);
  });

  test('Creating Measurement with nanohertz', () => {
    const frequency = new Measurement(1e9, UnitFrequency.nanohertz);
    expect(frequency.value).toBe(1e9);
    expect(frequency.unit).toBe(UnitFrequency.nanohertz);
  });

  // Test conversions between units
  test('Conversion from hertz to kilohertz', () => {
    const frequencyInHertz = new Measurement(1000, UnitFrequency.hertz);
    const frequencyInKilohertz = frequencyInHertz.converted(UnitFrequency.kilohertz);
    expect(frequencyInKilohertz.value).toBe(1);
    expect(frequencyInKilohertz.unit).toBe(UnitFrequency.kilohertz);
  });

  test('Conversion from kilohertz to megahertz', () => {
    const frequencyInKilohertz = new Measurement(1000, UnitFrequency.kilohertz);
    const frequencyInMegahertz = frequencyInKilohertz.converted(UnitFrequency.megahertz);
    expect(frequencyInMegahertz.value).toBe(1);
    expect(frequencyInMegahertz.unit).toBe(UnitFrequency.megahertz);
  });

  // Test arithmetic operations with frequency measurements
  test('Adding frequencies with different units', () => {
    const frequencyInHertz = new Measurement(500, UnitFrequency.hertz);
    const frequencyInKilohertz = new Measurement(1, UnitFrequency.kilohertz);
    const result = frequencyInHertz.add(frequencyInKilohertz.converted(UnitFrequency.hertz));
    expect(result.value).toBe(1500);
    expect(result.unit).toBe(UnitFrequency.hertz);
  });

  test('Subtracting frequencies with different units', () => {
    const frequencyInHertz = new Measurement(2000, UnitFrequency.hertz);
    const frequencyInKilohertz = new Measurement(1, UnitFrequency.kilohertz);
    const result = frequencyInHertz.subtract(frequencyInKilohertz.converted(UnitFrequency.hertz));
    expect(result.value).toBe(1000);
    expect(result.unit).toBe(UnitFrequency.hertz);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal frequencies', () => {
    const frequency1 = new Measurement(1000, UnitFrequency.hertz);
    const frequency2 = new Measurement(1, UnitFrequency.kilohertz);
    expect(frequency1.equals(frequency2)).toBe(true);
    expect(frequency1.lessThan(frequency2)).toBe(false);
    expect(frequency1.greaterThan(frequency2)).toBe(false);
  });

  test('Comparing unequal frequencies', () => {
    const frequency1 = new Measurement(1500, UnitFrequency.hertz);
    const frequency2 = new Measurement(1, UnitFrequency.kilohertz);
    expect(frequency1.equals(frequency2)).toBe(false);
    expect(frequency1.greaterThan(frequency2)).toBe(true);
    expect(frequency1.lessThan(frequency2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for frequency', () => {
    const frequency = new Measurement(2, UnitFrequency.terahertz);
    expect(frequency.shortLabel).toBe('2 THz');
    expect(frequency.longLabel).toBe('2 Terahertz');
  });

  // Edge cases such as zero and negative values
  test('Zero frequency conversion', () => {
    const frequencyZero = new Measurement(0, UnitFrequency.hertz);
    const converted = frequencyZero.converted(UnitFrequency.kilohertz);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitFrequency.kilohertz);
  });

  test('Negative frequency conversion', () => {
    const frequencyNegative = new Measurement(-100, UnitFrequency.hertz);
    const converted = frequencyNegative.converted(UnitFrequency.kilohertz);
    expect(converted.value).toBe(-0.1);
    expect(converted.unit).toBe(UnitFrequency.kilohertz);
  });
});