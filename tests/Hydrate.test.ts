// tests/Hydrate.test.ts
import { Measurement, UnitEnergy } from '../src';

describe('Hydrate Test', () => {
  test('Should auto-hydrate kilocalories from MongoDB data', () => {
    const mongoData = {
      "value": 100,
      "unit": {
        "name": "Kilocalories",
        "symbol": "kCal",
        "description": "Unit of measure for energy",
        "baseUnitConversionFactor": 4184
      }
    };

    // Test auto-hydration (simplest approach)
    const hydratedMeasurement = Measurement.hydrateAuto(mongoData);
    console.log('Auto-hydrated measurement:', hydratedMeasurement);
    console.log('Value:', hydratedMeasurement.value);
    console.log('Unit name:', hydratedMeasurement.unit.name);
    console.log('Unit symbol:', hydratedMeasurement.unit.symbol);
    console.log('Short label:', hydratedMeasurement.shortLabel);

    // Verify the hydrated measurement
    expect(hydratedMeasurement.value).toBe(100);
    expect(hydratedMeasurement.unit.name).toBe('Kilocalories');
    expect(hydratedMeasurement.unit.symbol).toBe('kCal');
    expect(hydratedMeasurement.unit.baseUnitConversionFactor).toBe(4184);
    expect(hydratedMeasurement.shortLabel).toBe('100 kCal');

    // Test that all methods work
    const converted = hydratedMeasurement.converted(UnitEnergy.joules);
    console.log('Converted to joules:', converted.shortLabel);
    expect(converted.unit.symbol).toBe('J');

    // Test detection method (for advanced use cases)
    const detectedType = Measurement.detectUnitType(mongoData);
    console.log('Detected unit type:', detectedType);
    expect(detectedType).toBe('UnitEnergy');

    // Test specific hydration (when you want type safety)
    const specificHydration = Measurement.hydrate(UnitEnergy, mongoData);
    expect(specificHydration.shortLabel).toBe('100 kCal');
  });
});