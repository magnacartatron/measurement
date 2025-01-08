// tests/UnitInformationStorage.test.ts

import { Measurement } from '../src/Measurement';
import { UnitInformationStorage } from '../src/units/UnitInformationStorage';

describe('UnitInformationStorage Tests', () => {
  // Test creating information storage measurements for each unit
  const testUnits = [
    { unit: UnitInformationStorage.bits, value: 1000, expected: 1000 },
    { unit: UnitInformationStorage.kilobits, value: 1, expected: 1000 },
    { unit: UnitInformationStorage.megabits, value: 1, expected: 1e6 },
    { unit: UnitInformationStorage.gigabits, value: 1, expected: 1e9 },
    { unit: UnitInformationStorage.terabits, value: 1, expected: 1e12 },
    { unit: UnitInformationStorage.petabits, value: 1, expected: 1e15 },
    { unit: UnitInformationStorage.exabits, value: 1, expected: 1e18 },
    { unit: UnitInformationStorage.zettabits, value: 1, expected: 1e21 },
    { unit: UnitInformationStorage.yottabits, value: 1, expected: 1e24 },
    { unit: UnitInformationStorage.kibibits, value: 1, expected: 1024 },
    { unit: UnitInformationStorage.mebibits, value: 1, expected: 1048576 },
    { unit: UnitInformationStorage.gibibits, value: 1, expected: 1024 ** 3 },
    { unit: UnitInformationStorage.tebibits, value: 1, expected: 1024 ** 4 },
    { unit: UnitInformationStorage.pebibits, value: 1, expected: 1024 ** 5 },
    { unit: UnitInformationStorage.exbibits, value: 1, expected: 1024 ** 6 },
    { unit: UnitInformationStorage.zebibits, value: 1, expected: 1024 ** 7 },
    { unit: UnitInformationStorage.yobibits, value: 1, expected: 1024 ** 8 },
  ];

  testUnits.forEach(({ unit, value, expected }) => {
    test(`Creating Measurement with ${unit.name}`, () => {
      const measurement = new Measurement(value, unit);
      expect(measurement.value).toBe(value);
      expect(measurement.unit).toBe(unit);
      // Convert to bits and check
      const convertedToBits = measurement.converted(UnitInformationStorage.bits);
      expect(convertedToBits.value).toBeCloseTo(expected, 0);
    });
  });

  // Test conversions between SI and IEC units
  test('Conversion from kilobits to kibibits', () => {
    const kilobits = new Measurement(1, UnitInformationStorage.kilobits);
    const convertedToKibibits = kilobits.converted(UnitInformationStorage.kibibits);
    expect(convertedToKibibits.value).toBeCloseTo(0.9765625, 5); // 1000 / 1024
  });

  test('Conversion from gibibits to gigabits', () => {
    const gibibits = new Measurement(1, UnitInformationStorage.gibibits);
    const convertedToGigabits = gibibits.converted(UnitInformationStorage.gigabits);
    expect(convertedToGigabits.value).toBeCloseTo(1.073741824, 5); // 1024**3 / 1e9
  });

  // Test arithmetic operations with information storage measurements
  test('Adding information storage with different units', () => {
    const bits = new Measurement(500, UnitInformationStorage.bits);
    const kibibits = new Measurement(1, UnitInformationStorage.kibibits);
    const result = bits.add(kibibits.converted(UnitInformationStorage.bits));
    expect(result.value).toBe(1524); // 500 + 1024
    expect(result.unit).toBe(UnitInformationStorage.bits);
  });

  test('Subtracting information storage with different units', () => {
    const mebibits = new Measurement(2, UnitInformationStorage.mebibits);
    const kilobits = new Measurement(1000, UnitInformationStorage.kilobits);
    const convertedKilobits = kilobits.converted(UnitInformationStorage.mebibits); // ≈0.9536743 Mib
    const result = mebibits.subtract(convertedKilobits); // 2 - 0.9536743 ≈1.0463257 Mib

    expect(result.value).toBeCloseTo(1.0463257, 5); // Corrected expected value
    expect(result.unit).toBe(UnitInformationStorage.mebibits);
});
  // Test edge cases such as zero and negative values
  test('Zero information storage', () => {
    const zeroBits = new Measurement(0, UnitInformationStorage.bits);
    expect(zeroBits.value).toBe(0);
    expect(zeroBits.unit).toBe(UnitInformationStorage.bits);
  });

  test('Negative information storage', () => {
    const negativeBits = new Measurement(-1000, UnitInformationStorage.bits);
    expect(negativeBits.value).toBe(-1000);
    expect(negativeBits.unit).toBe(UnitInformationStorage.bits);
  });

  // Test labels for clarity and accuracy
  test('Labels for information storage', () => {
    const bits = new Measurement(1024, UnitInformationStorage.bits);
    expect(bits.shortLabel).toBe('1024 b');
    expect(bits.longLabel).toBe('1024 Bits');
  });
});