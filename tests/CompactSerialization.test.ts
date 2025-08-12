// tests/CompactSerialization.test.ts
import { Measurement, UnitMass, UnitEnergy, UnitVolume, UnitTemperature } from '../src';
import { 
  CompactMeasurement, 
  CompactMassMeasurement, 
  CompactEnergyMeasurement, 
  CompactVolumeMeasurement,
  isCompactMeasurement,
  isCompactMassMeasurement,
  isCompactEnergyMeasurement,
  isCompactVolumeMeasurement
} from '../src/types/DatabaseTypes';
import { getUnitByTypeAndSymbol, getUnitType, isValidUnitSymbol, getAvailableSymbols } from '../src/UnitRegistry';

describe('Compact Serialization', () => {
  describe('toCompact()', () => {
    test('Should serialize mass measurement to compact format', () => {
      const measurement = new Measurement(234.4, UnitMass.grams);
      const compact = measurement.toCompact();
      
      expect(compact).toEqual({
        type: 'mass',
        unit: 'g',
        value: 234.4
      });
      
      expect(isCompactMeasurement(compact)).toBe(true);
      expect(isCompactMassMeasurement(compact)).toBe(true);
    });

    test('Should serialize energy measurement to compact format', () => {
      const measurement = new Measurement(100, UnitEnergy.kilocalories);
      const compact = measurement.toCompact();
      
      expect(compact).toEqual({
        type: 'energy',
        unit: 'kCal',
        value: 100
      });
      
      expect(isCompactMeasurement(compact)).toBe(true);
      expect(isCompactEnergyMeasurement(compact)).toBe(true);
    });

    test('Should serialize volume measurement to compact format', () => {
      const measurement = new Measurement(250, UnitVolume.milliliters);
      const compact = measurement.toCompact();
      
      expect(compact).toEqual({
        type: 'volume',
        unit: 'mL',
        value: 250
      });
      
      expect(isCompactMeasurement(compact)).toBe(true);
      expect(isCompactVolumeMeasurement(compact)).toBe(true);
    });

    test('Should handle different units of the same type', () => {
      const kg = new Measurement(1, UnitMass.kilograms);
      const mg = new Measurement(1000, UnitMass.milligrams);
      const oz = new Measurement(16, UnitMass.ounces);
      
      expect(kg.toCompact()).toEqual({ type: 'mass', unit: 'kg', value: 1 });
      expect(mg.toCompact()).toEqual({ type: 'mass', unit: 'mg', value: 1000 });
      expect(oz.toCompact()).toEqual({ type: 'mass', unit: 'oz', value: 16 });
    });

    test('Should handle temperature units', () => {
      const celsius = new Measurement(25, UnitTemperature.celsius);
      const compact = celsius.toCompact();
      
      expect(compact).toEqual({
        type: 'temperature',
        unit: '°C',
        value: 25
      });
    });
  });

  describe('fromCompact()', () => {
    test('Should deserialize mass measurement from compact format', () => {
      const compact: CompactMassMeasurement = {
        type: 'mass',
        unit: 'g',
        value: 234.4
      };
      
      const measurement = Measurement.fromCompact(compact);
      
      expect(measurement.value).toBe(234.4);
      expect(measurement.unit).toBe(UnitMass.grams);
      expect(measurement.shortLabel).toBe('234 g'); // Formatting removes trailing decimal
    });

    test('Should deserialize energy measurement from compact format', () => {
      const compact: CompactEnergyMeasurement = {
        type: 'energy',
        unit: 'kCal',
        value: 100
      };
      
      const measurement = Measurement.fromCompact(compact);
      
      expect(measurement.value).toBe(100);
      expect(measurement.unit).toBe(UnitEnergy.kilocalories);
      expect(measurement.shortLabel).toBe('100 kCal');
    });

    test('Should deserialize volume measurement from compact format', () => {
      const compact: CompactVolumeMeasurement = {
        type: 'volume',
        unit: 'mL',
        value: 250
      };
      
      const measurement = Measurement.fromCompact(compact);
      
      expect(measurement.value).toBe(250);
      expect(measurement.unit).toBe(UnitVolume.milliliters);
      expect(measurement.shortLabel).toBe('250 mL');
    });

    test('Should throw error for invalid unit symbol', () => {
      const invalidCompact: any = {
        type: 'mass',
        unit: 'invalid',
        value: 100
      };
      
      expect(() => Measurement.fromCompact(invalidCompact)).toThrow('Unknown unit: type="mass", symbol="invalid"');
    });

    test('Should throw error for mismatched type and unit', () => {
      const mismatchedCompact: any = {
        type: 'mass',
        unit: 'kCal', // Energy unit with mass type
        value: 100
      };
      
      expect(() => Measurement.fromCompact(mismatchedCompact)).toThrow('Unknown unit: type="mass", symbol="kCal"');
    });
  });

  describe('Round-trip conversion', () => {
    test('Should maintain data integrity through serialization/deserialization', () => {
      const original = new Measurement(456.789, UnitMass.kilograms);
      const compact = original.toCompact();
      const restored = Measurement.fromCompact(compact);
      
      expect(restored.value).toBe(original.value);
      expect(restored.unit).toBe(original.unit);
      expect(restored.shortLabel).toBe(original.shortLabel);
    });

    test('Should preserve measurement functionality after deserialization', () => {
      const original = new Measurement(1000, UnitMass.grams);
      const compact = original.toCompact();
      const restored = Measurement.fromCompact(compact);
      
      // Test conversion works
      const inKg = restored.converted(UnitMass.kilograms);
      expect(inKg.value).toBe(1);
      
      // Test arithmetic works
      const added = restored.add(new Measurement(500, UnitMass.grams));
      expect(added.value).toBe(1500);
      
      // Test comparison works
      const isGreater = restored.greaterThan(new Measurement(500, UnitMass.grams));
      expect(isGreater).toBe(true);
    });

    test('Should handle zero and negative values', () => {
      const zero = new Measurement(0, UnitEnergy.joules);
      const negative = new Measurement(-100, UnitVolume.liters);
      
      const zeroCompact = zero.toCompact();
      const negativeCompact = negative.toCompact();
      
      expect(zeroCompact.value).toBe(0);
      expect(negativeCompact.value).toBe(-100);
      
      const zeroRestored = Measurement.fromCompact(zeroCompact);
      const negativeRestored = Measurement.fromCompact(negativeCompact);
      
      expect(zeroRestored.value).toBe(0);
      expect(negativeRestored.value).toBe(-100);
    });
  });

  describe('Type guards', () => {
    test('Should correctly identify compact measurements', () => {
      const validCompact = { type: 'mass', unit: 'g', value: 100 };
      const invalidCompact1 = { type: 'mass', unit: 'g' }; // Missing value
      const invalidCompact2 = { type: 'mass', value: 100 }; // Missing unit
      const invalidCompact3 = { unit: 'g', value: 100 }; // Missing type
      const invalidCompact4 = null;
      const invalidCompact5 = 'not an object';
      
      expect(isCompactMeasurement(validCompact)).toBe(true);
      expect(isCompactMeasurement(invalidCompact1)).toBe(false);
      expect(isCompactMeasurement(invalidCompact2)).toBe(false);
      expect(isCompactMeasurement(invalidCompact3)).toBe(false);
      expect(isCompactMeasurement(invalidCompact4)).toBe(false);
      expect(isCompactMeasurement(invalidCompact5)).toBe(false);
    });

    test('Should correctly identify specific measurement types', () => {
      const mass = { type: 'mass', unit: 'g', value: 100 };
      const energy = { type: 'energy', unit: 'kCal', value: 100 };
      const volume = { type: 'volume', unit: 'mL', value: 100 };
      
      expect(isCompactMassMeasurement(mass)).toBe(true);
      expect(isCompactMassMeasurement(energy)).toBe(false);
      
      expect(isCompactEnergyMeasurement(energy)).toBe(true);
      expect(isCompactEnergyMeasurement(mass)).toBe(false);
      
      expect(isCompactVolumeMeasurement(volume)).toBe(true);
      expect(isCompactVolumeMeasurement(mass)).toBe(false);
    });
  });

  describe('Registry functions', () => {
    test('getUnitByTypeAndSymbol should return correct unit', () => {
      const unit = getUnitByTypeAndSymbol('mass', 'g');
      expect(unit).toBe(UnitMass.grams);
      
      const unit2 = getUnitByTypeAndSymbol('energy', 'kCal');
      expect(unit2).toBe(UnitEnergy.kilocalories);
      
      const unit3 = getUnitByTypeAndSymbol('volume', 'L');
      expect(unit3).toBe(UnitVolume.liters);
    });

    test('getUnitByTypeAndSymbol should return null for invalid combinations', () => {
      const unit = getUnitByTypeAndSymbol('mass', 'invalid');
      expect(unit).toBeNull();
      
      const unit2 = getUnitByTypeAndSymbol('mass', 'kCal'); // Energy unit
      expect(unit2).toBeNull();
    });

    test('getUnitType should return correct type', () => {
      expect(getUnitType(UnitMass.grams)).toBe('mass');
      expect(getUnitType(UnitEnergy.kilocalories)).toBe('energy');
      expect(getUnitType(UnitVolume.milliliters)).toBe('volume');
    });

    test('isValidUnitSymbol should validate correctly', () => {
      expect(isValidUnitSymbol('mass', 'g')).toBe(true);
      expect(isValidUnitSymbol('mass', 'kg')).toBe(true);
      expect(isValidUnitSymbol('mass', 'invalid')).toBe(false);
      expect(isValidUnitSymbol('mass', 'kCal')).toBe(false); // Energy unit
    });

    test('getAvailableSymbols should return all symbols for a type', () => {
      const massSymbols = getAvailableSymbols('mass');
      expect(massSymbols).toContain('g');
      expect(massSymbols).toContain('kg');
      expect(massSymbols).toContain('mg');
      expect(massSymbols).toContain('oz');
      expect(massSymbols).toContain('lb');
      
      const energySymbols = getAvailableSymbols('energy');
      expect(energySymbols).toContain('J');
      expect(energySymbols).toContain('kJ');
      expect(energySymbols).toContain('kCal');
      expect(energySymbols).toContain('cal');
      expect(energySymbols).toContain('kWh');
    });
  });

  describe('Database simulation', () => {
    test('Should simulate database storage and retrieval', () => {
      // Simulate saving to database
      const measurement = new Measurement(100, UnitEnergy.kilocalories);
      const dbData = JSON.stringify(measurement.toCompact());
      
      // Simulate retrieval from database
      const parsed = JSON.parse(dbData) as CompactMeasurement;
      const restored = Measurement.fromCompact(parsed);
      
      expect(restored.value).toBe(100);
      expect(restored.unit).toBe(UnitEnergy.kilocalories);
      expect(restored.shortLabel).toBe('100 kCal');
    });

    test('Should handle array of measurements', () => {
      const measurements = [
        new Measurement(100, UnitMass.grams),
        new Measurement(250, UnitEnergy.kilocalories),
        new Measurement(500, UnitVolume.milliliters)
      ];
      
      // Serialize all
      const compactArray = measurements.map(m => m.toCompact());
      const dbData = JSON.stringify(compactArray);
      
      // Deserialize all
      const parsed = JSON.parse(dbData) as CompactMeasurement[];
      const restored = parsed.map(c => Measurement.fromCompact(c));
      
      expect(restored[0].unit).toBe(UnitMass.grams);
      expect(restored[1].unit).toBe(UnitEnergy.kilocalories);
      expect(restored[2].unit).toBe(UnitVolume.milliliters);
    });
  });
});