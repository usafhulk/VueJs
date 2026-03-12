<template>
  <div class="code-block">
    <div class="code-header">
      <span class="lang-label">{{ language }}</span>
      <button class="copy-btn" @click="copyCode">{{ copied ? '✓ Copied' : 'Copy' }}</button>
    </div>
    <pre><code>{{ code }}</code></pre>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  code:     { type: String, required: true },
  language: { type: String, default: 'javascript' },
})

const copied = ref(false)

async function copyCode(event) {
  const codeEl = event.target.closest('.code-block').querySelector('code')
  await navigator.clipboard.writeText(codeEl.textContent)
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>

<style scoped>
.code-block {
  background: #1e2535;
  border-radius: 10px;
  overflow: hidden;
  font-size: 0.875rem;
  margin: 0.5rem 0 1rem;
}
.code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 1rem;
  background: #161d2f;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.lang-label {
  color: #a0afc0;
  font-size: 0.78rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
.copy-btn {
  background: transparent;
  border: 1px solid rgba(255,255,255,0.2);
  color: #a0afc0;
  font-size: 0.78rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.15s;
}
.copy-btn:hover {
  background: rgba(255,255,255,0.07);
  color: #fff;
}
pre {
  margin: 0;
  padding: 1.25rem 1.25rem;
  overflow-x: auto;
  color: #c9d1d9;
  line-height: 1.6;
  white-space: pre;
  font-family: 'Fira Code', 'Cascadia Code', Consolas, 'Courier New', monospace;
}
</style>
