import { Measurement } from '../src/Measurement';
import { UnitLength } from '../src/units/UnitLength';
import { UnitVolume } from '../src/units/UnitVolume';

describe('UnitVolume Tests', () => {
  // Test creating Measurement with liters
  test('Creating Measurement with liters', () => {
    const volume = new Measurement(1, UnitVolume.liters);
    expect(volume.value).toBe(1);
    expect(volume.unit).toBe(UnitVolume.liters);
  });

  // Test creating Measurement with gallons
  test('Creating Measurement with gallons', () => {
    const volume = new Measurement(1, UnitVolume.gallons);
    expect(volume.value).toBe(1);
    expect(volume.unit).toBe(UnitVolume.gallons);
  });

  // Test conversions between units
  test('Conversion from liters to gallons', () => {
    const volumeInLiters = new Measurement(3.78541, UnitVolume.liters);
    const volumeInGallons = volumeInLiters.converted(UnitVolume.gallons);
    expect(volumeInGallons.value).toBeCloseTo(1, 5);
    expect(volumeInGallons.unit).toBe(UnitVolume.gallons);
  });

  test('Conversion from gallons to liters', () => {
    const volumeInGallons = new Measurement(1, UnitVolume.gallons);
    const volumeInLiters = volumeInGallons.converted(UnitVolume.liters);
    expect(volumeInLiters.value).toBeCloseTo(3.78541, 5);
    expect(volumeInLiters.unit).toBe(UnitVolume.liters);
  });

  // Test adding volumes with same units
  test('Adding volumes with same units (liters)', () => {
    const volume1 = new Measurement(1, UnitVolume.liters);
    const volume2 = new Measurement(2, UnitVolume.liters);
    const result = volume1.add(volume2);
    expect(result.value).toBe(3);
    expect(result.unit).toBe(UnitVolume.liters);
  });

  // Test adding volumes with different units
  test('Adding volumes with different units (liters and gallons)', () => {
    const volumeLiters = new Measurement(1, UnitVolume.liters);
    const volumeGallons = new Measurement(1, UnitVolume.gallons);
    const result = volumeLiters.add(volumeGallons.converted(UnitVolume.liters));
    expect(result.value).toBeCloseTo(4.78541, 5);
    expect(result.unit).toBe(UnitVolume.liters);
  });

  // Test subtracting volumes with same units
  test('Subtracting volumes with same units (liters)', () => {
    const volume1 = new Measurement(3, UnitVolume.liters);
    const volume2 = new Measurement(1, UnitVolume.liters);
    const result = volume1.subtract(volume2);
    expect(result.value).toBe(2);
    expect(result.unit).toBe(UnitVolume.liters);
  });

  // Test subtracting volumes with different units
  test('Subtracting volumes with different units (liters and gallons)', () => {
    const volumeLiters = new Measurement(10, UnitVolume.liters);
    const volumeGallons = new Measurement(1, UnitVolume.gallons);
    const result = volumeLiters.subtract(volumeGallons.converted(UnitVolume.liters));
    expect(result.value).toBeCloseTo(6.21459, 5);
    expect(result.unit).toBe(UnitVolume.liters);
  });

  // Test error handling for unsupported conversions
  test('Error on unsupported unit conversion', () => {
    const volumeLiters = new Measurement(10, UnitVolume.liters);
    expect(() => volumeLiters.converted(UnitLength.meters)).toThrow("Cannot convert from Liters (UnitVolume) to Meters (UnitLength): incompatible unit types.");
  });

  // Edge cases for zero, negative, and large values
  test('Handling zero volume', () => {
    const zeroVolume = new Measurement(0, UnitVolume.liters);
    expect(zeroVolume.converted(UnitVolume.gallons).value).toBe(0);
  });

  test('Handling negative volume', () => {
    const negativeVolume = new Measurement(-5, UnitVolume.liters);
    expect(negativeVolume.value).toBe(-5);
  });

  test('Handling large volume values', () => {
    const largeVolume = new Measurement(1e6, UnitVolume.liters);
    expect(largeVolume.converted(UnitVolume.megaliters).value).toBe(1);
  });
});