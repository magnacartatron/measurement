// tests/UnitDuration.test.ts

import { Measurement } from '../src/Measurement';
import { UnitDuration } from '../src/units/UnitDuration';

describe('UnitDuration Tests', () => {
  // Test creating duration measurements for each unit
  test('Creating Measurement with seconds', () => {
    const duration = new Measurement(30, UnitDuration.seconds);
    expect(duration.value).toBe(30);
    expect(duration.unit).toBe(UnitDuration.seconds);
  });

  test('Creating Measurement with minutes', () => {
    const duration = new Measurement(2, UnitDuration.minutes);
    expect(duration.value).toBe(2);
    expect(duration.unit).toBe(UnitDuration.minutes);
  });

  test('Creating Measurement with hours', () => {
    const duration = new Measurement(1, UnitDuration.hours);
    expect(duration.value).toBe(1);
    expect(duration.unit).toBe(UnitDuration.hours);
  });

  // Test conversions between units
  test('Conversion from seconds to minutes', () => {
    const durationInSeconds = new Measurement(120, UnitDuration.seconds);
    const durationInMinutes = durationInSeconds.converted(UnitDuration.minutes);
    expect(durationInMinutes.value).toBe(2);
    expect(durationInMinutes.unit).toBe(UnitDuration.minutes);
  });

  test('Conversion from minutes to hours', () => {
    const durationInMinutes = new Measurement(60, UnitDuration.minutes);
    const durationInHours = durationInMinutes.converted(UnitDuration.hours);
    expect(durationInHours.value).toBe(1);
    expect(durationInHours.unit).toBe(UnitDuration.hours);
  });

  test('Conversion from hours to seconds', () => {
    const durationInHours = new Measurement(1, UnitDuration.hours);
    const durationInSeconds = durationInHours.converted(UnitDuration.seconds);
    expect(durationInSeconds.value).toBe(3600);
    expect(durationInSeconds.unit).toBe(UnitDuration.seconds);
  });

  // Test arithmetic operations with duration measurements
  test('Adding durations with different units', () => {
    const durationInMinutes = new Measurement(45, UnitDuration.minutes);
    const durationInSeconds = new Measurement(30, UnitDuration.seconds);
    const result = durationInMinutes.add(durationInSeconds.converted(UnitDuration.minutes));
    expect(result.value).toBe(45.5);
    expect(result.unit).toBe(UnitDuration.minutes);
  });

  test('Subtracting durations with different units', () => {
    const durationInHours = new Measurement(2, UnitDuration.hours);
    const durationInMinutes = new Measurement(30, UnitDuration.minutes);
    const result = durationInHours.subtract(durationInMinutes.converted(UnitDuration.hours));
    expect(result.value).toBe(1.5);
    expect(result.unit).toBe(UnitDuration.hours);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal durations', () => {
    const duration1 = new Measurement(60, UnitDuration.seconds);
    const duration2 = new Measurement(1, UnitDuration.minutes);
    expect(duration1.equals(duration2)).toBe(true);
    expect(duration1.lessThan(duration2)).toBe(false);
    expect(duration1.greaterThan(duration2)).toBe(false);
  });

  test('Comparing unequal durations', () => {
    const duration1 = new Measurement(120, UnitDuration.minutes);
    const duration2 = new Measurement(2, UnitDuration.hours);
    expect(duration1.equals(duration2)).toBe(true);
    expect(duration1.greaterThan(duration2)).toBe(false);
    expect(duration1.lessThan(duration2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for durations', () => {
    const duration = new Measurement(5, UnitDuration.hours);
    expect(duration.shortLabel).toBe('5 hr');
    expect(duration.longLabel).toBe('5 Hours');
  });

  // Edge cases such as zero and negative values
  test('Zero duration conversion', () => {
    const durationZero = new Measurement(0, UnitDuration.seconds);
    const converted = durationZero.converted(UnitDuration.hours);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitDuration.hours);
  });

  test('Negative duration conversion', () => {
    const durationNegative = new Measurement(-30, UnitDuration.minutes);
    const converted = durationNegative.converted(UnitDuration.hours);
    expect(converted.value).toBe(-0.5);
    expect(converted.unit).toBe(UnitDuration.hours);
  });
});