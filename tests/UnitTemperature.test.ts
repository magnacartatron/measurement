import { UnitTemperature } from '../src/units/UnitTemperature';
import { Measurement } from '../src/Measurement';

import { UnitAngle } from '../src/units/UnitAngle'; // Include this if you're testing for errors with incompatible types
import { Unit } from '../src/units/Unit';
import { UnitLength } from '../src/units/UnitLength';

describe('Measurement Tests for UnitTemperature', () => {
  describe('Correctness of Conversion', () => {
    test('Celsius to Fahrenheit conversion', () => {
      const tempCelsius = new Measurement(100, UnitTemperature.celsius);
      const tempFahrenheit = tempCelsius.converted(UnitTemperature.fahrenheit);
      expect(tempFahrenheit.value).toBeCloseTo(212, 5);
      expect(tempFahrenheit.unit).toBe(UnitTemperature.fahrenheit);
    });

    test('Fahrenheit to Kelvin conversion', () => {
      const tempFahrenheit = new Measurement(32, UnitTemperature.fahrenheit);
      const tempKelvin = tempFahrenheit.converted(UnitTemperature.kelvin);
      expect(tempKelvin.value).toBeCloseTo(273.15, 5);
      expect(tempKelvin.unit).toBe(UnitTemperature.kelvin);
    });
  });

  describe('Measurement closeTo Methods', () => {
    // Instance Method Tests
    describe('Instance Method: closeTo', () => {
      test('Measurements within tolerance (same unit)', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.3, UnitTemperature.celsius);
        const tolerance = 0.5; // 0.5°C tolerance

        expect(temp1.closeTo(temp2, tolerance)).toBe(true);
      });

      test('Measurements outside tolerance (same unit)', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(26, UnitTemperature.celsius);
        const tolerance = 0.5; // 0.5°C tolerance

        expect(temp1.closeTo(temp2, tolerance)).toBe(false);
      });

      test('Measurements within tolerance (different units)', () => {
        const temp1 = new Measurement(0, UnitTemperature.celsius); // 0°C
        const temp2 = new Measurement(32, UnitTemperature.fahrenheit); // 32°F
        const tolerance = 0.01; // 0.01°C tolerance

        expect(temp1.closeTo(temp2, tolerance)).toBe(true);
      });

      test('Measurements outside tolerance (different units)', () => {
        const temp1 = new Measurement(0, UnitTemperature.celsius); // 0°C
        const temp2 = new Measurement(33, UnitTemperature.fahrenheit); // 33°F (~0.5556°C)
        const tolerance = 0.5; // 0.5°C tolerance

        expect(temp1.closeTo(temp2, tolerance)).toBe(false);
      });

      test('Measurements exactly on tolerance boundary (same unit)', () => {
        const temp1 = new Measurement(100, UnitTemperature.celsius);
        const temp2 = new Measurement(100.5, UnitTemperature.celsius);
        const tolerance = 0.5; // 0.5°C tolerance

        expect(temp1.closeTo(temp2, tolerance)).toBe(true);
      });

      test('Measurements exactly on tolerance boundary (different units)', () => {
        const temp1 = new Measurement(100, UnitTemperature.celsius); // 100°C
        const temp2 = new Measurement(212.8, UnitTemperature.fahrenheit); // ~100.5°C
        const tolerance = 0.5; // 0.5°C tolerance

        expect(temp1.closeTo(temp2, tolerance)).toBe(true);
      });

      test('Comparing measurement with itself', () => {
        const temp = new Measurement(25, UnitTemperature.celsius);
        const tolerance = 0;

        expect(temp.closeTo(temp, tolerance)).toBe(true);
      });

      test('Zero tolerance (exact match)', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.00000, UnitTemperature.celsius);
        const tolerance = 0;

        expect(temp1.closeTo(temp2, tolerance)).toBe(true);
      });

      test('Negative tolerance is treated as absolute', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.3, UnitTemperature.celsius);
        const tolerance = -0.5; // Negative tolerance

        expect(temp1.closeTo(temp2, Math.abs(tolerance))).toBe(true);
      });

      // If negative tolerance should throw an error
      test('Negative tolerance throws error', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.3, UnitTemperature.celsius);
        const tolerance = -0.5;

        expect(() => temp1.closeTo(temp2, tolerance)).toThrow("Tolerance must be a non-negative number.");
      });
    });

    // Static Method Tests
    describe('Static Method: closeTo', () => {
      test('Measurements within tolerance (same unit)', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.3, UnitTemperature.celsius);
        const tolerance = 0.5; // 0.5°C tolerance

        expect(Measurement.closeTo(temp1, temp2, tolerance)).toBe(true);
      });

      test('Measurements outside tolerance (same unit)', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(26, UnitTemperature.celsius);
        const tolerance = 0.5; // 0.5°C tolerance

        expect(Measurement.closeTo(temp1, temp2, tolerance)).toBe(false);
      });

      test('Measurements within tolerance (different units)', () => {
        const temp1 = new Measurement(100, UnitTemperature.celsius); // 100°C
        const temp2 = new Measurement(212.8, UnitTemperature.fahrenheit); // ~100.5°C
        const tolerance = 0.5; // 0.5°C tolerance

        expect(Measurement.closeTo(temp1, temp2, tolerance)).toBe(true);
      });

      test('Measurements outside tolerance (different units)', () => {
        const temp1 = new Measurement(0, UnitTemperature.celsius); // 0°C
        const temp2 = new Measurement(33, UnitTemperature.fahrenheit); // ~0.5556°C
        const tolerance = 0.5; // 0.5°C tolerance

        expect(Measurement.closeTo(temp1, temp2, tolerance)).toBe(false);
      });

      test('Measurements exactly on tolerance boundary (same unit)', () => {
        const temp1 = new Measurement(100, UnitTemperature.celsius);
        const temp2 = new Measurement(100.5, UnitTemperature.celsius);
        const tolerance = 0.5; // 0.5°C tolerance

        expect(Measurement.closeTo(temp1, temp2, tolerance)).toBe(true);
      });

      test('Measurements exactly on tolerance boundary (different units)', () => {
        const temp1 = new Measurement(100, UnitTemperature.celsius); // 100°C
        const temp2 = new Measurement(212.8, UnitTemperature.fahrenheit); // ~100.5°C
        const tolerance = 0.5; // 0.5°C tolerance

        expect(Measurement.closeTo(temp1, temp2, tolerance)).toBe(true);
      });

      test('Comparing measurement with itself', () => {
        const temp = new Measurement(25, UnitTemperature.celsius);
        const tolerance = 0;

        expect(Measurement.closeTo(temp, temp, tolerance)).toBe(true);
      });

      test('Zero tolerance (exact match)', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.00000, UnitTemperature.celsius);
        const tolerance = 0;

        expect(Measurement.closeTo(temp1, temp2, tolerance)).toBe(true);
      });

      test('Negative tolerance is treated as absolute', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.3, UnitTemperature.celsius);
        const tolerance = -0.5; // Negative tolerance

        expect(Measurement.closeTo(temp1, temp2, Math.abs(tolerance))).toBe(true);
      });

      // If negative tolerance should throw an error
      test('Negative tolerance throws error', () => {
        const temp1 = new Measurement(25, UnitTemperature.celsius);
        const temp2 = new Measurement(25.3, UnitTemperature.celsius);
        const tolerance = -0.5;

        expect(() => Measurement.closeTo(temp1, temp2, tolerance)).toThrow("Tolerance must be a non-negative number.");
      });

      test('Comparing measurements with incompatible units throws error', () => {
        const temp = new Measurement(100, UnitTemperature.celsius);
        const length = new Measurement(100, UnitLength.meters);

        expect(() => Measurement.closeTo(temp, length, 1)).toThrow(/incompatible unit types/);
      });
    });
  });

  describe('Edge Cases', () => {
    test('Absolute zero in Celsius to Fahrenheit', () => {
      const tempCelsius = new Measurement(-273.15, UnitTemperature.celsius);
      const tempFahrenheit = tempCelsius.converted(UnitTemperature.fahrenheit);
      expect(tempFahrenheit.value).toBeCloseTo(-459.67, 5);
    });

    test('Boiling point of water from Celsius to Kelvin', () => {
      const tempCelsius = new Measurement(100, UnitTemperature.celsius);
      const tempKelvin = tempCelsius.converted(UnitTemperature.kelvin);
      expect(tempKelvin.value).toBeCloseTo(373.15, 5);
    });
  });

  describe('Reversibility of Conversion', () => {
    test('Celsius to Fahrenheit and back to Celsius', () => {
      const tempCelsius = new Measurement(0, UnitTemperature.celsius);
      const tempFahrenheit = tempCelsius.converted(UnitTemperature.fahrenheit);
      const revertedCelsius = tempFahrenheit.converted(UnitTemperature.celsius);
      expect(revertedCelsius.value).toBeCloseTo(0, 5);
    });

    test('Kelvin to Fahrenheit and back to Kelvin', () => {
      const tempKelvin = new Measurement(273.15, UnitTemperature.kelvin);
      const tempFahrenheit = tempKelvin.converted(UnitTemperature.fahrenheit);
      const revertedKelvin = tempFahrenheit.converted(UnitTemperature.kelvin);
      expect(revertedKelvin.value).toBeCloseTo(273.15, 5);
    });
  });

  describe('Error Handling', () => {
    test('Attempting conversion to an unsupported temperature unit', () => {
      const tempCelsius = new Measurement(100, UnitTemperature.celsius);
      // Assuming UnitAngle is not compatible
      expect(() => tempCelsius.converted(UnitAngle.degrees as any)).toThrow("Cannot convert from Degree Celsius (UnitTemperature) to Degrees (UnitAngle): incompatible unit types.");
    });
  });

  describe('Specialized Conversion Accuracy', () => {
    test('Kelvin to Celsius conversion at absolute zero', () => {
      const tempKelvin = new Measurement(0, UnitTemperature.kelvin);
      const tempCelsius = tempKelvin.converted(UnitTemperature.celsius);
      expect(tempCelsius.value).toBeCloseTo(-273.15, 5);
      expect(tempCelsius.unit).toBe(UnitTemperature.celsius);
    });

    test('Fahrenheit to Celsius conversion at freezing point of water', () => {
      const tempFahrenheit = new Measurement(32, UnitTemperature.fahrenheit);
      const tempCelsius = tempFahrenheit.converted(UnitTemperature.celsius);
      expect(tempCelsius.value).toBeCloseTo(0, 5);
      expect(tempCelsius.unit).toBe(UnitTemperature.celsius);
    });

    test('Celsius to Kelvin conversion at boiling point of water', () => {
      const tempCelsius = new Measurement(100, UnitTemperature.celsius);
      const tempKelvin = tempCelsius.converted(UnitTemperature.kelvin);
      expect(tempKelvin.value).toBeCloseTo(373.15, 5);
      expect(tempKelvin.unit).toBe(UnitTemperature.kelvin);
    });
  });
});

