import { describe, expect, it } from 'vitest';
import type { Settings } from './SettingsContext.ts';
import { validateSettings } from './settings-validation.ts';

const createSettings = (
  nutWidth: number,
  bridgeWidth: number,
  numberOfStrings = 6,
  overhangAtNut = 3,
  overhangAtHeel = 4,
): Settings => ({
  scaleLength: { value: 647.7, displayUnit: 'mm' },
  nutWidth: { value: nutWidth, displayUnit: 'mm' },
  nutThickness: { value: 3.175, displayUnit: 'mm' },
  fretboardExtensionBeforeNut: { value: 1.524, displayUnit: 'mm' },
  bridgeWidth: { value: bridgeWidth, displayUnit: 'mm' },
  numberOfStrings,
  numberOfFrets: 22,
  fretboardOverhang: {
    atNut: { value: overhangAtNut, displayUnit: 'mm' },
    atHeel: { value: overhangAtHeel, displayUnit: 'mm' },
  },
});

describe('validateSettings', () => {
  it('reports the string spacing error on both fields when nut spacing exceeds bridge spacing', () => {
    const message = 'The string spacing at bridge needs to be greater than string spacing at nut';

    expect(validateSettings(createSettings(53, 52))).toEqual({
      nutWidth: message,
      bridgeWidth: message,
    });
  });

  it('does not report a string spacing error when bridge spacing is greater than or equal to nut spacing', () => {
    expect(validateSettings(createSettings(52, 53))).toEqual({});
    expect(validateSettings(createSettings(52, 52))).toEqual({});
  });

  it('reports an error when fewer than two strings are set', () => {
    expect(validateSettings(createSettings(52, 53, 1))).toEqual({
      numberOfStrings: 'Number of strings must be at least 2.',
    });
  });

  it('reports string count and spacing errors together', () => {
    const spacingMessage =
      'The string spacing at bridge needs to be greater than string spacing at nut';

    expect(validateSettings(createSettings(53, 52, 1))).toEqual({
      nutWidth: spacingMessage,
      bridgeWidth: spacingMessage,
      numberOfStrings: 'Number of strings must be at least 2.',
    });
  });

  it('reports an overhang error on both fields when only one value is non-zero', () => {
    const message = 'Both fretboard overhang values must be non-zero, or both must be zero.';

    expect(validateSettings(createSettings(52, 53, 6, 3, 0))).toMatchObject({
      'fretboardOverhang.atNut': message,
      'fretboardOverhang.atHeel': message,
    });
    expect(validateSettings(createSettings(52, 53, 6, 0, 4))).toMatchObject({
      'fretboardOverhang.atNut': message,
      'fretboardOverhang.atHeel': message,
    });
  });

  it('does not report an overhang error when both values are zero or non-zero', () => {
    expect(validateSettings(createSettings(52, 53, 6, 0, 0))).toEqual({});
    expect(validateSettings(createSettings(52, 53, 6, 3, 4))).toEqual({});
  });
});
