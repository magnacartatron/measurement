import { Measurement } from '../src/Measurement';
import { UnitMass } from '../src/units/UnitMass';
import { UnitEnergy } from '../src/units/UnitEnergy';
import { UnitVolume } from '../src/units/UnitVolume';

describe('Measurement Scaling', () => {
    describe('ratioTo method', () => {
        it('should calculate ratio between same units', () => {
            const mass1 = new Measurement(20, UnitMass.grams);
            const mass2 = new Measurement(100, UnitMass.grams);
            const ratio = mass1.ratioTo(mass2);
            expect(ratio).toBe(0.2);
        });

        it('should calculate ratio between different units of same dimension', () => {
            const mass1 = new Measurement(2, UnitMass.kilograms);
            const mass2 = new Measurement(500, UnitMass.grams);
            const ratio = mass1.ratioTo(mass2);
            expect(ratio).toBe(4);
        });

        it('should calculate ratio for energy measurements', () => {
            const energy1 = new Measurement(100, UnitEnergy.calories);
            const energy2 = new Measurement(400, UnitEnergy.calories);
            const ratio = energy1.ratioTo(energy2);
            expect(ratio).toBe(0.25);
        });

        it('should throw error when denominator is zero', () => {
            const mass1 = new Measurement(100, UnitMass.grams);
            const mass2 = new Measurement(0, UnitMass.grams);
            expect(() => mass1.ratioTo(mass2)).toThrow('Cannot calculate ratio: denominator measurement has zero value');
        });

        it('should work with static method', () => {
            const volume1 = new Measurement(250, UnitVolume.milliliters);
            const volume2 = new Measurement(1, UnitVolume.liters);
            const ratio = Measurement.ratioTo(volume1, volume2);
            expect(ratio).toBe(0.25);
        });
    });

    describe('scaledBy method', () => {
        it('should scale measurement by factor', () => {
            const energy = new Measurement(400, UnitEnergy.calories);
            const scaled = energy.scaledBy(0.2);
            expect(scaled.value).toBe(80);
            expect(scaled.unit).toBe(UnitEnergy.calories);
        });

        it('should preserve original measurement unit', () => {
            const mass = new Measurement(100, UnitMass.grams);
            const scaled = mass.scaledBy(0.2);
            expect(scaled.value).toBe(20);
            expect(scaled.unit).toBe(UnitMass.grams);
        });

        it('should work with different scaling factors', () => {
            const volume = new Measurement(500, UnitVolume.milliliters);
            const scaled1 = volume.scaledBy(2);
            const scaled2 = volume.scaledBy(0.5);
            const scaled3 = volume.scaledBy(1);
            
            expect(scaled1.value).toBe(1000);
            expect(scaled2.value).toBe(250);
            expect(scaled3.value).toBe(500);
            expect(scaled1.unit).toBe(UnitVolume.milliliters);
            expect(scaled2.unit).toBe(UnitVolume.milliliters);
            expect(scaled3.unit).toBe(UnitVolume.milliliters);
        });

        it('should handle zero scaling factor', () => {
            const mass = new Measurement(100, UnitMass.grams);
            const scaled = mass.scaledBy(0);
            expect(scaled.value).toBe(0);
            expect(scaled.unit).toBe(UnitMass.grams);
        });

        it('should handle negative scaling factor', () => {
            const energy = new Measurement(200, UnitEnergy.joules);
            const scaled = energy.scaledBy(-1.5);
            expect(scaled.value).toBe(-300);
            expect(scaled.unit).toBe(UnitEnergy.joules);
        });

        it('should work with static method', () => {
            const mass = new Measurement(50, UnitMass.kilograms);
            const scaled = Measurement.scaledBy(mass, 0.4);
            expect(scaled.value).toBe(20);
            expect(scaled.unit).toBe(UnitMass.kilograms);
        });
    });

    describe('Nutrition calculator use case', () => {
        it('should calculate portion energy correctly', () => {
            const energyPer100g = new Measurement(400, UnitEnergy.calories);
            const foodPortion = new Measurement(20, UnitMass.grams);
            const baseReference = new Measurement(100, UnitMass.grams);
            
            const ratio = foodPortion.ratioTo(baseReference);
            const portionEnergy = energyPer100g.scaledBy(ratio);
            
            expect(ratio).toBe(0.2);
            expect(portionEnergy.value).toBe(80);
            expect(portionEnergy.unit).toBe(UnitEnergy.calories);
        });

        it('should handle different mass units in nutrition calculation', () => {
            const energyPer100g = new Measurement(1674, UnitEnergy.joules);
            const foodPortion = new Measurement(0.025, UnitMass.kilograms);
            const baseReference = new Measurement(100, UnitMass.grams);
            
            const ratio = foodPortion.ratioTo(baseReference);
            const portionEnergy = energyPer100g.scaledBy(ratio);
            
            expect(ratio).toBe(0.25);
            expect(portionEnergy.value).toBe(418.5);
            expect(portionEnergy.unit).toBe(UnitEnergy.joules);
        });

        it('should handle volume-based nutrition calculation', () => {
            const energyPer100ml = new Measurement(250, UnitEnergy.kilocalories);
            const servingSize = new Measurement(0.25, UnitVolume.liters);
            const baseReference = new Measurement(100, UnitVolume.milliliters);
            
            const ratio = servingSize.ratioTo(baseReference);
            const servingEnergy = energyPer100ml.scaledBy(ratio);
            
            expect(ratio).toBe(2.5);
            expect(servingEnergy.value).toBe(625);
            expect(servingEnergy.unit).toBe(UnitEnergy.kilocalories);
        });
    });
});