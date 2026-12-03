import type { Settings, SettingsValidationErrors } from './SettingsContext.ts';

export const validateSettings = (settings: Settings): SettingsValidationErrors => {
  if (settings.nutWidth.value > settings.bridgeWidth.value) {
    const message = 'The string spacing at bridge needs to be greater than string spacing at nut';
    return {
      nutWidth: message,
      bridgeWidth: message,
    };
  }

  return {};
};