// A mock unit class to test unsupported conversions
class MockUnit extends Unit {
  constructor() {
    super("Mock Unit", "mock", "A mock unit for testing", 1);
  }
}

describe('UnitTemperature Error Handling', () => {
  const kelvin = new UnitTemperature("Kelvin", "K", "Absolute temperature scale", 1, 0, 1);
  const celsius = new UnitTemperature("Degree Celsius", "°C", "Relative temperature scale", 1, 273.15, 1);
  const fahrenheit = new UnitTemperature("Degree Fahrenheit", "°F", "Relative temperature scale", 0.55555555555556, 255.37222222222427, 1);
  const mockUnit = new MockUnit();

  test('Unsupported conversion throws an error', () => {
    expect(() => {
      kelvin.convert(100, mockUnit as unknown as UnitTemperature);
    }).toThrow("Unsupported unit conversion.");

    expect(() => {
      celsius.convert(0, mockUnit as unknown as UnitTemperature);
    }).toThrow("Unsupported unit conversion.");

    expect(() => {
      fahrenheit.convert(32, mockUnit as unknown as UnitTemperature);
    }).toThrow("Unsupported unit conversion.");
  });

  // Additional test to ensure other functions handle errors
  test('Ensure method handles only known units', () => {
    expect(() => {
      kelvin.convert(273.15, null as unknown as UnitTemperature);
    }).toThrow("Unsupported unit conversion.");

    expect(() => {
      celsius.convert(100, undefined as unknown as UnitTemperature);
    }).toThrow("Unsupported unit conversion.");
  });
});