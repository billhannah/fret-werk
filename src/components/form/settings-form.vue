<script setup lang="ts">
import FormField from './form-field.vue';
import DistanceInput from './distance-input.vue';
import { inject } from 'vue';
import { settingsKey } from '../../SettingsContext.ts';
import NumericalInput from './numerical-input.vue';
import scaleLengthHelp from '../help/scale-length-help.fragment.html?raw';
import nutWidthHelp from '../help/nut-width-help.fragment.html?raw';
import nutThicknessHelp from '../help/nut-thickness-help.fragment.html?raw';
import FingerboardExtensionBeforeNutHelpFragment from '../help/fingerboard-extension-before-nut-help.fragment.html?raw';
import bridgeWidthHelp from '../help/bridge-width-help.fragment.html?raw';
import FretboardOverhangNutHelpFragment from '../help/fretboard-overhang-nut-help.fragment.html?raw';
import FretboardOverhangHeelHelpFragment from '../help/fretboard-overhang-heel-help.fragment.html?raw';

const settingsContext = inject(settingsKey);
if (!settingsContext) {
  throw new Error('Settings context was not provided.');
}

const validationErrors = settingsContext.validationErrors;

const updateNumberSetting = (key: 'numberOfFrets' | 'numberOfStrings', event: Event) => {
  if (!(event.target instanceof HTMLInputElement)) {
    return;
  }

  const value = event.target.valueAsNumber;
  if (Number.isFinite(value)) {
    settingsContext.updateSettings(key, value);
  }
};
</script>

<template>
  <form class="settings-form" @submit.prevent>
    <FormField for="scale-length" label="Scale Length" :help-text="scaleLengthHelp">
      <DistanceInput
        id="scale-length"
        :value="settingsContext.settings.scaleLength"
        label="Scale Length"
        @update:value="settingsContext.updateSettings('scaleLength', $event)"
      />
    </FormField>
    <FormField
      for="nut-width"
      label="Nut Width"
      :help-text="nutWidthHelp"
      :validation-message="validationErrors.nutWidth"
    >
      <DistanceInput
        id="nut-width"
        :value="settingsContext.settings.nutWidth"
        label="Nut Width"
        @update:value="settingsContext.updateSettings('nutWidth', $event)"
      />
    </FormField>
    <FormField for="nut-thickness" label="Nut Thickness" :help-text="nutThicknessHelp">
      <DistanceInput
        id="nut-thickness"
        :value="settingsContext.settings.nutThickness"
        label="Nut Thickness"
        @update:value="settingsContext.updateSettings('nutThickness', $event)"
      />
    </FormField>
    <FormField
      for="fretboard-extension-before-nut"
      label="Fretboard Extension Before Nut"
      :help-text="FingerboardExtensionBeforeNutHelpFragment"
    >
      <DistanceInput
        id="fretboard-extension-before-nut"
        :value="settingsContext.settings.fretboardExtensionBeforeNut"
        label="Fretboard Extension Before Nut"
        @update:value="settingsContext.updateSettings('fretboardExtensionBeforeNut', $event)"
      />
    </FormField>
    <FormField
      for="bridge-width"
      label="Bridge width"
      :help-text="bridgeWidthHelp"
      :validation-message="validationErrors.bridgeWidth"
    >
      <DistanceInput
        id="bridge-width"
        :value="settingsContext.settings.bridgeWidth"
        label="Bridge Width"
        @update:value="settingsContext.updateSettings('bridgeWidth', $event)"
      />
    </FormField>
    <FormField label="Number of Frets" for="number-of-frets">
      <NumericalInput
        id="number-of-frets"
        :min="1"
        :value="settingsContext.settings.numberOfFrets"
        @input="updateNumberSetting('numberOfFrets', $event)"
      />
    </FormField>
    <FormField
      label="Number of Strings"
      for="number-of-strings"
      :validation-message="validationErrors.numberOfStrings"
    >
      <NumericalInput
        id="number-of-strings"
        :min="2"
        :step="1"
        :value="settingsContext.settings.numberOfStrings"
        @input="updateNumberSetting('numberOfStrings', $event)"
      />
    </FormField>
    <FormField
      label="Fretboard Overhang at Nut"
      for="fretboard-overhang-at-nut"
      :help-text="FretboardOverhangNutHelpFragment"
      :validation-message="validationErrors['fretboardOverhang.atNut']"
    >
      <DistanceInput
        id="fretboard-overhang-at-nut"
        :value="settingsContext.settings.fretboardOverhang.atNut"
        label="Fretboard Overhang at Nut"
        @update:value="
          settingsContext.updateSettings('fretboardOverhang', {
            ...settingsContext.settings.fretboardOverhang,
            atNut: $event,
          })
        "
      />
    </FormField>
    <FormField
      label="Fretboard Overhang at Heel"
      for="fretboard-overhang-at-heel"
      :help-text="FretboardOverhangHeelHelpFragment"
      :validation-message="validationErrors['fretboardOverhang.atHeel']"
    >
      <DistanceInput
        id="fretboard-overhang-at-heel"
        :value="settingsContext.settings.fretboardOverhang.atHeel"
        label="Fretboard Overhang at Heel"
        @update:value="
          settingsContext.updateSettings('fretboardOverhang', {
            ...settingsContext.settings.fretboardOverhang,
            atHeel: $event,
          })
        "
      />
    </FormField>
    <FormField label="Overhang Past Last Fret" for="overhang-past-last-fret">
      <DistanceInput
        id="overhang-past-last-fret"
        :value="settingsContext.settings.overhangPastLastFret"
        label="Overhang Past Last Fret"
        @update:value="settingsContext.updateSettings('overhangPastLastFret', $event)"
      />
    </FormField>
    <FormField label="Corner Radius" for="corner-radius">
      <DistanceInput
        id="corner-radius"
        :value="settingsContext.settings.cornerRadius"
        label="Corner Radius"
        @update:value="settingsContext.updateSettings('cornerRadius', $event)"
      />
    </FormField>
  </form>
</template>

<style scoped>
.settings-form {
  padding: 0 1.5rem;
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
}
</style>
