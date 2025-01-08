// tests/UnitEnergy.test.ts

import { Measurement } from '../src/Measurement';
import { UnitEnergy } from '../src/units/UnitEnergy';

describe('UnitEnergy Tests', () => {
  // Test creating energy measurements for each unit
  test('Creating Measurement with joules', () => {
    const energy = new Measurement(150, UnitEnergy.joules);
    expect(energy.value).toBe(150);
    expect(energy.unit).toBe(UnitEnergy.joules);
  });

  test('Creating Measurement with kilojoules', () => {
    const energy = new Measurement(2, UnitEnergy.kilojoules);
    expect(energy.value).toBe(2);
    expect(energy.unit).toBe(UnitEnergy.kilojoules);
  });

  test('Creating Measurement with calories', () => {
    const energy = new Measurement(100, UnitEnergy.calories);
    expect(energy.value).toBe(100);
    expect(energy.unit).toBe(UnitEnergy.calories);
  });

  test('Creating Measurement with kilocalories', () => {
    const energy = new Measurement(5, UnitEnergy.kilocalories);
    expect(energy.value).toBe(5);
    expect(energy.unit).toBe(UnitEnergy.kilocalories);
  });

  test('Creating Measurement with kilowatt hours', () => {
    const energy = new Measurement(1, UnitEnergy.kilowattHours);
    expect(energy.value).toBe(1);
    expect(energy.unit).toBe(UnitEnergy.kilowattHours);
  });

  // Test conversions between units
  test('Conversion from joules to kilojoules', () => {
    const energyInJoules = new Measurement(1000, UnitEnergy.joules);
    const energyInKilojoules = energyInJoules.converted(UnitEnergy.kilojoules);
    expect(energyInKilojoules.value).toBe(1);
    expect(energyInKilojoules.unit).toBe(UnitEnergy.kilojoules);
  });

  test('Conversion from kilojoules to joules', () => {
    const energyInKilojoules = new Measurement(1, UnitEnergy.kilojoules);
    const energyInJoules = energyInKilojoules.converted(UnitEnergy.joules);
    expect(energyInJoules.value).toBe(1000);
    expect(energyInJoules.unit).toBe(UnitEnergy.joules);
  });

  // Test arithmetic operations with energy measurements
  test('Adding energies with different units', () => {
    const energyInJoules = new Measurement(500, UnitEnergy.joules);
    const energyInKilojoules = new Measurement(1, UnitEnergy.kilojoules);
    const result = energyInJoules.add(energyInKilojoules.converted(UnitEnergy.joules));
    expect(result.value).toBe(1500);
    expect(result.unit).toBe(UnitEnergy.joules);
  });

  test('Subtracting energies with different units', () => {
    const energyInJoules = new Measurement(1500, UnitEnergy.joules);
    const energyInKilojoules = new Measurement(1, UnitEnergy.kilojoules);
    const result = energyInJoules.subtract(energyInKilojoules.converted(UnitEnergy.joules));
    expect(result.value).toBe(500);
    expect(result.unit).toBe(UnitEnergy.joules);
  });

  // Test comparisons (equality, greater than, less than)
  test('Comparing equal energies', () => {
    const energy1 = new Measurement(4184, UnitEnergy.joules);
    const energy2 = new Measurement(1, UnitEnergy.kilocalories);
    expect(energy1.equals(energy2)).toBe(true);
    expect(energy1.lessThan(energy2)).toBe(false);
    expect(energy1.greaterThan(energy2)).toBe(false);
  });

  test('Comparing unequal energies', () => {
    const energy1 = new Measurement(5000, UnitEnergy.joules);
    const energy2 = new Measurement(1, UnitEnergy.kilocalories);
    expect(energy1.equals(energy2)).toBe(false);
    expect(energy1.greaterThan(energy2)).toBe(true);
    expect(energy1.lessThan(energy2)).toBe(false);
  });

  // Test labels for clarity and accuracy
  test('Labels for energy', () => {
    const energy = new Measurement(3, UnitEnergy.kilocalories);
    expect(energy.shortLabel).toBe('3 kCal');
    expect(energy.longLabel).toBe('3 Kilocalories');
  });

  // Edge cases such as zero and negative values
  test('Zero energy conversion', () => {
    const energyZero = new Measurement(0, UnitEnergy.joules);
    const converted = energyZero.converted(UnitEnergy.kilocalories);
    expect(converted.value).toBe(0);
    expect(converted.unit).toBe(UnitEnergy.kilocalories);
  });

  test('Negative energy conversion', () => {
    const energyNegative = new Measurement(-100, UnitEnergy.calories);
    const converted = energyNegative.converted(UnitEnergy.joules);
    expect(converted.value).toBeCloseTo(-418.4, 3);
    expect(converted.unit).toBe(UnitEnergy.joules);
  });
});