// tests/Unit.test.ts
import { Unit } from '../src/units/Unit';

describe('Unit Class Tests', () => {
  test('should initialize properties correctly', () => {
    const unit = new Unit('meter', 'm', 'length unit', 1);
    expect(unit.name).toBe('meter');
    expect(unit.symbol).toBe('m');
    expect(unit.description).toBe('length unit');
    expect(unit.baseUnitConversionFactor).toBe(1);
  });

  test('should set baseUnitConversionFactor correctly', () => {
    const unit = new Unit('kilometer', 'km', 'length unit', 1000);
    expect(unit.baseUnitConversionFactor).toBe(1000);
  });

});