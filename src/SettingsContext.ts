import type { ComputedRef, InjectionKey } from 'vue';

export const lengthUnits = ['mm', 'cm', 'inch'] as const;
export type lengthUnit = (typeof lengthUnits)[number];
export type length = {
  value: number;
  displayUnit: lengthUnit;
};

export interface Settings {
  scaleLength: length;
  nutWidth: length;
  nutThickness: length;
  fretboardExtensionBeforeNut: length;
  bridgeWidth: length;
  numberOfStrings: number;
  numberOfFrets: number;
  fretboardOverhang: {
    atNut: length;
    atHeel: length;
  };
  overhangPastLastFret: length;
  cornerRadius: length;
}

export type SettingsValidationErrors = Partial<
  Record<
    | Exclude<keyof Settings, 'fretboardOverhang'>
    | 'fretboardOverhang.atNut'
    | 'fretboardOverhang.atHeel',
    string
  >
>;

export interface SettingsContext {
  settings: Settings;
  validationErrors: ComputedRef<SettingsValidationErrors>;
  updateSettings: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
}

const settingsKey: InjectionKey<SettingsContext> = Symbol('settings');

export { settingsKey };
