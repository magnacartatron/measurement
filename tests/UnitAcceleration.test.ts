// tests/UnitAcceleration.test.ts

import { Measurement } from '../src/Measurement';
import { UnitAcceleration } from '../src/units/UnitAcceleration';

describe('UnitAcceleration Tests', () => {
  test('Creating Measurement with meters per second squared', () => {
    const acceleration = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    expect(acceleration.value).toBe(9.81);
    expect(acceleration.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Creating Measurement with gravity', () => {
    const acceleration = new Measurement(1, UnitAcceleration.gravity);
    expect(acceleration.value).toBe(1);
    expect(acceleration.unit).toBe(UnitAcceleration.gravity);
  });

  test('Conversion from meters per second squared to gravity', () => {
    const accelerationInMs2 = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const accelerationInG = accelerationInMs2.converted(
      UnitAcceleration.gravity
    );
    expect(accelerationInG.value).toBeCloseTo(1, 5);
    expect(accelerationInG.unit).toBe(UnitAcceleration.gravity);
  });

  test('Conversion from gravity to meters per second squared', () => {
    const accelerationInG = new Measurement(
      1,
      UnitAcceleration.gravity
    );
    const accelerationInMs2 = accelerationInG.converted(
      UnitAcceleration.metersPerSecondSquared
    );
    expect(accelerationInMs2.value).toBeCloseTo(9.81, 5);
    expect(accelerationInMs2.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Adding accelerations with same unit', () => {
    const acceleration1 = new Measurement(
      5,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      3,
      UnitAcceleration.metersPerSecondSquared
    );
    const result = acceleration1.add(acceleration2);
    expect(result.value).toBe(8);
    expect(result.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Adding accelerations with different units', () => {
    const acceleration1 = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      1,
      UnitAcceleration.gravity
    );
    const result = acceleration1.add(acceleration2);
    expect(result.value).toBeCloseTo(19.62, 2);
    expect(result.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Subtracting accelerations with same unit', () => {
    const acceleration1 = new Measurement(
      5,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      3,
      UnitAcceleration.metersPerSecondSquared
    );
    const result = acceleration1.subtract(acceleration2);
    expect(result.value).toBe(2);
    expect(result.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Subtracting accelerations with different units', () => {
    const acceleration1 = new Measurement(
      19.62,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      1,
      UnitAcceleration.gravity
    );
    const result = acceleration1.subtract(acceleration2);
    expect(result.value).toBeCloseTo(9.81, 2);
    expect(result.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Comparing equal accelerations', () => {
    const acceleration1 = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      1,
      UnitAcceleration.gravity
    );
    expect(acceleration1.equals(acceleration2)).toBe(true);
    expect(acceleration1.greaterThan(acceleration2)).toBe(
      false
    );
    expect(acceleration1.lessThan(acceleration2)).toBe(false);
    expect(
      acceleration1.greaterThanOrEqual(acceleration2)
    ).toBe(true);
    expect(
      acceleration1.lessThanOrEqual(acceleration2)
    ).toBe(true);
  });

  test('Comparing unequal accelerations', () => {
    const acceleration1 = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      1.1,
      UnitAcceleration.gravity
    );
    expect(acceleration1.equals(acceleration2)).toBe(false);
    expect(acceleration1.lessThan(acceleration2)).toBe(true);
    expect(acceleration1.greaterThan(acceleration2)).toBe(
      false
    );
  });

  test('Labels for accelerations', () => {
    const acceleration = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    expect(acceleration.shortLabel).toBe('9.81 m/s²');
    expect(acceleration.longLabel).toBe(
      '9.81 Meters Per Second Squared'
    );

    const accelerationG = new Measurement(
      1,
      UnitAcceleration.gravity
    );
    expect(accelerationG.shortLabel).toBe('1 g');
    expect(accelerationG.longLabel).toBe('1 Gravity');
  });

  test('Static add method with different units', () => {
    const acceleration1 = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      1,
      UnitAcceleration.gravity
    );
    const result = Measurement.add(acceleration1, acceleration2);
    expect(result.value).toBeCloseTo(19.62, 2);
    expect(result.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Static subtract method with different units', () => {
    const acceleration1 = new Measurement(
      19.62,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      1,
      UnitAcceleration.gravity
    );
    const result = Measurement.subtract(
      acceleration1,
      acceleration2
    );
    expect(result.value).toBeCloseTo(9.81, 2);
    expect(result.unit).toBe(
      UnitAcceleration.metersPerSecondSquared
    );
  });

  test('Conversion of zero acceleration', () => {
    const accelerationZero = new Measurement(
      0,
      UnitAcceleration.metersPerSecondSquared
    );
    const converted = accelerationZero.converted(
      UnitAcceleration.gravity
    );
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitAcceleration.gravity);
  });

  test('Negative acceleration conversion', () => {
    const accelerationNegative = new Measurement(
      -9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const converted = accelerationNegative.converted(
      UnitAcceleration.gravity
    );
    expect(converted.value).toBeCloseTo(-1, 5);
    expect(converted.unit).toBe(UnitAcceleration.gravity);
  });

  test('Large acceleration values', () => {
    const largeValue = 1e6;
    const accelerationLarge = new Measurement(
      largeValue,
      UnitAcceleration.metersPerSecondSquared
    );
    const converted = accelerationLarge.converted(
      UnitAcceleration.gravity
    );
    expect(converted.value).toBeCloseTo(largeValue / 9.81, 2);
    expect(converted.unit).toBe(UnitAcceleration.gravity);
  });

  test('Decimal acceleration values', () => {
    const accelerationDecimal = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const converted = accelerationDecimal.converted(
      UnitAcceleration.gravity
    );
    expect(converted.value).toBeCloseTo(1.0, 4);
    expect(converted.unit).toBe(UnitAcceleration.gravity);
  });

  test('Comparing nearly equal accelerations', () => {
    const acceleration1 = new Measurement(
      9.81,
      UnitAcceleration.metersPerSecondSquared
    );
    const acceleration2 = new Measurement(
      9.8101,
      UnitAcceleration.metersPerSecondSquared
    );
    expect(acceleration1.equals(acceleration2)).toBe(false);
    expect(acceleration1.lessThan(acceleration2)).toBe(true);
  });

  test('Comparing accelerations with different units', () => {
    const acceleration1 = new Measurement(
      2,
      UnitAcceleration.gravity
    );
    const acceleration2 = new Measurement(
      19.62,
      UnitAcceleration.metersPerSecondSquared
    );
    expect(acceleration1.equals(acceleration2)).toBe(true);
    expect(acceleration1.greaterThan(acceleration2)).toBe(
      false
    );
    expect(acceleration1.lessThanOrEqual(acceleration2)).toBe(
      true
    );
  });
});