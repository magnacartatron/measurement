// tests/UnitConcentrationMass.test.ts

import { Measurement } from '../src/Measurement';
import { UnitConcentrationMass } from '../src/units/UnitConcentrationMass';

describe('UnitConcentrationMass Tests', () => {
  // Define molar mass of glucose
  const glucoseMolarMass = 180.156; // g/mol
  const unitMillimolesPerLiter = UnitConcentrationMass.millimolesPerLiter(glucoseMolarMass);

  // Test creating measurements for each unit
  test('Creating Measurement with grams per liter', () => {
    const concentration = new Measurement(100, UnitConcentrationMass.gramsPerLiter);
    expect(concentration.value).toBe(100);
    expect(concentration.unit).toBe(UnitConcentrationMass.gramsPerLiter);
  });

  test('Creating Measurement with milligrams per deciliter', () => {
    const concentration = new Measurement(100, UnitConcentrationMass.milligramsPerDeciliter);
    expect(concentration.value).toBe(100);
    expect(concentration.unit).toBe(UnitConcentrationMass.milligramsPerDeciliter);
  });

  test('Creating Measurement with millimoles per liter', () => {
    const concentration = new Measurement(1, unitMillimolesPerLiter);
    expect(concentration.value).toBe(1);
    expect(concentration.unit.name).toBe("Millimoles Per Liter");
    expect(concentration.unit.symbol).toBe("mmol/L");
  });

  // Corrected Conversion Tests
  test('Conversion from grams per liter to milligrams per deciliter', () => {
    const gramsPerLiter = new Measurement(1, UnitConcentrationMass.gramsPerLiter);
    const milligramsPerDeciliter = gramsPerLiter.converted(UnitConcentrationMass.milligramsPerDeciliter);
    expect(milligramsPerDeciliter.value).toBeCloseTo(100, 5); // 1 g/L = 100 mg/dL
    expect(milligramsPerDeciliter.unit).toBe(UnitConcentrationMass.milligramsPerDeciliter);
  });

  test('Conversion from milligrams per deciliter to grams per liter', () => {
    const milligramsPerDeciliter = new Measurement(100, UnitConcentrationMass.milligramsPerDeciliter);
    const gramsPerLiter = milligramsPerDeciliter.converted(UnitConcentrationMass.gramsPerLiter);
    expect(gramsPerLiter.value).toBeCloseTo(1, 5); // 100 mg/dL = 1 g/L
    expect(gramsPerLiter.unit).toBe(UnitConcentrationMass.gramsPerLiter);
  });

  test('Conversion from grams per liter to millimoles per liter (glucose)', () => {
    const gramsPerLiter = new Measurement(180.156, UnitConcentrationMass.gramsPerLiter);
    const millimolesPerLiter = gramsPerLiter.converted(unitMillimolesPerLiter);
    expect(millimolesPerLiter.value).toBeCloseTo(1000, 5); // 180.156 g/L = 1000 mmol/L
    expect(millimolesPerLiter.unit).toBe(unitMillimolesPerLiter);
  });

  test('Conversion from millimoles per liter to grams per liter (glucose)', () => {
    const millimolesPerLiter = new Measurement(1, unitMillimolesPerLiter);
    const gramsPerLiter = millimolesPerLiter.converted(UnitConcentrationMass.gramsPerLiter);
    expect(gramsPerLiter.value).toBeCloseTo(0.180156, 5); // 1 mmol/L = 0.180156 g/L
    expect(gramsPerLiter.unit).toBe(UnitConcentrationMass.gramsPerLiter);
  });

  // Test arithmetic operations with concentration measurements
  test('Adding concentrations with the same unit', () => {
    const concentration1 = new Measurement(50, UnitConcentrationMass.gramsPerLiter);
    const concentration2 = new Measurement(30, UnitConcentrationMass.gramsPerLiter);
    const result = concentration1.add(concentration2);
    expect(result.value).toBe(80);
    expect(result.unit).toBe(UnitConcentrationMass.gramsPerLiter);
  });

  test('Subtracting concentrations with the same unit', () => {
    const concentration1 = new Measurement(50, UnitConcentrationMass.gramsPerLiter);
    const concentration2 = new Measurement(20, UnitConcentrationMass.gramsPerLiter);
    const result = concentration1.subtract(concentration2);
    expect(result.value).toBe(30);
    expect(result.unit).toBe(UnitConcentrationMass.gramsPerLiter);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal concentrations', () => {
    const concentration1 = new Measurement(100, UnitConcentrationMass.milligramsPerDeciliter);
    const concentration2 = new Measurement(1, UnitConcentrationMass.gramsPerLiter);
    expect(concentration1.equals(concentration2)).toBe(true);
    expect(concentration1.lessThan(concentration2)).toBe(false);
    expect(concentration1.greaterThan(concentration2)).toBe(false);
  });

  test('Comparing unequal concentrations', () => {
    const concentration1 = new Measurement(1, UnitConcentrationMass.gramsPerLiter); // 1 g/L = 1000 mmol/L
    const concentration2 = new Measurement(1, unitMillimolesPerLiter);             // 1 mmol/L = 0.180156 g/L
    expect(concentration1.equals(concentration2)).toBe(false);
    expect(concentration1.greaterThan(concentration2)).toBe(true);
    expect(concentration1.lessThan(concentration2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for concentrations', () => {
    const concentration = new Measurement(100, UnitConcentrationMass.gramsPerLiter);
    expect(concentration.shortLabel).toBe('100 g/L');
    expect(concentration.longLabel).toBe('100 Grams Per Liter');
  });

  // Edge cases such as zero and negative values
  test('Zero concentration conversion', () => {
    const concentrationZero = new Measurement(0, UnitConcentrationMass.gramsPerLiter);
    const converted = concentrationZero.converted(UnitConcentrationMass.milligramsPerDeciliter);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitConcentrationMass.milligramsPerDeciliter);
  });

  test('Negative concentration conversion', () => {
    const concentrationNegative = new Measurement(-1, UnitConcentrationMass.gramsPerLiter);
    const converted = concentrationNegative.converted(UnitConcentrationMass.milligramsPerDeciliter);
    expect(converted.value).toBeCloseTo(-100, 5); // -1 g/L = -100 mg/dL
    expect(converted.unit).toBe(UnitConcentrationMass.milligramsPerDeciliter);
  });
});