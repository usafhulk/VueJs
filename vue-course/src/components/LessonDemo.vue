<template>
  <div v-if="type" class="demo-wrapper">
    <h2 class="demo-title">🛠 Interactive Demo</h2>

    <!-- Template Syntax Demo -->
    <div v-if="type === 'template-syntax'" class="demo">
      <div class="demo-inputs">
        <label>Name: <input v-model="name" placeholder="Your name" /></label>
        <label>Show greeting? <input type="checkbox" v-model="showGreeting" /></label>
      </div>
      <div class="demo-output">
        <p v-if="showGreeting">Hello, <strong>{{ name || 'World' }}</strong>! 👋</p>
        <p v-else>Greeting is hidden.</p>
        <p>Expression: 2 + 2 = {{ 2 + 2 }}</p>
        <p>Name length: {{ (name || 'World').length }} characters</p>
      </div>
    </div>

    <!-- Data Binding Demo -->
    <div v-if="type === 'data-binding'" class="demo">
      <div class="demo-inputs">
        <label>Color: <input type="color" v-model="bindColor" /></label>
        <label>Font size (px): <input type="range" min="12" max="36" v-model.number="fontSize" /></label>
        <label>Bold? <input type="checkbox" v-model="isBold" /></label>
      </div>
      <div class="demo-output">
        <p
          :style="{ color: bindColor, fontSize: fontSize + 'px', fontWeight: isBold ? 'bold' : 'normal' }"
        >
          This text is reactively styled!
        </p>
        <p class="meta">color={{ bindColor }}, fontSize={{ fontSize }}px, bold={{ isBold }}</p>
      </div>
    </div>

    <!-- Directives Demo -->
    <div v-if="type === 'directives'" class="demo">
      <div class="demo-inputs">
        <label>Score (0-100): <input type="number" min="0" max="100" v-model.number="score" /></label>
        <label>Show list: <input type="checkbox" v-model="showList" /></label>
        <label>New fruit: <input v-model="newFruit" @keyup.enter="addFruit" placeholder="Press Enter to add" /></label>
      </div>
      <div class="demo-output">
        <p><strong>Grade:</strong>
          <span v-if="score >= 90"> A — Excellent! 🏆</span>
          <span v-else-if="score >= 80"> B — Great!</span>
          <span v-else-if="score >= 70"> C — Good</span>
          <span v-else-if="score >= 60"> D — Passing</span>
          <span v-else> F — Keep studying</span>
        </p>
        <div v-show="showList">
          <p><strong>Fruits ({{ fruits.length }}):</strong></p>
          <ul>
            <li v-for="(fruit, i) in fruits" :key="i">{{ fruit }}</li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Events Demo -->
    <div v-if="type === 'events'" class="demo">
      <div class="demo-inputs">
        <button class="demo-btn" @click="evtCount++">Click me (+1)</button>
        <button class="demo-btn" @dblclick="evtCount += 5">Double-click (+5)</button>
        <button class="demo-btn" @click="evtCount = 0">Reset</button>
        <input
          v-model="evtKey"
          @keydown.enter="evtMessages.push('Enter pressed!')"
          @keydown.esc="evtMessages = []"
          placeholder="Press Enter or Esc"
        />
      </div>
      <div class="demo-output">
        <p>Button clicked: <strong>{{ evtCount }}</strong> time(s)</p>
        <p v-for="(msg, i) in evtMessages" :key="i" class="evt-msg">{{ msg }}</p>
      </div>
    </div>

    <!-- Computed Demo -->
    <div v-if="type === 'computed'" class="demo">
      <div class="demo-inputs">
        <label>First name: <input v-model="cFirstName" /></label>
        <label>Last name: <input v-model="cLastName" /></label>
      </div>
      <div class="demo-output">
        <p>Full name (computed): <strong>{{ cFullName }}</strong></p>
        <p>Initials (computed): <strong>{{ cInitials }}</strong></p>
        <p>Name length (computed): <strong>{{ cFullName.length }}</strong></p>
      </div>
    </div>

    <!-- Components Demo -->
    <div v-if="type === 'components'" class="demo">
      <div class="demo-inputs">
        <label>Button label: <input v-model="btnLabel" /></label>
        <label>Variant:
          <select v-model="btnVariant">
            <option value="primary">primary</option>
            <option value="success">success</option>
            <option value="danger">danger</option>
          </select>
        </label>
        <label>Disabled: <input type="checkbox" v-model="btnDisabled" /></label>
      </div>
      <div class="demo-output">
        <DemoButton :label="btnLabel || 'Click me'" :variant="btnVariant" :disabled="btnDisabled" @click="btnClicks++" />
        <p>Button clicked: <strong>{{ btnClicks }}</strong> time(s)</p>
      </div>
    </div>

    <!-- Lifecycle Demo -->
    <div v-if="type === 'lifecycle'" class="demo">
      <div class="demo-inputs">
        <button class="demo-btn" @click="mountChild = !mountChild">
          {{ mountChild ? 'Unmount' : 'Mount' }} child component
        </button>
      </div>
      <div class="demo-output">
        <LifecycleChild v-if="mountChild" @log="lcLogs.push($event)" />
        <p v-else class="meta">Child is unmounted.</p>
        <div class="lc-logs">
          <p v-for="(entry, i) in lcLogs" :key="i" class="lc-entry">{{ entry }}</p>
        </div>
        <button v-if="lcLogs.length" class="demo-btn sm" @click="lcLogs = []">Clear log</button>
      </div>
    </div>

    <!-- Router Demo -->
    <div v-if="type === 'router'" class="demo">
      <div class="demo-inputs">
        <p class="meta">This course itself uses Vue Router! Current route: <code>{{ $route.path }}</code></p>
      </div>
      <div class="demo-output">
        <p>Navigate to a lesson using the sidebar — each lesson is a separate route with a dynamic <code>:slug</code> parameter.</p>
        <p>The URL updates without a full page reload thanks to Vue Router's history mode.</p>
      </div>
    </div>

    <!-- Pinia Demo -->
    <div v-if="type === 'pinia'" class="demo">
      <div class="demo-inputs">
        <button class="demo-btn" @click="piniaStore.increment()">
          Increment store count (+1)
        </button>
        <button class="demo-btn" @click="piniaStore.decrement()">
          Decrement store count (−1)
        </button>
        <button class="demo-btn" @click="piniaStore.reset()">Reset</button>
      </div>
      <div class="demo-output">
        <p>Store count: <strong>{{ piniaStore.count }}</strong></p>
        <p>Double (getter): <strong>{{ piniaStore.doubleCount }}</strong></p>
        <p class="meta">This counter uses a real Pinia store. The value persists as you navigate between lessons!</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useRoute } from 'vue-router'
