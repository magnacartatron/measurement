import { Measurement, UnitMass, UnitVolume } from '../src';

describe('Density-based conversions', () => {
    describe('convertMassToVolume', () => {
        it('should convert grams to milliliters using density', () => {
            const mass = new Measurement(100, UnitMass.grams);
            const density = 0.9; // g/mL (e.g., oil)
            
            const volume = Measurement.convertMassToVolume(mass, density);
            
            expect(volume.value).toBeCloseTo(111.111, 3);
            expect(volume.unit).toBe(UnitVolume.milliliters);
        });

        it('should convert kilograms to liters using density', () => {
            const mass = new Measurement(2, UnitMass.kilograms);
            const density = 0.8; // g/mL
            
            const volume = Measurement.convertMassToVolume(mass, density, UnitVolume.liters);
            
            expect(volume.value).toBeCloseTo(2.5, 3);
            expect(volume.unit).toBe(UnitVolume.liters);
        });

        it('should convert pounds to cups using density', () => {
            const mass = new Measurement(1, UnitMass.pounds); // ~453.592g
            const density = 0.5; // g/mL (e.g., flour)
            
            const volume = Measurement.convertMassToVolume(mass, density, UnitVolume.cups);
            
            // 453.592g / 0.5 g/mL = 907.184 mL = ~3.78 cups
            expect(volume.value).toBeCloseTo(3.78, 2);
            expect(volume.unit).toBe(UnitVolume.cups);
        });

        it('should throw error for negative density', () => {
            const mass = new Measurement(100, UnitMass.grams);
            
            expect(() => {
                Measurement.convertMassToVolume(mass, -1);
            }).toThrow('Density must be a positive number');
        });

        it('should throw error for zero density', () => {
            const mass = new Measurement(100, UnitMass.grams);
            
            expect(() => {
                Measurement.convertMassToVolume(mass, 0);
            }).toThrow('Density must be a positive number');
        });
    });

    describe('convertVolumeToMass', () => {
        it('should convert milliliters to grams using density', () => {
            const volume = new Measurement(100, UnitVolume.milliliters);
            const density = 1.2; // g/mL (e.g., honey)
            
            const mass = Measurement.convertVolumeToMass(volume, density);
            
            expect(mass.value).toBeCloseTo(120, 3);
            expect(mass.unit).toBe(UnitMass.grams);
        });

        it('should convert liters to kilograms using density', () => {
            const volume = new Measurement(3, UnitVolume.liters);
            const density = 1.0; // g/mL (water)
            
            const mass = Measurement.convertVolumeToMass(volume, density, UnitMass.kilograms);
            
            expect(mass.value).toBeCloseTo(3, 3);
            expect(mass.unit).toBe(UnitMass.kilograms);
        });

        it('should convert cups to ounces using density', () => {
            const volume = new Measurement(2, UnitVolume.cups); // 2 cups = 480 mL
            const density = 0.6; // g/mL
            
            const mass = Measurement.convertVolumeToMass(volume, density, UnitMass.ounces);
            
            // 480 mL * 0.6 g/mL = 288g = ~10.16 oz
            expect(mass.value).toBeCloseTo(10.16, 2);
            expect(mass.unit).toBe(UnitMass.ounces);
        });

        it('should handle tablespoons to grams conversion', () => {
            const volume = new Measurement(3, UnitVolume.tablespoons);
            const density = 0.92; // g/mL (olive oil)
            
            const mass = Measurement.convertVolumeToMass(volume, density);
            
            // 3 tbsp = ~44.36 mL * 0.92 = ~40.81g
            expect(mass.value).toBeCloseTo(40.81, 2);
            expect(mass.unit).toBe(UnitMass.grams);
        });

        it('should throw error for negative density', () => {
            const volume = new Measurement(100, UnitVolume.milliliters);
            
            expect(() => {
                Measurement.convertVolumeToMass(volume, -1);
            }).toThrow('Density must be a positive number');
        });

        it('should throw error for zero density', () => {
            const volume = new Measurement(100, UnitVolume.milliliters);
            
            expect(() => {
                Measurement.convertVolumeToMass(volume, 0);
            }).toThrow('Density must be a positive number');
        });
    });

    describe('Round-trip conversions', () => {
        it('should convert mass to volume and back to original mass', () => {
            const originalMass = new Measurement(500, UnitMass.grams);
            const density = 0.75; // g/mL
            
            const volume = Measurement.convertMassToVolume(originalMass, density);
            const convertedMass = Measurement.convertVolumeToMass(volume, density);
            
            expect(convertedMass.value).toBeCloseTo(originalMass.value, 6);
            expect(convertedMass.unit).toBe(UnitMass.grams);
        });

        it('should convert volume to mass and back to original volume', () => {
            const originalVolume = new Measurement(250, UnitVolume.milliliters);
            const density = 1.5; // g/mL
            
            const mass = Measurement.convertVolumeToMass(originalVolume, density);
            const convertedVolume = Measurement.convertMassToVolume(mass, density);
            
            expect(convertedVolume.value).toBeCloseTo(originalVolume.value, 6);
            expect(convertedVolume.unit).toBe(UnitVolume.milliliters);
        });
    });

    describe('Real-world examples', () => {
        it('should convert flour cups to grams', () => {
            const volume = new Measurement(1, UnitVolume.cups);
            const flourDensity = 0.5; // g/mL (all-purpose flour)
            
            const mass = Measurement.convertVolumeToMass(volume, flourDensity);
            
            // 1 cup = 240 mL * 0.5 g/mL = 120g
            expect(mass.value).toBeCloseTo(120, 1);
            expect(mass.unit).toBe(UnitMass.grams);
        });

        it('should convert oil milliliters to grams', () => {
            const volume = new Measurement(100, UnitVolume.milliliters);
            const oilDensity = 0.92; // g/mL (olive oil)
            
            const mass = Measurement.convertVolumeToMass(volume, oilDensity);
            
            expect(mass.value).toBeCloseTo(92, 1);
            expect(mass.unit).toBe(UnitMass.grams);
        });

        it('should convert butter grams to tablespoons', () => {
            const mass = new Measurement(14, UnitMass.grams);
            const butterDensity = 0.96; // g/mL
            
            const volume = Measurement.convertMassToVolume(mass, butterDensity, UnitVolume.tablespoons);
            
            // 14g / 0.96 g/mL = 14.58 mL = ~0.986 tbsp ≈ 1 tbsp
            expect(volume.value).toBeCloseTo(0.986, 2);
            expect(volume.unit).toBe(UnitVolume.tablespoons);
        });
    });
});