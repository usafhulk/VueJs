<template>
  <button
    class="demo-button"
    :class="'variant-' + variant"
    :disabled="disabled"
    @click="$emit('click')"
  >
    {{ label }}
  </button>
</template>

<script setup>
defineProps({
  label:    { type: String,  default: 'Button' },
  variant:  { type: String,  default: 'primary' },
  disabled: { type: Boolean, default: false },
})
defineEmits(['click'])
</script>

<style scoped>
.demo-button {
  padding: 0.55rem 1.25rem;
  border: none;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.15s;
}
.demo-button:disabled { opacity: 0.45; cursor: not-allowed; }
.variant-primary { background: #42b983; color: #fff; }
.variant-success { background: #22c55e; color: #fff; }
.variant-danger  { background: #ef4444; color: #fff; }
.demo-button:not(:disabled):hover { opacity: 0.85; }
</style>
