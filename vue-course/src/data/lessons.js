export const lessonContent = {
  introduction: {
    title: 'Introduction & Template Syntax',
    duration: '15 min',
    description:
      'Learn what Vue.js is, why it matters, and how to write your first template.',
    sections: [
      {
        heading: 'What is Vue.js?',
        body: `Vue.js is a progressive JavaScript framework for building user interfaces. Unlike monolithic frameworks, Vue is designed to be incrementally adoptable. Its core library focuses on the view layer only, and it is easy to integrate with other libraries or existing projects.

Vue 3, released in 2020, introduced the Composition API, improved TypeScript support, and significant performance improvements over Vue 2.`,
      },
      {
        heading: 'Creating a Vue Application',
        body: `Every Vue application starts by creating an app instance with createApp() and mounting it to a DOM element.`,
        code: `import { createApp } from 'vue'
import App from './App.vue'

const app = createApp(App)
app.mount('#app')`,
        language: 'javascript',
      },
      {
        heading: 'Single File Components (SFC)',
        body: `Vue's Single File Components (*.vue files) allow you to collocate a component's template, logic, and styling in a single file.`,
        code: `<template>
  <h1>{{ greeting }}</h1>
</template>

<script setup>
const greeting = 'Hello, Vue!'
</script>

<style scoped>
h1 { color: #42b983; }
</style>`,
        language: 'html',
      },
      {
        heading: 'Text Interpolation',
        body: `The most basic form of data binding is text interpolation using the "Mustache" syntax (double curly braces).`,
        code: `<template>
  <p>Message: {{ msg }}</p>
  <p>Sum: {{ 1 + 1 }}</p>
  <p>Ternary: {{ isActive ? 'Yes' : 'No' }}</p>
</template>`,
        language: 'html',
      },
      {
        heading: 'Raw HTML',
        body: `If you need to render actual HTML, use the v-html directive. Be careful — rendering arbitrary HTML can be dangerous (XSS).`,
        code: `<template>
  <!-- rawHtml = '<span style="color: red">Red text</span>' -->
  <p v-html="rawHtml"></p>
</template>`,
        language: 'html',
      },
    ],
    quiz: [
      {
        question: 'Which syntax is used for text interpolation in Vue templates?',
        options: ['${expr}', '{{expr}}', '@expr', '#expr'],
        answer: 1,
      },
      {
        question: 'What file extension do Vue Single File Components use?',
        options: ['.js', '.html', '.vue', '.jsx'],
        answer: 2,
      },
    ],
  },

  'data-binding': {
    title: 'Data Binding & Reactivity',
    duration: '20 min',
    description:
      'Understand Vue\'s reactivity system and how to bind data to the DOM with ref, reactive, and v-bind.',
    sections: [
      {
        heading: 'ref() — Reactive Primitives',
        body: `ref() is the recommended way to declare reactive state for primitive values (strings, numbers, booleans). Access or mutate the value through the .value property inside script, while templates unwrap it automatically.`,
        code: `<script setup>
import { ref } from 'vue'

const count = ref(0)
const name  = ref('Alice')

function increment() {
  count.value++
}
</script>

<template>
  <p>Count: {{ count }}</p>
  <p>Name: {{ name }}</p>
  <button @click="increment">+1</button>
</template>`,
        language: 'html',
      },
      {
        heading: 'reactive() — Reactive Objects',
        body: `reactive() makes an entire object deeply reactive. Properties are accessed directly — no .value needed.`,
        code: `<script setup>
import { reactive } from 'vue'

const user = reactive({ name: 'Bob', age: 30 })

function birthday() {
  user.age++
}
</script>

<template>
  <p>{{ user.name }} is {{ user.age }} years old.</p>
  <button @click="birthday">Birthday 🎂</button>
</template>`,
        language: 'html',
      },
      {
        heading: 'Attribute Binding with v-bind',
        body: `Use v-bind (or its shorthand :) to reactively bind a DOM attribute to an expression.`,
        code: `<template>
  <!-- Full syntax -->
  <img v-bind:src="imageSrc" v-bind:alt="imageAlt" />

  <!-- Shorthand -->
  <a :href="url" :class="{ active: isActive }">Link</a>
</template>`,
        language: 'html',
      },
      {
        heading: 'Class & Style Bindings',
        body: `Vue provides special enhancements when using v-bind with class and style.`,
        code: `<script setup>
import { ref } from 'vue'
const isError = ref(false)
const color   = ref('#42b983')
</script>

<template>
  <!-- Object syntax -->
  <p :class="{ 'text-error': isError }">Status</p>

  <!-- Inline style -->
  <p :style="{ color, fontSize: '18px' }">Styled text</p>
</template>`,
        language: 'html',
      },
    ],
    quiz: [
      {
        question: 'Which function creates a reactive primitive value?',
        options: ['reactive()', 'ref()', 'computed()', 'watch()'],
        answer: 1,
      },
      {
        question: 'What is the shorthand for v-bind?',
        options: ['@', '#', ':', '!'],
        answer: 2,
      },
    ],
  },

  directives: {
    title: 'Directives',
    duration: '20 min',
    description:
      'Master Vue\'s built-in directives: v-if, v-else, v-show, v-for, and v-model.',
    sections: [
      {
        heading: 'Conditional Rendering — v-if / v-else / v-else-if',
        body: `v-if conditionally renders an element. The block is only rendered if the directive's expression returns a truthy value.`,
        code: `<template>
  <p v-if="score >= 90">Excellent!</p>
  <p v-else-if="score >= 70">Good job!</p>
  <p v-else>Keep practising.</p>
</template>`,
        language: 'html',
      },
      {
        heading: 'v-show — Toggle Visibility',
        body: `v-show toggles the element's CSS display property instead of removing it from the DOM. Prefer v-show when you toggle something frequently.`,
        code: `<template>
  <button @click="show = !show">Toggle</button>
  <p v-show="show">I am visible!</p>
</template>`,
        language: 'html',
      },
      {
        heading: 'List Rendering — v-for',
        body: `Use v-for to render a list of items. Always provide a unique :key to help Vue track DOM nodes efficiently.`,
        code: `<script setup>
const fruits = ['Apple', 'Banana', 'Cherry']
const users  = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
]
</script>

<template>
  <ul>
    <li v-for="(fruit, index) in fruits" :key="index">
      {{ index + 1 }}. {{ fruit }}
    </li>
  </ul>

  <ul>
    <li v-for="user in users" :key="user.id">{{ user.name }}</li>
  </ul>
</template>`,
        language: 'html',
      },
      {
        heading: 'Two-Way Binding — v-model',
        body: `v-model creates a two-way binding between a form input and a reactive variable. It is syntactic sugar over :value and @input.`,
        code: `<script setup>
import { ref } from 'vue'
const text    = ref('')
const checked = ref(false)
const picked  = ref('option1')
</script>

<template>
  <input v-model="text" placeholder="Type here..." />
  <p>You typed: {{ text }}</p>

  <input type="checkbox" v-model="checked" /> Agree?
  <p>Agreed: {{ checked }}</p>

  <select v-model="picked">
    <option value="option1">Option 1</option>
    <option value="option2">Option 2</option>
  </select>
  <p>Picked: {{ picked }}</p>
</template>`,
        language: 'html',
      },
    ],
    quiz: [
      {
        question: 'Which directive should you prefer when toggling visibility frequently?',
        options: ['v-if', 'v-show', 'v-toggle', 'v-display'],
        answer: 1,
      },
      {
        question: 'Why is the :key attribute important with v-for?',
        options: [
          'It sets the CSS key property',
          'It helps Vue identify and track list items for efficient DOM updates',
          'It is required for the loop to work',
          'It adds an index to each item',
        ],
        answer: 1,
      },
    ],
  },

  events: {
    title: 'Event Handling & Methods',
    duration: '15 min',
    description:
      'Listen to DOM events with v-on, write handler methods, and use event modifiers.',
    sections: [
      {
        heading: 'Listening to Events with v-on',
        body: `Use the v-on directive (shorthand: @) to listen to DOM events and run JavaScript when triggered.`,
        code: `<script setup>
import { ref } from 'vue'
const count = ref(0)

function reset() {
  count.value = 0
}
</script>

<template>
  <!-- Inline handler -->
  <button @click="count++">Clicked {{ count }} times</button>

  <!-- Method handler -->
  <button @click="reset">Reset</button>
</template>`,
        language: 'html',
      },
      {
        heading: 'Event Object',
        body: `Inline handlers can access the native DOM event with $event. Method handlers automatically receive it as the first argument.`,
        code: `<script setup>
function handleClick(event) {
  console.log(event.target.tagName)
}

function warn(message, event) {
  if (event) event.preventDefault()
  alert(message)
}
</script>

<template>
  <button @click="handleClick">Log target</button>
  <a href="https://vuejs.org" @click="warn('not yet!', $event)">Vue docs</a>
</template>`,
        language: 'html',
      },
      {
        heading: 'Event Modifiers',
        body: `Vue provides event modifiers as suffixes to v-on so you can focus on logic instead of DOM details.

.stop — event.stopPropagation()
.prevent — event.preventDefault()
.self — only triggers if target is the element itself
.once — listener fires once then is removed`,
        code: `<template>
  <form @submit.prevent="onSubmit">...</form>
  <a @click.stop="doSomething">No bubble</a>
  <button @click.once="greet">Greet once</button>
</template>`,
        language: 'html',
      },
      {
        heading: 'Key Modifiers',
        body: `Listen for specific keyboard keys using key modifiers: .enter, .tab, .delete, .esc, .space, .up, .down, .left, .right.`,
        code: `<template>
  <!-- Only calls submit when Enter is pressed -->
  <input @keyup.enter="submit" />

  <!-- Only calls clear when Escape is pressed -->
  <input @keyup.esc="clear" />

  <!-- Ctrl+Enter -->
  <input @keyup.ctrl.enter="send" />
</template>`,
        language: 'html',
      },
    ],
    quiz: [
      {
        question: 'What is the shorthand for v-on?',
        options: [':', '#', '@', '!'],
        answer: 2,
      },
      {
        question: 'Which modifier prevents the default browser action?',
        options: ['.stop', '.prevent', '.default', '.block'],
        answer: 1,
      },
    ],
  },

  computed: {
    title: 'Computed Properties & Watchers',
    duration: '20 min',
    description:
      'Use computed() to derive state and watch() / watchEffect() to react to changes.',
    sections: [
      {
        heading: 'Computed Properties',
        body: `Computed properties are reactive values derived from other state. Vue caches them based on their reactive dependencies — they only re-evaluate when those dependencies change.`,
        code: `<script setup>
import { ref, computed } from 'vue'

const firstName = ref('John')
const lastName  = ref('Doe')

const fullName = computed(() => firstName.value + ' ' + lastName.value)
const initials = computed(() =>
  (firstName.value[0] + lastName.value[0]).toUpperCase()
)
</script>

<template>
  <p>{{ fullName }}</p>
  <p>Initials: {{ initials }}</p>
</template>`,
        language: 'html',
      },
      {
        heading: 'Writable Computed',
        body: `A computed property can have both a getter and a setter.`,
        code: `<script setup>
import { ref, computed } from 'vue'

const firstName = ref('John')
const lastName  = ref('Doe')

const fullName = computed({
  get() {
    return firstName.value + ' ' + lastName.value
  },
  set(newValue) {
    [firstName.value, lastName.value] = newValue.split(' ')
  },
})
</script>`,
        language: 'javascript',
      },
      {
        heading: 'watch()',
        body: `watch() lets you perform side effects (API calls, DOM manipulation) in reaction to state changes. It is lazy by default — only runs when the source changes.`,
        code: `<script setup>
import { ref, watch } from 'vue'

const query   = ref('')
const results = ref([])

watch(query, async (newVal) => {
  if (newVal.length < 2) { results.value = []; return }
  const res = await fetch('/api/search?q=' + newVal)
  results.value = await res.json()
})
</script>`,
        language: 'javascript',
      },
      {
        heading: 'watchEffect()',
        body: `watchEffect() immediately runs the callback and automatically tracks all reactive dependencies accessed inside it.`,
        code: `<script setup>
import { ref, watchEffect } from 'vue'

const id   = ref(1)
const data = ref(null)

watchEffect(async () => {
  // Automatically re-runs when 'id' changes
  const res  = await fetch('/api/users/' + id.value)
  data.value = await res.json()
})
</script>`,
        language: 'javascript',
      },
    ],
    quiz: [
      {
        question: 'What is the main advantage of computed properties over methods?',
        options: [
          'They are faster to write',
          'They are cached based on reactive dependencies',
          'They can accept arguments',
          'They update the DOM directly',
        ],
        answer: 1,
      },
      {
        question: 'Which watcher immediately runs its callback and auto-tracks dependencies?',
        options: ['watch()', 'watchEffect()', 'computed()', 'onMounted()'],
        answer: 1,
      },
    ],
  },

  components: {
    title: 'Components & Props',
    duration: '25 min',
    description:
      'Learn to split UIs into reusable components, pass data with props, and emit events to parents.',
    sections: [
      {
        heading: 'Defining & Using Components',
        body: `Components let you split a complex UI into small, reusable pieces. With script setup, imported components are automatically available in the template.`,
        code: `<!-- ChildComponent.vue -->
<template>
  <p>I am a child component!</p>
</template>

<!-- ParentComponent.vue -->
<script setup>
import ChildComponent from './ChildComponent.vue'
</script>

<template>
  <ChildComponent />
  <ChildComponent />
</template>`,
        language: 'html',
      },
      {
        heading: 'Props',
        body: `Props are custom attributes you can register on a component to pass data from parent to child. Use defineProps() in script setup.`,
        code: `<!-- Button.vue -->
<script setup>
const props = defineProps({
  label:    { type: String,  required: true },
  variant:  { type: String,  default: 'primary' },
  disabled: { type: Boolean, default: false },
})
</script>

<template>
  <button :class="['btn', 'btn-' + variant]" :disabled="disabled">
    {{ label }}
  </button>
</template>`,
        language: 'html',
      },
      {
        heading: 'Emitting Events',
        body: `Child components communicate back to parents by emitting custom events using defineEmits(). The parent listens with @eventName.`,
        code: `<!-- SearchInput.vue -->
<script setup>
import { ref } from 'vue'

const emit  = defineEmits(['search'])
const query = ref('')

function onSubmit() {
  emit('search', query.value)
}
</script>

<template>
  <input v-model="query" @keyup.enter="onSubmit" placeholder="Search..." />
  <button @click="onSubmit">Search</button>
</template>`,
        language: 'html',
      },
      {
        heading: 'Slots',
        body: `Slots allow a parent component to inject content into a child component's template, making components highly composable.`,
        code: `<!-- Card.vue -->
<template>
  <div class="card">
    <header v-if="$slots.header">
      <slot name="header" />
    </header>
    <main>
      <slot />
    </main>
    <footer v-if="$slots.footer">
      <slot name="footer" />
    </footer>
  </div>
</template>

<!-- Parent usage -->
<template>
  <Card>
    <template #header>My Title</template>
    <p>Card body content goes here.</p>
    <template #footer>Footer info</template>
  </Card>
</template>`,
        language: 'html',
      },
    ],
    quiz: [
      {
        question: 'How do you receive props in script setup?',
        options: ['this.props', 'defineProps()', 'useProps()', 'inject()'],
        answer: 1,
      },
      {
        question: 'What is the correct way for a child to communicate back to the parent?',
        options: [
          "Modify the parent's data directly",
          'Use provide/inject',
          'Emit a custom event with defineEmits()',
          'Use a global variable',
        ],
        answer: 2,
      },
    ],
  },

  lifecycle: {
    title: 'Lifecycle Hooks',
    duration: '15 min',
    description:
      'Understand the Vue component lifecycle and use hooks to run code at the right time.',
    sections: [
      {
        heading: 'The Component Lifecycle',
        body: `Every Vue component instance goes through several lifecycle stages — creation, mounting, updating, and unmounting. Lifecycle hooks let you run custom code at each stage.

Commonly used hooks with the Composition API:
- onMounted — component is inserted into the DOM
- onUpdated — component re-rendered after a reactive data change
- onUnmounted — component removed from the DOM
- onBeforeMount / onBeforeUpdate / onBeforeUnmount — before each stage`,
        code: `<script setup>
import {
  ref,
  onBeforeMount,
  onMounted,
  onBeforeUpdate,
  onUpdated,
  onBeforeUnmount,
  onUnmounted,
} from 'vue'

const count = ref(0)

onBeforeMount(() => console.log('Before mount'))
onMounted(()      => console.log('Mounted — DOM is ready'))
onBeforeUpdate(() => console.log('Before update'))
onUpdated(()      => console.log('Updated'))
onBeforeUnmount(()=> console.log('Before unmount'))
onUnmounted(()    => console.log('Unmounted'))
</script>`,
        language: 'javascript',
      },
      {
        heading: 'Common Use Cases',
        body: `onMounted is the right place to fetch initial data, initialise third-party libraries, and subscribe to events.

onUnmounted is the right place to cancel timers, unsubscribe from events, and tear down third-party libraries.`,
        code: `<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const users = ref([])
let   timer = null

onMounted(async () => {
  const res = await fetch('/api/users')
  users.value = await res.json()

  timer = setInterval(() => console.log('tick'), 1000)
})

onUnmounted(() => {
  clearInterval(timer)   // prevent memory leak
})
</script>`,
        language: 'javascript',
      },
    ],
    quiz: [
      {
        question: 'Which lifecycle hook runs after the component is inserted into the DOM?',
        options: ['onCreated()', 'onBeforeMount()', 'onMounted()', 'onUpdated()'],
        answer: 2,
      },
      {
        question: 'Where should you clean up timers or event listeners?',
        options: ['onMounted()', 'onUpdated()', 'onUnmounted()', 'onCreated()'],
        answer: 2,
      },
    ],
  },

  router: {
    title: 'Vue Router',
    duration: '25 min',
    description:
      'Add client-side routing to your Vue app with Vue Router 4 — defining routes, navigating, and using route params.',
    sections: [
      {
        heading: 'Setting Up Vue Router',
        body: `Install Vue Router and create a router instance with createRouter(). Pass your routes array and choose a history mode.`,
        code: `// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import HomeView  from '../views/HomeView.vue'
import AboutView from '../views/AboutView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',      name: 'home',  component: HomeView },
    { path: '/about', name: 'about', component: AboutView },
  ],
})

export default router`,
        language: 'javascript',
      },
      {
        heading: 'RouterView & RouterLink',
        body: `RouterView renders the component matched by the current route. RouterLink creates accessible navigation links without full page reloads.`,
        code: `<!-- App.vue -->
<template>
  <nav>
    <RouterLink to="/">Home</RouterLink>
    <RouterLink to="/about">About</RouterLink>
    <RouterLink :to="{ name: 'user', params: { id: 42 } }">
      User 42
    </RouterLink>
  </nav>

  <RouterView />
</template>`,
        language: 'html',
      },
      {
        heading: 'Dynamic Route Parameters',
        body: `Use a colon : to define dynamic segments. Access them inside the component with useRoute().`,
        code: `// Route definition
{ path: '/users/:id', name: 'user', component: UserView }

<!-- UserView.vue -->
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
// route.params.id — the dynamic segment
</script>

<template>
  <h1>User {{ route.params.id }}</h1>
</template>`,
        language: 'javascript',
      },
      {
        heading: 'Programmatic Navigation',
        body: `Use useRouter() to navigate programmatically — after form submission, authentication, etc.`,
        code: `<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()

async function login(credentials) {
  await authService.login(credentials)
  router.push({ name: 'dashboard' })
  // router.replace({ name: 'home' })
  // router.back()
}
</script>`,
        language: 'javascript',
      },
      {
        heading: 'Navigation Guards',
        body: `Guards allow you to control access to routes. Global guards are useful for authentication checks.`,
        code: `router.beforeEach((to, from) => {
  const isAuthenticated = !!localStorage.getItem('token')

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: 'login' }
  }
})

// Mark routes that require authentication
{ path: '/dashboard', meta: { requiresAuth: true }, component: Dashboard }`,
        language: 'javascript',
      },
    ],
    quiz: [
      {
        question: "Which component renders the matched route's component?",
        options: ['<RouterLink>', '<RouterView>', '<RouterOutlet>', '<ViewRouter>'],
        answer: 1,
      },
      {
        question: 'How do you access route parameters in script setup?',
        options: [
          'this.$route.params',
          'useRoute().params',
          'defineProps({ params })',
          'inject("route").params',
        ],
        answer: 1,
      },
    ],
  },

  pinia: {
    title: 'State Management with Pinia',
    duration: '25 min',
    description:
      "Manage shared application state with Pinia — Vue's official state management library.",
    sections: [
      {
        heading: 'What is Pinia?',
        body: `Pinia is Vue's official state management library. It replaces Vuex and provides a simpler, fully type-safe API built on top of the Composition API.

Key concepts:
- Stores — independent state containers
- State — reactive data (like ref)
- Getters — computed properties derived from state
- Actions — methods that can be async and mutate state`,
        code: `// main.js
import { createApp }   from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

createApp(App)
  .use(createPinia())
  .mount('#app')`,
        language: 'javascript',
      },
      {
        heading: 'Defining a Store (Setup Stores)',
        body: `The recommended way to define a Pinia store is with a Setup Store, which looks like a composable.`,
        code: `// stores/counter.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounterStore = defineStore('counter', () => {
  const count = ref(0)

  const doubleCount = computed(() => count.value * 2)

  function increment() {
    count.value++
  }

  return { count, doubleCount, increment }
})`,
        language: 'javascript',
      },
      {
        heading: 'Using a Store in a Component',
        body: `Import the store composable and call it inside script setup. The returned store is reactive.`,
        code: `<script setup>
import { useCounterStore } from '@/stores/counter'

const counter = useCounterStore()
</script>

<template>
  <p>Count: {{ counter.count }}</p>
  <p>Double: {{ counter.doubleCount }}</p>
  <button @click="counter.increment()">+1</button>
</template>`,
        language: 'html',
      },
      {
        heading: 'Persisting State',
        body: `You can manually persist Pinia state to localStorage to survive page refreshes.`,
        code: `export const usePreferencesStore = defineStore('preferences', () => {
  const theme = ref(localStorage.getItem('theme') || 'light')

  function setTheme(newTheme) {
    theme.value = newTheme
    localStorage.setItem('theme', newTheme)
  }

  return { theme, setTheme }
})`,
        language: 'javascript',
      },
    ],
    quiz: [
      {
        question: 'Pinia is the official replacement for which library?',
        options: ['Redux', 'MobX', 'Vuex', 'Zustand'],
        answer: 2,
      },
      {
        question: 'In a Pinia setup store, getters are created using:',
        options: ['ref()', 'reactive()', 'computed()', 'watch()'],
        answer: 2,
      },
    ],
  },
}