import DemoButton from './demos/DemoButton.vue'
import LifecycleChild from './demos/LifecycleChild.vue'

defineProps({ type: { type: String, default: null } })

const $route = useRoute()

// template-syntax
const name = ref('Vue Learner')
const showGreeting = ref(true)

// data-binding
const bindColor = ref('#42b983')
const fontSize  = ref(20)
const isBold    = ref(false)

// directives
const score    = ref(85)
const showList = ref(true)
const fruits   = ref(['Apple', 'Banana', 'Cherry'])
const newFruit = ref('')
function addFruit() {
  if (newFruit.value.trim()) {
    fruits.value.push(newFruit.value.trim())
    newFruit.value = ''
  }
}

// events
const evtCount    = ref(0)
const evtKey      = ref('')
const evtMessages = ref([])

// computed
const cFirstName = ref('Jane')
const cLastName  = ref('Smith')
const cFullName  = computed(() => cFirstName.value + ' ' + cLastName.value)
const cInitials  = computed(() =>
  cFirstName.value && cLastName.value
    ? (cFirstName.value[0] + cLastName.value[0]).toUpperCase()
    : ''
)

// components
const btnLabel    = ref('Click me')
const btnVariant  = ref('primary')
const btnDisabled = ref(false)
const btnClicks   = ref(0)

// lifecycle
const mountChild = ref(true)
const lcLogs     = ref([])

// pinia demo store
const useDemoStore = defineStore('demo-counter', () => {
  const count = ref(0)
  const doubleCount = computed(() => count.value * 2)
  function increment() { count.value++ }
  function decrement() { count.value-- }
  function reset()     { count.value = 0 }
  return { count, doubleCount, increment, decrement, reset }
})
const piniaStore = useDemoStore()
</script>

<style scoped>
.demo-wrapper {
  margin-top: 2.5rem;
  padding: 1.75rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
}
.demo-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0 0 1.25rem;
}
.demo {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}
.demo-inputs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  align-items: center;
}
.demo-inputs label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.9rem;
  color: var(--color-text);
}
.demo-inputs input[type='text'],
.demo-inputs input:not([type='checkbox']):not([type='color']):not([type='range']):not([type='number']) {
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 0.875rem;
}
.demo-inputs input[type='number'] {
  width: 80px;
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-bg);
  color: var(--color-text);
}
.demo-inputs select {
  padding: 0.35rem 0.65rem;
  border: 1px solid var(--color-border);
  border-radius: 6px;
  background: var(--color-bg);
  color: var(--color-text);
  font-size: 0.875rem;
}
.demo-output {
  padding: 1rem 1.25rem;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  font-size: 0.9rem;
  line-height: 1.7;
}
.demo-output p { margin: 0.25rem 0; }
.meta { color: var(--color-text-light); font-size: 0.8rem; font-style: italic; }
.demo-btn {
  padding: 0.5rem 1rem;
  background: var(--color-primary);
  color: #fff;
  border: none;
  border-radius: 7px;
  cursor: pointer;
  font-size: 0.875rem;
  font-weight: 600;
  transition: opacity 0.15s;
}
.demo-btn:hover { opacity: 0.85; }
.demo-btn.sm { font-size: 0.78rem; padding: 0.3rem 0.75rem; }
.evt-msg { color: var(--color-primary); font-size: 0.875rem; }
.lc-logs { font-size: 0.82rem; }
.lc-entry {
  padding: 0.2rem 0.5rem;
  border-left: 3px solid var(--color-primary);
  margin: 0.2rem 0;
  color: var(--color-text-light);
}
</style>
