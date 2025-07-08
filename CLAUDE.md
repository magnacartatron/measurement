# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Build and Test
- `npm run build` - Clean build directory and compile TypeScript to JavaScript
- `npm run clean` - Remove build directory
- `npm test` - Run Jest test suite with coverage
- `npm run lint` - Run ESLint on all .js and .ts files
- `npm run lint:fix` - Run ESLint with automatic fixes
- `npm start` - Run the compiled JavaScript from build/index.js

### Publishing
- `npm run prepare` - Automatically runs build before install
- `npm run prepublishOnly` - Runs build and test before publishing

## Code Architecture

This is a TypeScript library for unit conversion and measurement handling. The architecture follows a clean, object-oriented design:

### Core Components

1. **Measurement Class** (`src/Measurement.ts`):
   - Generic class `Measurement<U extends Unit>` that wraps a value with its unit
   - Provides conversion, arithmetic operations (add, subtract), and comparison methods
   - Handles specialized conversions for temperature and fuel efficiency units
   - Both instance and static methods available for all operations

2. **Unit System** (`src/units/`):
   - Base `Unit` class with `IUnit` interface defining the contract
   - Each unit type (Temperature, Speed, Length, etc.) has its own class extending `Unit`
   - Units store conversion factors to a base unit for linear conversions
   - Special handling for non-linear conversions (temperature, fuel efficiency)

3. **Unit Types**:
   - 23+ unit types including: Temperature, Speed, Length, Mass, Volume, Area, Energy, Power, Pressure, etc.
   - Each unit type class provides static instances for common units (e.g., `UnitTemperature.celsius`)
   - All units follow the same pattern with base unit conversion factors

### Key Design Patterns

- **Type Safety**: Heavy use of TypeScript generics to ensure type safety between compatible units
- **Extensibility**: Easy to add new unit types by extending the base `Unit` class
- **Consistency**: All unit operations follow the same patterns (static and instance methods)
- **Error Handling**: Proper error messages for incompatible unit conversions

### Testing Structure

- Tests are in the `tests/` directory with one test file per unit type
- Jest configuration includes coverage reporting
- All tests follow the pattern `*.test.ts`

### Build Configuration

- TypeScript compiled to CommonJS in `build/` directory
- Generates declaration files (.d.ts) for TypeScript consumers
- ESLint for code quality
- Package exports only the build artifacts

## Important Notes

- Temperature and fuel efficiency units require special conversion handling (non-linear)
- All other units use linear conversion via base unit factors
- The library is designed as an npm package with proper exports in `src/index.ts`
- Coverage reporting is enabled by default when running tests