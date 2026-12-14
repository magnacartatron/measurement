// src/Measurement.ts
import { Unit } from "./units/Unit";
import { UnitAngle } from "./units/UnitAngle";
import { UnitFuelEfficiency } from "./units/UnitFuelEfficiency";
import { UnitTemperature } from "./units/UnitTemperature";
import { UnitAcceleration } from "./units/UnitAcceleration";
import { UnitArea } from "./units/UnitArea";
import { UnitConcentrationMass } from "./units/UnitConcentrationMass";
import { UnitDispersion } from "./units/UnitDispersion";
import { UnitDuration } from "./units/UnitDuration";
import { UnitElectricCharge } from "./units/UnitElectricCharge";
import { UnitElectricCurrent } from "./units/UnitElectricCurrent";
import { UnitElectricPotentialDifference } from "./units/UnitElectricPotentialDifference";
import { UnitElectricResistance } from "./units/UnitElectricResistance";
import { UnitEnergy } from "./units/UnitEnergy";
import { UnitFrequency } from "./units/UnitFrequency";
import { UnitIlluminance } from "./units/UnitIlluminance";
import { UnitInformationStorage } from "./units/UnitInformationStorage";
import { UnitLength } from "./units/UnitLength";
import { UnitMass } from "./units/UnitMass";
import { UnitPower } from "./units/UnitPower";
import { UnitPressure } from "./units/UnitPressure";
import { UnitSpeed } from "./units/UnitSpeed";
import { UnitVolume } from "./units/UnitVolume";
import { UnitBiologicalActivity } from "./units/UnitBiologicalActivity";
import { CompactMeasurement, CompactMeasurementBase } from "./types/DatabaseTypes";
import { getUnitByTypeAndSymbol, getUnitType } from "./UnitRegistry";

// Define locale formatting options
export type LocaleFormat = 
    | 'NONE'      // 1234567.89 (no thousand separators - default for backward compatibility)
    | 'US'        // 1,234,567.89 (comma thousands, period decimal)
    | 'UK'        // 1,234,567.89 (same as US)
    | 'EU'        // 1.234.567,89 (period thousands, comma decimal - older style)
    | 'EU_SPACE'  // 1 234 567,89 (space thousands, comma decimal - modern EU standard)
    | 'SI'        // 1 234 567.89 (thin space thousands, period decimal - scientific)
    | 'CH'        // 1'234'567.89 (apostrophe thousands, period decimal - Swiss)
    | 'IN'        // 12,34,567.89 (Indian numbering system)
    | 'AR';       // ١٬٢٣٤٬٥٦٧٫٨٩ (Arabic numerals with Arabic separators)

// Define duration display formats
export type DurationFormat = 
    | 'numeric'   // 90.5 (current default behavior)
    | 'colon'     // 1:30:30 or 1:30 or 0:90
    | 'labeled';  // 1 hr 30 mins 30 secs

// Define which duration units to display
export type DurationUnits = 
    | 'auto'      // Automatically choose best units
    | 's'         // Seconds only
    | 'ms'        // Minutes and seconds
    | 'm'         // Minutes only
    | 'hm'        // Hours and minutes
    | 'hms'       // Hours, minutes and seconds
    | 'h';        // Hours only

