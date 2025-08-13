import { Measurement, LocaleFormat } from '../src/Measurement';
import { UnitMass } from '../src/units/UnitMass';
import { UnitEnergy } from '../src/units/UnitEnergy';
import { UnitVolume } from '../src/units/UnitVolume';

describe('Locale Formatting', () => {
    describe('US/UK Format', () => {
        it('should format with comma thousands and period decimal', () => {
            const m = new Measurement(1234567.89, UnitMass.grams);
            expect(m.getShortLabel(2, false, false, 'US')).toBe('1,234,567.89 g');
            expect(m.getShortLabel(2, false, false, 'UK')).toBe('1,234,567.89 g');
        });

        it('should handle negative numbers', () => {
            const m = new Measurement(-1234.56, UnitEnergy.joules);
            expect(m.getShortLabel(2, false, false, 'US')).toBe('-1,234.56 J');
        });

        it('should handle small numbers', () => {
            const m = new Measurement(0.123, UnitVolume.liters);
            expect(m.getShortLabel(3, false, false, 'US')).toBe('0.123 L');
        });
    });

    describe('EU Format (older style)', () => {
        it('should format with period thousands and comma decimal', () => {
            const m = new Measurement(1234567.89, UnitMass.grams);
            expect(m.getShortLabel(2, false, false, 'EU')).toBe('1.234.567,89 g');
        });

        it('should handle negative numbers', () => {
            const m = new Measurement(-1234.56, UnitEnergy.joules);
            expect(m.getShortLabel(2, false, false, 'EU')).toBe('-1.234,56 J');
        });
    });

    describe('EU_SPACE Format (modern EU standard)', () => {
        it('should format with space thousands and comma decimal', () => {
            const m = new Measurement(1234567.89, UnitMass.grams);
            expect(m.getShortLabel(2, false, false, 'EU_SPACE')).toBe('1 234 567,89 g');
        });

        it('should handle smaller numbers', () => {
            const m = new Measurement(1234.56, UnitVolume.milliliters);
            expect(m.getShortLabel(2, false, false, 'EU_SPACE')).toBe('1 234,56 mL');
        });
    });

    describe('SI Format (scientific)', () => {
        it('should format with thin space thousands and period decimal', () => {
            const m = new Measurement(1234567.89, UnitMass.kilograms);
            // Note: \u202F is a narrow no-break space
            expect(m.getShortLabel(2, false, false, 'SI')).toBe('1\u202F234\u202F567.89 kg');
        });
    });

    describe('CH Format (Swiss)', () => {
        it('should format with apostrophe thousands and period decimal', () => {
            const m = new Measurement(1234567.89, UnitMass.grams);
            expect(m.getShortLabel(2, false, false, 'CH')).toBe("1'234'567.89 g");
        });

        it('should handle currency-like values', () => {
            const m = new Measurement(23456.78, UnitEnergy.kilocalories);
            expect(m.getShortLabel(2, false, false, 'CH')).toBe("23'456.78 kCal");
        });
    });

    describe('IN Format (Indian numbering)', () => {
        it('should format with Indian grouping system', () => {
            const m = new Measurement(1234567.89, UnitMass.grams);
            expect(m.getShortLabel(2, false, false, 'IN')).toBe('12,34,567.89 g');
        });

        it('should handle smaller numbers correctly', () => {
            const m = new Measurement(12345.67, UnitVolume.liters);
            expect(m.getShortLabel(2, false, false, 'IN')).toBe('12,345.67 L');
        });

        it('should handle numbers less than 1000', () => {
            const m = new Measurement(999.99, UnitMass.grams);
            expect(m.getShortLabel(2, false, false, 'IN')).toBe('999.99 g');
        });
    });

    describe('AR Format (Arabic)', () => {
        it('should format with Arabic numerals and separators', () => {
            const m = new Measurement(1234567.89, UnitMass.grams);
            // Arabic-Indic numerals: ٠١٢٣٤٥٦٧٨٩
            // Thousands separator: ٬
            // Decimal separator: ٫
            expect(m.getShortLabel(2, false, false, 'AR')).toBe('١٬٢٣٤٬٥٦٧٫٨٩ g');
        });

        it('should handle negative numbers', () => {
            const m = new Measurement(-1234.56, UnitEnergy.joules);
            expect(m.getShortLabel(2, false, false, 'AR')).toBe('-١٬٢٣٤٫٥٦ J');
        });
    });

    describe('Long labels with formatting', () => {
        it('should apply locale formatting to long labels', () => {
            const m = new Measurement(1234567.89, UnitMass.grams);
            
            expect(m.getLongLabel(2, false, 'US')).toBe('1,234,567.89 Grams');
            expect(m.getLongLabel(2, false, 'EU_SPACE')).toBe('1 234 567,89 Grams');
            expect(m.getLongLabel(2, false, 'CH')).toBe("1'234'567.89 Grams");
        });
    });

    describe('Edge cases', () => {
        it('should handle zero', () => {
            const m = new Measurement(0, UnitMass.grams);
            expect(m.getShortLabel(2, false, false, 'US')).toBe('0 g');
            expect(m.getShortLabel(2, false, false, 'EU_SPACE')).toBe('0 g');
        });

        it('should handle very large numbers', () => {
            const m = new Measurement(1234567890123.456, UnitEnergy.joules);
            expect(m.getShortLabel(2, false, false, 'US')).toBe('1,234,567,890,123.46 J');
            expect(m.getShortLabel(2, false, false, 'IN')).toBe('12,34,56,78,90,123.46 J');
        });

        it('should handle numbers without decimal parts', () => {
            const m = new Measurement(1234567, UnitMass.grams);
            expect(m.getShortLabel(0, false, false, 'US')).toBe('1,234,567 g');
            expect(m.getShortLabel(0, false, false, 'EU')).toBe('1.234.567 g');
            expect(m.getShortLabel(0, false, false, 'CH')).toBe("1'234'567 g");
        });
    });
});