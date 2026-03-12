<template>
  <div class="lc-child">
    <p>👶 Child component is <strong>mounted</strong>.</p>
    <button class="update-btn" @click="count++">Update state (count: {{ count }})</button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUpdated, onBeforeUnmount, onUnmounted } from 'vue'

const emit = defineEmits(['log'])
const count = ref(0)

onMounted(()       => emit('log', '✅ onMounted — component added to DOM'))
onUpdated(()       => emit('log', '🔄 onUpdated — state changed, DOM re-rendered'))
onBeforeUnmount(() => emit('log', '⚠️  onBeforeUnmount — about to be removed'))
onUnmounted(()     => emit('log', '🗑  onUnmounted — removed from DOM'))
</script>

<style scoped>
.lc-child {
  padding: 0.75rem 1rem;
  border: 1.5px dashed #42b983;
  border-radius: 8px;
  display: flex;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}
.lc-child p { margin: 0; }
.update-btn {
  padding: 0.35rem 0.75rem;
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.8rem;
}
</style>