// Static registry of all unit classes for detection
const UNIT_CLASSES = [
    { name: 'UnitAcceleration', class: UnitAcceleration },
    { name: 'UnitAngle', class: UnitAngle },
    { name: 'UnitArea', class: UnitArea },
    { name: 'UnitConcentrationMass', class: UnitConcentrationMass },
    { name: 'UnitDispersion', class: UnitDispersion },
    { name: 'UnitDuration', class: UnitDuration },
    { name: 'UnitElectricCharge', class: UnitElectricCharge },
    { name: 'UnitElectricCurrent', class: UnitElectricCurrent },
    { name: 'UnitElectricPotentialDifference', class: UnitElectricPotentialDifference },
    { name: 'UnitElectricResistance', class: UnitElectricResistance },
    { name: 'UnitEnergy', class: UnitEnergy },
    { name: 'UnitFrequency', class: UnitFrequency },
    { name: 'UnitFuelEfficiency', class: UnitFuelEfficiency },
    { name: 'UnitIlluminance', class: UnitIlluminance },
    { name: 'UnitInformationStorage', class: UnitInformationStorage },
    { name: 'UnitLength', class: UnitLength },
    { name: 'UnitMass', class: UnitMass },
    { name: 'UnitPower', class: UnitPower },
    { name: 'UnitPressure', class: UnitPressure },
    { name: 'UnitSpeed', class: UnitSpeed },
    { name: 'UnitTemperature', class: UnitTemperature },
    { name: 'UnitVolume', class: UnitVolume },
    { name: 'UnitBiologicalActivity', class: UnitBiologicalActivity },
];

export interface SerializedMeasurement {
    value: number;
    unit: {
        name: string;
        symbol: string;
        description: string;
        baseUnitConversionFactor: number;
        // Temperature and fuel efficiency units have additional properties
        coefficient?: number;
        constant?: number;
        baseUnitForConversion?: number;
    };
}

export class Measurement<U extends Unit> {
    constructor(public value: number, public unit: U) { }

    // Adjusted to handle specialized conversions
    converted<V extends Unit>(targetUnit: V): Measurement<V> {
        if (this.unit.constructor !== targetUnit.constructor) {
            throw new Error(`Cannot convert from ${this.unit.name} (${this.unit.constructor.name}) to ${targetUnit.name} (${targetUnit.constructor.name}): incompatible unit types.`);
        }

        // Handle specialized conversions if necessary
        if (this.unit instanceof UnitFuelEfficiency && targetUnit instanceof UnitFuelEfficiency) {
            const convertedValue = (this.unit as UnitFuelEfficiency).convert(this.value, targetUnit as UnitFuelEfficiency);
            return new Measurement<V>(Measurement.withoutFloatNoise(convertedValue), targetUnit);
        }

        if (this.unit instanceof UnitTemperature && targetUnit instanceof UnitTemperature) {
            const convertedValue = (this.unit as UnitTemperature).convert(this.value, targetUnit as UnitTemperature);
            return new Measurement<V>(Measurement.withoutFloatNoise(convertedValue), targetUnit);
        }

        // Default linear conversion for all other units
        const conversionFactor = this.unit.baseUnitConversionFactor / targetUnit.baseUnitConversionFactor;
        return new Measurement<V>(Measurement.withoutFloatNoise(this.value * conversionFactor), targetUnit);
    }

    /**
     * Drops the noise floating point leaves in the last digit of a converted value, so that
     * 0.27 g comes out as 270 mg and not 270.00000000000006.
     *
     * The value is moved to the nearest number of fifteen significant digits, but only when that
     * number is within a few steps of the smallest difference a double can hold at that size:
     * that close, the difference is rounding error from the arithmetic. Whole numbers are left
     * alone, and so is anything further away, such as the exact sixteen-digit values the binary
     * storage units produce.
     */
    private static withoutFloatNoise(value: number): number {
        if (!Number.isFinite(value) || Number.isInteger(value)) {
            return value;
        }
        const nearest = Number(value.toPrecision(15));
        const smallestStep = Math.pow(2, Math.floor(Math.log2(Math.abs(value))) - 52);
        return Math.abs(nearest - value) <= 4 * smallestStep ? nearest : value;
    }

    // Instance method for addition
    add(other: Measurement<U>): Measurement<U> {
        return Measurement.add(this, other);
    }

