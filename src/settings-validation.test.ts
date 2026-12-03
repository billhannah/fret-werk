import { describe, expect, it } from 'vitest';
import type { Settings } from './SettingsContext.ts';
import { validateSettings } from './settings-validation.ts';

const createSettings = (nutWidth: number, bridgeWidth: number): Settings => ({
  scaleLength: { value: 647.7, displayUnit: 'mm' },
  nutWidth: { value: nutWidth, displayUnit: 'mm' },
  nutThickness: { value: 3.175, displayUnit: 'mm' },
  fretboardExtensionBeforeNut: { value: 1.524, displayUnit: 'mm' },
  bridgeWidth: { value: bridgeWidth, displayUnit: 'mm' },
  numberOfStrings: 6,
  numberOfFrets: 22,
  fretboardOverhang: {
    atNut: { value: 3, displayUnit: 'mm' },
    atHeel: { value: 4, displayUnit: 'mm' },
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
});
