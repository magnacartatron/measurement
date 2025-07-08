// tests/UnitAngle.test.ts

import { Measurement } from '../src/Measurement';
import { UnitAngle } from '../src/units/UnitAngle';

describe('UnitAngle Tests', () => {
  // Test creating Measurement with degrees
  test('Creating Measurement with degrees', () => {
    const angle = new Measurement(90, UnitAngle.degrees);
    expect(angle.value).toBe(90);
    expect(angle.unit).toBe(UnitAngle.degrees);
  });

  // Test creating Measurement with radians
  test('Creating Measurement with radians', () => {
    const angle = new Measurement(Math.PI, UnitAngle.radians);
    expect(angle.value).toBe(Math.PI);
    expect(angle.unit).toBe(UnitAngle.radians);
  });

  // Test conversions between units

  test('Conversion from degrees to radians', () => {
    const angleInDegrees = new Measurement(180, UnitAngle.degrees);
    const angleInRadians = angleInDegrees.converted(UnitAngle.radians);
    expect(angleInRadians.value).toBeCloseTo(Math.PI, 5);
    expect(angleInRadians.unit).toBe(UnitAngle.radians);
  });

  test('Conversion from radians to degrees', () => {
    const angleInRadians = new Measurement(Math.PI / 2, UnitAngle.radians);
    const angleInDegrees = angleInRadians.converted(UnitAngle.degrees);
    expect(angleInDegrees.value).toBeCloseTo(90, 3);
    expect(angleInDegrees.unit).toBe(UnitAngle.degrees);
  });

  test('Conversion from degrees to arcMinutes', () => {
    const angleInDegrees = new Measurement(1, UnitAngle.degrees);
    const angleInArcMinutes = angleInDegrees.converted(UnitAngle.arcMinutes);
    expect(angleInArcMinutes.value).toBeCloseTo(60, 3);
    expect(angleInArcMinutes.unit).toBe(UnitAngle.arcMinutes);
  });

  test('Conversion from degrees to arcSeconds', () => {
    const angleInDegrees = new Measurement(1, UnitAngle.degrees);
    const angleInArcSeconds = angleInDegrees.converted(UnitAngle.arcSeconds);
    expect(angleInArcSeconds.value).toBeCloseTo(3600, 5);
    expect(angleInArcSeconds.unit).toBe(UnitAngle.arcSeconds);
  });

  test('Conversion from degrees to gradians', () => {
    const angleInDegrees = new Measurement(90, UnitAngle.degrees);
    const angleInGradians = angleInDegrees.converted(UnitAngle.gradians);
    expect(angleInGradians.value).toBeCloseTo(100, 5);
    expect(angleInGradians.unit).toBe(UnitAngle.gradians);
  });

  test('Conversion from degrees to revolutions', () => {
    const angleInDegrees = new Measurement(360, UnitAngle.degrees);
    const angleInRevolutions = angleInDegrees.converted(UnitAngle.revolutions);
    expect(angleInRevolutions.value).toBeCloseTo(1, 5);
    expect(angleInRevolutions.unit).toBe(UnitAngle.revolutions);
  });

  // Test adding angles with same units
  test('Adding angles with same units (degrees)', () => {
    const angle1 = new Measurement(45, UnitAngle.degrees);
    const angle2 = new Measurement(30, UnitAngle.degrees);
    const result = angle1.add(angle2);
    expect(result.value).toBe(75);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test adding angles with different units
  test('Adding angles with different units (degrees and radians)', () => {
    const angleDegrees = new Measurement(90, UnitAngle.degrees);
    const angleRadians = new Measurement(Math.PI / 2, UnitAngle.radians);
    const result = angleDegrees.add(angleRadians);
    expect(result.value).toBeCloseTo(180, 5);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test subtracting angles with same units
  test('Subtracting angles with same units (degrees)', () => {
    const angle1 = new Measurement(90, UnitAngle.degrees);
    const angle2 = new Measurement(30, UnitAngle.degrees);
    const result = angle1.subtract(angle2);
    expect(result.value).toBe(60);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test subtracting angles with different units
  test('Subtracting angles with different units (degrees and radians)', () => {
    const angleDegrees = new Measurement(180, UnitAngle.degrees);
    const angleRadians = new Measurement(Math.PI, UnitAngle.radians);
    const result = angleDegrees.subtract(angleRadians);
    expect(result.value).toBeCloseTo(0, 5);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test comparisons (equals, greaterThan, lessThan, etc.)
  test('Comparing equal angles', () => {
    const angle1 = new Measurement(180, UnitAngle.degrees);
    const angle2 = new Measurement(Math.PI, UnitAngle.radians);
    expect(angle1.equals(angle2)).toBe(true);
    expect(angle1.lessThan(angle2)).toBe(false);
    expect(angle1.greaterThan(angle2)).toBe(false);
    expect(angle1.lessThanOrEqual(angle2)).toBe(true);
    expect(angle1.greaterThanOrEqual(angle2)).toBe(true);
  });

  test('Comparing unequal angles', () => {
    const angle1 = new Measurement(90, UnitAngle.degrees);
    const angle2 = new Measurement(Math.PI, UnitAngle.radians);
    expect(angle1.equals(angle2)).toBe(false);
    expect(angle1.lessThan(angle2)).toBe(true);
    expect(angle1.greaterThan(angle2)).toBe(false);
  });

  // Test labels (shortLabel, longLabel)
  test('Labels for angles', () => {
    const angleDegrees = new Measurement(90, UnitAngle.degrees);
    expect(angleDegrees.shortLabel).toBe('90°');
    expect(angleDegrees.longLabel).toBe('90 Degrees');

    const angleRadians = new Measurement(Math.PI, UnitAngle.radians);
    // With intelligent formatting, Math.PI gets rounded to 2 decimal places
    expect(angleRadians.shortLabel).toBe('3.14 rad');
    expect(angleRadians.longLabel).toBe('3.14 Radians');
    
    // Test precise formatting when exact value is needed
    expect(angleRadians.getShortLabel(15)).toBe(`${Math.PI} rad`);
  });

  // Test edge cases (zero, negative, large numbers, decimal precision)
  test('Zero angle conversion', () => {
    const angleZero = new Measurement(0, UnitAngle.degrees);
    const converted = angleZero.converted(UnitAngle.radians);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitAngle.radians);
  });

  test('Negative angle conversion', () => {
    const angleNegative = new Measurement(-90, UnitAngle.degrees);
    const converted = angleNegative.converted(UnitAngle.radians);
    expect(converted.value).toBeCloseTo(-Math.PI / 2, 5);
    expect(converted.unit).toBe(UnitAngle.radians);
  });

  test('Large angle values', () => {
    const angleLarge = new Measurement(3600, UnitAngle.degrees);
    const converted = angleLarge.converted(UnitAngle.revolutions);
    expect(converted.value).toBeCloseTo(10, 5);
    expect(converted.unit).toBe(UnitAngle.revolutions);
  });

  test('Decimal angle values', () => {
    const angleDecimal = new Measurement(45.5, UnitAngle.degrees);
    const converted = angleDecimal.converted(UnitAngle.radians);
    expect(converted.value).toBeCloseTo(0.7941248, 5);
    expect(converted.unit).toBe(UnitAngle.radians);
  });

  // Test adding multiple units
  test('Adding degrees and arcMinutes', () => {
    const angleDegrees = new Measurement(1, UnitAngle.degrees);
    const angleArcMinutes = new Measurement(30, UnitAngle.arcMinutes);
    const result = angleDegrees.add(angleArcMinutes);
    expect(result.value).toBeCloseTo(1.5, 5);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test adding degrees and arcSeconds
  test('Adding degrees and arcSeconds', () => {
    const angleDegrees = new Measurement(1, UnitAngle.degrees);
    const angleArcSeconds = new Measurement(30, UnitAngle.arcSeconds);
    const result = angleDegrees.add(angleArcSeconds);
    expect(result.value).toBeCloseTo(1.008333, 5);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test conversion between arcMinutes and arcSeconds
  test('Conversion from arcMinutes to arcSeconds', () => {
    const angleArcMinutes = new Measurement(1, UnitAngle.arcMinutes);
    const angleArcSeconds = angleArcMinutes.converted(UnitAngle.arcSeconds);
    expect(angleArcSeconds.value).toBeCloseTo(60, 5);
    expect(angleArcSeconds.unit).toBe(UnitAngle.arcSeconds);
  });

  test('Conversion from arcSeconds to arcMinutes', () => {
    const angleArcSeconds = new Measurement(60, UnitAngle.arcSeconds);
    const angleArcMinutes = angleArcSeconds.converted(UnitAngle.arcMinutes);
    expect(angleArcMinutes.value).toBeCloseTo(1, 5);
    expect(angleArcMinutes.unit).toBe(UnitAngle.arcMinutes);
  });

  // Test static methods
  test('Static add method with different units', () => {
    const angle1 = new Measurement(180, UnitAngle.degrees);
    const angle2 = new Measurement(Math.PI / 2, UnitAngle.radians);
    const result = Measurement.add(angle1, angle2);
    expect(result.value).toBeCloseTo(270, 5);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  test('Static subtract method with different units', () => {
    const angle1 = new Measurement(360, UnitAngle.degrees);
    const angle2 = new Measurement(1, UnitAngle.revolutions);
    const result = Measurement.subtract(angle1, angle2);
    expect(result.value).toBeCloseTo(0, 5);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test comparisons with small differences
  test('Comparing nearly equal angles', () => {
    const angle1 = new Measurement(180, UnitAngle.degrees);
    const angle2 = new Measurement(180.0001, UnitAngle.degrees);
    expect(angle1.equals(angle2)).toBe(false);
    expect(angle1.lessThan(angle2)).toBe(true);
  });

  // Test that the converted value is correct for gradians to degrees
  test('Conversion from gradians to degrees', () => {
    const angleGradians = new Measurement(100, UnitAngle.gradians);
    const angleDegrees = angleGradians.converted(UnitAngle.degrees);
    expect(angleDegrees.value).toBeCloseTo(90, 5);
    expect(angleDegrees.unit).toBe(UnitAngle.degrees);
  });

  // Test that the converted value is correct for revolutions to degrees
  test('Conversion from revolutions to degrees', () => {
    const angleRevolutions = new Measurement(1, UnitAngle.revolutions);
    const angleDegrees = angleRevolutions.converted(UnitAngle.degrees);
    expect(angleDegrees.value).toBeCloseTo(360, 5);
    expect(angleDegrees.unit).toBe(UnitAngle.degrees);
  });

  // Test negative angles
  test('Negative angles in degrees and radians', () => {
    const angleDegrees = new Measurement(-45, UnitAngle.degrees);
    const angleRadians = angleDegrees.converted(UnitAngle.radians);
    expect(angleRadians.value).toBeCloseTo(-0.785398, 5);
    expect(angleRadians.unit).toBe(UnitAngle.radians);
  });

  // Test adding negative angles
  test('Adding negative angles', () => {
    const angle1 = new Measurement(-90, UnitAngle.degrees);
    const angle2 = new Measurement(180, UnitAngle.degrees);
    const result = angle1.add(angle2);
    expect(result.value).toBe(90);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test subtracting to get negative angle
  test('Subtracting angles resulting in negative angle', () => {
    const angle1 = new Measurement(30, UnitAngle.degrees);
    const angle2 = new Measurement(60, UnitAngle.degrees);
    const result = angle1.subtract(angle2);
    expect(result.value).toBe(-30);
    expect(result.unit).toBe(UnitAngle.degrees);
  });

  // Test large number of revolutions
  test('Large number of revolutions to degrees', () => {
    const angleRevolutions = new Measurement(1000, UnitAngle.revolutions);
    const angleDegrees = angleRevolutions.converted(UnitAngle.degrees);
    expect(angleDegrees.value).toBeCloseTo(360000, 5);
    expect(angleDegrees.unit).toBe(UnitAngle.degrees);
  });

  // Test decimal degrees to radians conversion
  test('Decimal degrees to radians', () => {
    const angleDegrees = new Measurement(33.3333, UnitAngle.degrees);
    const angleRadians = angleDegrees.converted(UnitAngle.radians);
    expect(angleRadians.value).toBeCloseTo(0.581776, 5);
    expect(angleRadians.unit).toBe(UnitAngle.radians);
  });
});