    // Static method for addition
    static add<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): Measurement<U> {
        if (measurement1.unit === measurement2.unit) {
            return new Measurement<U>(measurement1.value + measurement2.value, measurement1.unit);
        } else {
            const convertedMeasurement2 = measurement2.converted(measurement1.unit);
            return new Measurement<U>(measurement1.value + convertedMeasurement2.value, measurement1.unit);
        }
    }

    // Instance method for subtraction
    subtract(other: Measurement<U>): Measurement<U> {
        return Measurement.subtract(this, other);
    }

    // Static method for subtraction
    static subtract<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): Measurement<U> {
        if (measurement1.unit === measurement2.unit) {
            return new Measurement<U>(measurement1.value - measurement2.value, measurement1.unit);
        } else {
            const convertedMeasurement2 = measurement2.converted(measurement1.unit);
            return new Measurement<U>(measurement1.value - convertedMeasurement2.value, measurement1.unit);
        }
    }

    // Equality check
    equals(other: Measurement<U>): boolean {
        return Measurement.equals(this, other);
    }

    static equals<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value === convertedMeasurement2.value;
    }

    closeTo(other: Measurement<U>, tolerance: number): boolean {
        return Measurement.closeTo(this, other, tolerance);
    }

    static closeTo<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>, tolerance: number): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        if(tolerance < 0) {
            throw new Error("Tolerance must be a non-negative number.");
        }
        return Math.abs(measurement1.value - convertedMeasurement2.value) <= tolerance;
    }

    // Comparison methods implemented similarly
    greaterThan(other: Measurement<U>): boolean {
        return Measurement.greaterThan(this, other);
    }

    static greaterThan<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value > convertedMeasurement2.value;
    }

    lessThan(other: Measurement<U>): boolean {
        return Measurement.lessThan(this, other);
    }

    static lessThan<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value < convertedMeasurement2.value;
    }

    greaterThanOrEqual(other: Measurement<U>): boolean {
        return Measurement.greaterThanOrEqual(this, other);
    }

    static greaterThanOrEqual<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value >= convertedMeasurement2.value;
    }

    lessThanOrEqual(other: Measurement<U>): boolean {
        return Measurement.lessThanOrEqual(this, other);
    }

    static lessThanOrEqual<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): boolean {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        return measurement1.value <= convertedMeasurement2.value;
    }

    ratioTo(other: Measurement<U>): number {
        return Measurement.ratioTo(this, other);
    }

    static ratioTo<U extends Unit>(measurement1: Measurement<U>, measurement2: Measurement<U>): number {
        const convertedMeasurement2 = measurement2.converted(measurement1.unit);
        if (convertedMeasurement2.value === 0) {
            throw new Error("Cannot calculate ratio: denominator measurement has zero value");
        }
        return measurement1.value / convertedMeasurement2.value;
    }

    scaledBy(factor: number): Measurement<U> {
        return Measurement.scaledBy(this, factor);
    }

    static scaledBy<U extends Unit>(measurement: Measurement<U>, factor: number): Measurement<U> {
        return new Measurement<U>(measurement.value * factor, measurement.unit);
    }

    // Helper method to format value with intelligent decimal places
    private formatValue(value: number, decimalPlaces?: number, showApprox: boolean = false, locale: LocaleFormat = 'NONE'): string {
        if (decimalPlaces !== undefined) {
            // Use specified decimal places, but avoid showing 0 for significant values
            const rounded = Number(value.toFixed(decimalPlaces));
            if (rounded === 0 && value > 0) {
                // If rounding to 0 but value is positive, show with more decimals or approx
                if (showApprox) {
                    return `~${this.applyLocaleFormatting(rounded, locale)}`;
                }
                // Find minimum decimal places needed to avoid 0
                for (let i = decimalPlaces + 1; i <= 6; i++) {
                    const testRounded = Number(value.toFixed(i));
                    if (testRounded > 0) {
                        return this.applyLocaleFormatting(testRounded, locale);
                    }
                }
                return showApprox ? `~0` : `<0.000001`;
            }
            return this.applyLocaleFormatting(rounded, locale);
        }
        
        // Intelligent default decimal places
        const absValue = Math.abs(value);
        let defaultDecimals: number;
        
        if (absValue >= 100) {
            defaultDecimals = 0;
        } else if (absValue >= 10) {
            defaultDecimals = 1;
        } else if (absValue >= 1) {
            defaultDecimals = 2;
        } else if (absValue >= 0.1) {
            defaultDecimals = 3;
        } else {
            defaultDecimals = 4;
        }
        
        const rounded = Number(value.toFixed(defaultDecimals));
        if (rounded === 0 && value > 0) {
            return showApprox ? `~0` : `<${Math.pow(10, -defaultDecimals)}`;
        }
        
        return this.applyLocaleFormatting(rounded, locale);
    }

    // Apply locale-specific formatting to numbers
    private applyLocaleFormatting(value: number, locale: LocaleFormat = 'NONE'): string {
        const str = value.toString();
        const parts = str.split('.');
        let integerPart = parts[0];
        const decimalPart = parts[1];
        
        // Handle negative numbers
        const isNegative = integerPart.startsWith('-');
        if (isNegative) {
            integerPart = integerPart.substring(1);
        }
        
        let formattedInteger: string;
        let decimalSeparator: string;
        
        switch (locale) {
            case 'NONE':
                // No formatting - return as is
                formattedInteger = integerPart;
                decimalSeparator = '.';
                break;
                
            case 'US':
            case 'UK':
                // 1,234,567.89
                formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                decimalSeparator = '.';
                break;
                
            case 'EU':
                // 1.234.567,89 (older European style)
                formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
                decimalSeparator = ',';
                break;
                
            case 'EU_SPACE':
                // 1 234 567,89 (modern European standard)
                formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
                decimalSeparator = ',';
                break;
                
            case 'SI':
                // 1 234 567.89 (scientific with thin space - using regular space here)
                // In a real application, you'd use \u202F (narrow no-break space) or \u00A0 (non-breaking space)
                formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\u202F');
                decimalSeparator = '.';
                break;
                
            case 'CH':
                // 1'234'567.89 (Swiss)
                formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, "'");
                decimalSeparator = '.';
                break;
                
            case 'IN':
                // 12,34,567.89 (Indian numbering system)
                // Special case: first group is 3 digits, then groups of 2
                if (integerPart.length > 3) {
                    const lastThree = integerPart.slice(-3);
                    const remaining = integerPart.slice(0, -3);
                    const formatted = remaining.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
                    formattedInteger = formatted + ',' + lastThree;
                } else {
                    formattedInteger = integerPart;
                }
                decimalSeparator = '.';
                break;
                
            case 'AR': {
                // Arabic numerals with Arabic separators
                // Convert to Arabic-Indic numerals and use Arabic separators
                const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
                const convertToArabic = (s: string) => s.replace(/\d/g, d => arabicNumerals[parseInt(d)]);
                
                formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, '٬');
                formattedInteger = convertToArabic(formattedInteger);
                decimalSeparator = '٫';
                
                // Convert decimal part to Arabic numerals if present
                if (decimalPart !== undefined) {
                    const arabicDecimal = convertToArabic(decimalPart);
                    const arabicSign = isNegative ? '-' : '';
                    return `${arabicSign}${formattedInteger}${decimalSeparator}${arabicDecimal}`;
                }
                break;
            }
            default:
                // Default to US format
                formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
                decimalSeparator = '.';
        }
        
        // Reconstruct with sign
        let result = isNegative ? '-' + formattedInteger : formattedInteger;
        
        if (decimalPart !== undefined) {
            return `${result}${decimalSeparator}${decimalPart}`;
        }
        
        return result;
    }

    // Customized short label method for handling degrees specifically
    get shortLabel(): string {
        return this.getShortLabel();
    }

    getShortLabel(decimalPlaces?: number, showApprox: boolean = false, simple: boolean = false, locale: LocaleFormat = 'NONE'): string {
        const formattedValue = this.formatValue(this.value, decimalPlaces, showApprox, locale);
        
        // Check if the unit is 'degrees'
        if (this.unit === UnitAngle.degrees) {
            return `${formattedValue}${this.unit.symbol}`;  // No space for degrees
        }
         if(this.unit === UnitEnergy.kilocalories && simple) {
            return `${formattedValue} Cal`;
        }
        return `${formattedValue} ${this.unit.symbol}`;  // Default formatting for others
    }

    get longLabel(): string {
        return this.getLongLabel();
    }

    getLongLabel(decimalPlaces?: number, showApprox: boolean = false, locale: LocaleFormat = 'NONE'): string {
        const formattedValue = this.formatValue(this.value, decimalPlaces, showApprox, locale);
        return `${formattedValue} ${this.unit.name}`;
    }


    // Special formatting for duration measurements
    getDurationLabel(
        format: DurationFormat = 'numeric',
        units: DurationUnits = 'auto',
        locale: LocaleFormat = 'NONE'
    ): string {
        // Check if this is a duration measurement
        if (!(this.unit instanceof UnitDuration)) {
            // Fallback to normal label for non-duration measurements
            return this.getShortLabel(undefined, false, false, locale);
        }

        // For numeric format, just use the normal label
        if (format === 'numeric') {
            return this.getShortLabel(undefined, false, false, locale);
        }

        // Convert to seconds for calculations
        const totalSeconds = this.converted(UnitDuration.seconds).value;
        
        // Calculate hours, minutes, and seconds
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = Math.floor(totalSeconds % 60);
        const decimalSeconds = totalSeconds % 60;

        // Determine which units to display based on the units parameter
        let displayHours = false;
        let displayMinutes = false;
        let displaySeconds = false;

        switch (units) {
            case 'auto':
                // Auto-detect based on value magnitude
                if (totalSeconds >= 3600) {
                    displayHours = true;
                    displayMinutes = totalSeconds % 3600 !== 0;  // Show minutes if not exact hours
                    displaySeconds = totalSeconds % 60 !== 0;
                } else if (totalSeconds >= 60) {
                    displayMinutes = true;
                    displaySeconds = totalSeconds % 60 !== 0;
                } else {
                    displaySeconds = true;
                }
                break;
            case 's':
                displaySeconds = true;
                break;
            case 'ms':
                displayMinutes = true;
                displaySeconds = true;
                break;
            case 'm':
                displayMinutes = true;
                break;
            case 'hm':
                displayHours = true;
                displayMinutes = true;
                break;
            case 'hms':
                displayHours = true;
                displayMinutes = true;
                displaySeconds = true;
                break;
            case 'h':
                displayHours = true;
                break;
        }

        // Format based on selected format type
        if (format === 'colon') {
            return this.formatDurationColon(
                hours, minutes, seconds, 
                displayHours, displayMinutes, displaySeconds,
                units, totalSeconds
            );
        } else { // format === 'labeled'
            return this.formatDurationLabeled(
                hours, minutes, decimalSeconds,
                displayHours, displayMinutes, displaySeconds,
                units, totalSeconds
            );
        }
    }

    private formatDurationColon(
        hours: number, minutes: number, seconds: number,
        displayHours: boolean, displayMinutes: boolean, displaySeconds: boolean,
        units: DurationUnits, totalSeconds: number
    ): string {
        const parts: string[] = [];

        if (units === 's') {
            // Just seconds
            return Math.floor(totalSeconds).toString();
        } else if (units === 'm') {
            // Just minutes (can be decimal)
            return (totalSeconds / 60).toFixed(2).replace(/\.?0+$/, '');
        } else if (units === 'h') {
            // Just hours (can be decimal)
            return (totalSeconds / 3600).toFixed(2).replace(/\.?0+$/, '');
        }

        // For compound units (ms, hm, hms) and auto
        if (displayHours) {
            parts.push(hours.toString());
            // When showing hours in colon format, always show minutes (even if 0)
            if (!displayMinutes && units === 'auto') {
                displayMinutes = true;
            }
        }
        
        if (displayMinutes) {
            if (displayHours) {
                // Pad minutes with leading zero when hours are shown
                parts.push(minutes.toString().padStart(2, '0'));
            } else if (units === 'ms') {
                // For ms format, show total minutes
                const totalMinutes = Math.floor(totalSeconds / 60);
                parts.push(totalMinutes.toString());
            } else {
                parts.push(minutes.toString());
            }
        }
        
        if (displaySeconds) {
            // Always pad seconds with leading zero when not alone
            if (displayHours || displayMinutes) {
                parts.push(seconds.toString().padStart(2, '0'));
            } else {
                parts.push(seconds.toString());
            }
        }

        return parts.join(':');
    }

    private formatDurationLabeled(
        hours: number, minutes: number, seconds: number,
        displayHours: boolean, displayMinutes: boolean, displaySeconds: boolean,
        units: DurationUnits, totalSeconds: number
    ): string {
        const parts: string[] = [];

        if (units === 's') {
            // Just seconds
            const secs = Math.floor(totalSeconds);
            return `${secs} ${secs === 1 ? 'sec' : 'secs'}`;
        } else if (units === 'm') {
            // Just minutes (can be decimal)
            const mins = totalSeconds / 60;
            const rounded = Math.round(mins * 100) / 100;
            return `${rounded} ${rounded === 1 ? 'min' : 'mins'}`;
        } else if (units === 'h') {
            // Just hours (can be decimal)
            const hrs = totalSeconds / 3600;
            const rounded = Math.round(hrs * 100) / 100;
            return `${rounded} ${rounded === 1 ? 'hr' : 'hrs'}`;
        }

        // For compound units
        if (displayHours && hours > 0) {
            parts.push(`${hours} ${hours === 1 ? 'hr' : 'hrs'}`);
        }
        
        if (displayMinutes) {
            if (units === 'ms' && !displayHours) {
                // For ms format without hours, show total minutes
                const totalMinutes = Math.floor(totalSeconds / 60);
                if (totalMinutes > 0) {
                    parts.push(`${totalMinutes} ${totalMinutes === 1 ? 'min' : 'mins'}`);
                }
            } else if (minutes > 0 || (displayHours && hours > 0 && units === 'hms')) {
                // Show minutes if non-zero or if we're showing hours in hms format
                parts.push(`${minutes} ${minutes === 1 ? 'min' : 'mins'}`);
            }
        }
        
        if (displaySeconds) {
            const secs = Math.floor(seconds);
            // Always show seconds for 'hms' format (even if 0), or when seconds > 0
            if (secs > 0 || (units === 'hms' && displaySeconds)) {
                parts.push(`${secs} ${secs === 1 ? 'sec' : 'secs'}`);
            }
        }

        return parts.join(' ') || '0 secs';
    }

    // Hydrate when you know the unit type
    static hydrate<T extends typeof Unit, U extends InstanceType<T>>(
        UnitClass: T, 
        data: SerializedMeasurement
    ): Measurement<U> {
        const { value, unit: unitData } = data;
        
        // Find matching unit in the specified unit class
        const staticProps = Object.getOwnPropertyNames(UnitClass);
        
        for (const propName of staticProps) {
            const staticUnit = (UnitClass as any)[propName];
            
            // Skip non-unit properties
            if (!staticUnit || typeof staticUnit !== 'object' || !(staticUnit instanceof Unit)) {
                continue;
            }
            
            // Check if this unit matches our serialized data
            if (staticUnit.name === unitData.name &&
                staticUnit.symbol === unitData.symbol &&
                staticUnit.baseUnitConversionFactor === unitData.baseUnitConversionFactor) {
                return new Measurement<U>(value, staticUnit as U);
            }
        }
        
        throw new Error(`Unable to hydrate measurement: No matching unit found in ${UnitClass.name} for "${unitData.name}"`);
    }

    // Auto-hydrate by detecting the unit type first
    static hydrateAuto(data: SerializedMeasurement): Measurement<any> {
        for (const { class: UnitClass } of UNIT_CLASSES) {
            // Get all static properties that are unit instances
            const staticProps = Object.getOwnPropertyNames(UnitClass);
            
            for (const propName of staticProps) {
                const staticUnit = (UnitClass as any)[propName];
                
                // Skip non-unit properties
                if (!staticUnit || typeof staticUnit !== 'object' || !(staticUnit instanceof Unit)) {
                    continue;
                }
                
                // Check if this unit matches our serialized data
                if (staticUnit.name === data.unit.name &&
                    staticUnit.symbol === data.unit.symbol &&
                    staticUnit.baseUnitConversionFactor === data.unit.baseUnitConversionFactor) {
                    return new Measurement(data.value, staticUnit);
                }
            }
        }
        
        throw new Error(`Unable to hydrate measurement: Unknown unit with name "${data.unit.name}", symbol "${data.unit.symbol}"`);
    }

    // Detect what unit type a serialized measurement is (for advanced use cases)
    static detectUnitType(data: SerializedMeasurement): string | null {
        for (const { name: className, class: UnitClass } of UNIT_CLASSES) {
            // Get all static properties that are unit instances
            const staticProps = Object.getOwnPropertyNames(UnitClass);
            
            for (const propName of staticProps) {
                const staticUnit = (UnitClass as any)[propName];
                
                // Skip non-unit properties
                if (!staticUnit || typeof staticUnit !== 'object' || !(staticUnit instanceof Unit)) {
                    continue;
                }
                
                // Check if this unit matches our serialized data
                if (staticUnit.name === data.unit.name &&
                    staticUnit.symbol === data.unit.symbol &&
                    staticUnit.baseUnitConversionFactor === data.unit.baseUnitConversionFactor) {
                    return className;
                }
            }
        }
        
        return null;
    }

    // Convert to compact format for database storage
    toCompact(): CompactMeasurementBase {
        const type = getUnitType(this.unit);
        if (!type) {
            throw new Error(`Unable to determine unit type for ${this.unit.name}`);
        }
        
        return {
            type,
            unit: this.unit.symbol,
            value: this.value
        };
    }

    // Create from compact format
    static fromCompact(data: CompactMeasurementBase | CompactMeasurement<any>, useImperial: boolean = false): Measurement<Unit> {
        const unit = getUnitByTypeAndSymbol(data.type, data.unit, useImperial);

        if (!unit) {
            throw new Error(`Unknown unit: type="${data.type}", symbol="${data.unit}"`);
        }

        return new Measurement(data.value, unit);
    }

    // Convert mass to volume using density (g/mL)
    static convertMassToVolume(
        mass: Measurement<UnitMass>, 
        densityGramsPerML: number, 
        targetUnit?: UnitVolume
    ): Measurement<UnitVolume> {
        if (densityGramsPerML <= 0) {
            throw new Error("Density must be a positive number");
        }
        
        // Convert mass to grams first
        const massInGrams = mass.converted(UnitMass.grams).value;
        
        // Calculate volume in mL using density = mass/volume => volume = mass/density
        const volumeInML = massInGrams / densityGramsPerML;
        
        // Create measurement in milliliters first
        const volumeMeasurement = new Measurement(volumeInML, UnitVolume.milliliters);
        
        // Convert to target unit if specified, otherwise return as milliliters
        return targetUnit ? volumeMeasurement.converted(targetUnit) : volumeMeasurement;
    }

    // Convert volume to mass using density (g/mL)
    static convertVolumeToMass(
        volume: Measurement<UnitVolume>, 
        densityGramsPerML: number,
        targetUnit?: UnitMass
    ): Measurement<UnitMass> {
        if (densityGramsPerML <= 0) {
            throw new Error("Density must be a positive number");
        }
        
        // Convert volume to milliliters first
        const volumeInML = volume.converted(UnitVolume.milliliters).value;
        
        // Calculate mass in grams using density = mass/volume => mass = density * volume
        const massInGrams = densityGramsPerML * volumeInML;
        
        // Create measurement in grams first
        const massMeasurement = new Measurement(massInGrams, UnitMass.grams);
        
        // Convert to target unit if specified, otherwise return as grams
        return targetUnit ? massMeasurement.converted(targetUnit) : massMeasurement;
    }

}