<script setup lang="ts">
import Help from '../help/index.vue';

const props = defineProps<{
  label: string;
  for: string;
  validationMessage?: string;
  helpText?: string;
}>();
</script>

<template>
  <div class="form-field" :class="{ 'has-validation-error': props.validationMessage?.trim() }">
    <div class="label-row">
      <label class="label" :for="props.for">{{ props.label }}</label>
      <Help :id="props.for" :label="props.label" :help-text="props.helpText" />
    </div>
    <slot />
    <div class="validation-message" v-if="props.validationMessage?.trim()">
      {{ props.validationMessage }}
    </div>
  </div>
</template>

<style scoped>
.form-field {
  display: grid;
  gap: 0.5rem;
  min-width: 0;
}
.label-row {
  display: flex;
  align-items: center;
  gap: 0.375rem;
}
.label {
  font-weight: 600;
}
.validation-message {
  color: var(--tomato-jam);
}
.form-field.has-validation-error :deep(input),
.form-field.has-validation-error :deep(select) {
  border-color: var(--tomato-jam);
}
</style>
