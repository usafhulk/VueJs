# Vue.js Course

An interactive, self-contained Vue.js 3 course application built with **Vite**, **Vue Router 4**, and **Pinia**.

## 📚 Course Curriculum

| # | Lesson | Duration |
|---|--------|----------|
| 1 | Introduction & Template Syntax | 15 min |
| 2 | Data Binding & Reactivity | 20 min |
| 3 | Directives (v-if, v-for, v-show, v-model) | 20 min |
| 4 | Event Handling & Methods | 15 min |
| 5 | Computed Properties & Watchers | 20 min |
| 6 | Components & Props | 25 min |
| 7 | Lifecycle Hooks | 15 min |
| 8 | Vue Router | 25 min |
| 9 | State Management with Pinia | 25 min |

Every lesson includes:
- 📖 Detailed explanations with code examples
- 🛠 Interactive live demo
- 🎯 Quiz questions to test your understanding
- ✓ Progress tracking (saved to `localStorage`)

## 🚀 Getting Started

```bash
cd vue-course
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗 Build for Production

```bash
cd vue-course
npm run build
npm run preview
```

## 🛠 Tech Stack

| Tool | Role |
|------|------|
| [Vue 3](https://vuejs.org/) | UI framework (Composition API) |
| [Vite](https://vitejs.dev/) | Build tool & dev server |
| [Vue Router 4](https://router.vuejs.org/) | Client-side routing |
| [Pinia](https://pinia.vuejs.org/) | State management |

## 📁 Project Structure

```
vue-course/
├── src/
│   ├── data/
│   │   └── lessons.js          # All lesson content
│   ├── router/
│   │   └── index.js            # Route definitions
│   ├── stores/
│   │   └── course.js           # Progress tracking (Pinia store)
│   ├── views/
│   │   ├── HomeView.vue        # Course home / lesson list
│   │   └── LessonView.vue      # Individual lesson page
│   ├── components/
│   │   ├── CodeBlock.vue       # Syntax-highlighted code block
│   │   ├── LessonQuiz.vue      # Interactive quiz
│   │   ├── LessonDemo.vue      # Per-lesson interactive demo
│   │   └── demos/
│   │       ├── DemoButton.vue  # Reusable button for components demo
│   │       └── LifecycleChild.vue  # Component for lifecycle demo
│   ├── App.vue
│   ├── main.js
│   └── style.css
└── package.json
```
