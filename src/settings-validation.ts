import type { Settings, SettingsValidationErrors } from './SettingsContext.ts';

export const validateSettings = (settings: Settings): SettingsValidationErrors => {
  const errors: SettingsValidationErrors = {};

  if (settings.nutWidth.value > settings.bridgeWidth.value) {
    const message = 'The string spacing at bridge needs to be greater than string spacing at nut';
    errors.nutWidth = message;
    errors.bridgeWidth = message;
  }

  if (settings.numberOfStrings < 2) {
    errors.numberOfStrings = 'Number of strings must be at least 2.';
  }

  const overhangAtNut = settings.fretboardOverhang.atNut.value !== 0;
  const overhangAtHeel = settings.fretboardOverhang.atHeel.value !== 0;
  if (overhangAtNut !== overhangAtHeel) {
    const message = 'Both fretboard overhang values must be non-zero, or both must be zero.';
    errors['fretboardOverhang.atNut'] = message;
    errors['fretboardOverhang.atHeel'] = message;
  }

  return errors;
};
