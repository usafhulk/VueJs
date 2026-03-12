<template>
  <div v-if="lesson" class="lesson-view">
    <!-- Sidebar nav -->
    <aside class="sidebar">
      <RouterLink to="/" class="back-link">← Course Home</RouterLink>
      <nav class="lesson-nav">
        <RouterLink
          v-for="l in lessons"
          :key="l.id"
          :to="{ name: 'lesson', params: { slug: l.slug } }"
          class="nav-item"
          :class="{ active: l.slug === slug, done: courseStore.isCompleted(l.slug) }"
        >
          <span class="nav-num">{{ l.id }}</span>
          <span class="nav-title">{{ l.title }}</span>
          <span v-if="courseStore.isCompleted(l.slug)" class="nav-check">✓</span>
        </RouterLink>
      </nav>
    </aside>

    <!-- Main content -->
    <main class="lesson-main">
      <!-- Header -->
      <header class="lesson-header">
        <div class="lesson-meta">
          <span class="lesson-num">Lesson {{ currentIndex + 1 }} of {{ lessons.length }}</span>
          <span class="lesson-duration">⏱ {{ lesson.duration }}</span>
        </div>
        <h1>{{ lesson.title }}</h1>
        <p class="lesson-desc">{{ lesson.description }}</p>
      </header>

      <!-- Sections -->
      <div class="sections">
        <section
          v-for="(section, i) in lesson.sections"
          :key="i"
          class="content-section"
        >
          <h2>{{ section.heading }}</h2>
          <p class="section-body" v-html="formatBody(section.body)"></p>
          <CodeBlock v-if="section.code" :code="section.code" :language="section.language" />
        </section>
      </div>

      <!-- Interactive demo -->
      <LessonDemo :type="lessonMeta.demo?.type" />

      <!-- Quiz -->
      <LessonQuiz v-if="lesson.quiz" :questions="lesson.quiz" :key="slug" />

      <!-- Footer nav -->
      <footer class="lesson-footer">
        <button
          class="btn"
          :class="courseStore.isCompleted(slug) ? 'btn-outline' : 'btn-primary'"
          @click="toggleComplete"
        >
          {{ courseStore.isCompleted(slug) ? '↩ Mark Incomplete' : '✓ Mark as Complete' }}
        </button>
        <div class="nav-arrows">
          <RouterLink
            v-if="prevLesson"
            :to="{ name: 'lesson', params: { slug: prevLesson.slug } }"
            class="btn btn-outline"
          >← {{ prevLesson.title }}</RouterLink>
          <RouterLink
            v-if="nextLesson"
            :to="{ name: 'lesson', params: { slug: nextLesson.slug } }"
            class="btn btn-primary"
          >{{ nextLesson.title }} →</RouterLink>
          <RouterLink v-else to="/" class="btn btn-primary">🎉 Back to Home</RouterLink>
        </div>
      </footer>
    </main>
  </div>
  <div v-else class="not-found">
    <h2>Lesson not found</h2>
    <RouterLink to="/">← Back to course</RouterLink>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { lessons } from '../router/index.js'
import { lessonContent } from '../data/lessons.js'
import { useCourseStore } from '../stores/course.js'
import CodeBlock from '../components/CodeBlock.vue'
import LessonQuiz from '../components/LessonQuiz.vue'
import LessonDemo from '../components/LessonDemo.vue'

const props = defineProps({ slug: { type: String, required: true } })

const courseStore = useCourseStore()

const lesson = computed(() => lessonContent[props.slug] || null)
const lessonMeta = computed(() => lessons.find((l) => l.slug === props.slug) || {})
const currentIndex = computed(() => lessons.findIndex((l) => l.slug === props.slug))
const prevLesson = computed(() =>
  currentIndex.value > 0 ? lessons[currentIndex.value - 1] : null
)
const nextLesson = computed(() =>
  currentIndex.value < lessons.length - 1 ? lessons[currentIndex.value + 1] : null
)

function toggleComplete() {
  if (courseStore.isCompleted(props.slug)) {
    courseStore.markIncomplete(props.slug)
  } else {
    courseStore.markComplete(props.slug)
  }
}

function formatBody(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\n- /g, '\n• ')
    .replace(/\n/g, '<br>')
}
</script>

<style scoped>
.lesson-view {
  display: flex;
  min-height: 100vh;
  gap: 0;
}

/* Sidebar */
.sidebar {
  width: 280px;
  flex-shrink: 0;
  background: var(--color-surface);
  border-right: 1px solid var(--color-border);
  padding: 1.5rem 0;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
}
.back-link {
  display: block;
  padding: 0 1.25rem 1rem;
  color: var(--color-text-light);
  text-decoration: none;
  font-size: 0.875rem;
  border-bottom: 1px solid var(--color-border);
  margin-bottom: 0.75rem;
}
.back-link:hover { color: var(--color-primary); }

.lesson-nav {
  display: flex;
  flex-direction: column;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 1.25rem;
  text-decoration: none;
  color: var(--color-text);
  font-size: 0.875rem;
  transition: background 0.15s;
  border-left: 3px solid transparent;
}
.nav-item:hover { background: var(--color-surface-alt); }
.nav-item.active {
  border-left-color: var(--color-primary);
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 600;
}
.nav-item.done { color: var(--color-primary); }
.nav-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--color-border);
  color: var(--color-text-light);
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.nav-item.active .nav-num,
.nav-item.done  .nav-num {
  background: var(--color-primary);
  color: #fff;
}
.nav-title { flex: 1; line-height: 1.3; }
.nav-check { color: var(--color-primary); font-size: 0.8rem; }

/* Main */
.lesson-main {
  flex: 1;
  max-width: 760px;
  padding: 2.5rem 2rem 4rem;
  overflow-y: auto;
}

.lesson-header {
  margin-bottom: 2.5rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid var(--color-border);
}
.lesson-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.8rem;
  color: var(--color-text-light);
  margin-bottom: 0.6rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}
.lesson-header h1 {
  font-size: 2rem;
  font-weight: 800;
  color: var(--color-heading);
  margin: 0 0 0.5rem;
}
.lesson-desc {
  color: var(--color-text-light);
  font-size: 1rem;
  line-height: 1.6;
  margin: 0;
}

/* Sections */
.sections { display: flex; flex-direction: column; gap: 2.5rem; }
.content-section h2 {
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0 0 0.75rem;
}
.section-body {
  color: var(--color-text);
  line-height: 1.75;
  margin: 0 0 1rem;
}

/* Footer */
.lesson-footer {
  margin-top: 3rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--color-border);
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.nav-arrows {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}
.btn {
  padding: 0.65rem 1.25rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  border: none;
  transition: opacity 0.2s;
  display: inline-flex;
  align-items: center;
}
.btn-primary {
  background: var(--color-primary);
  color: #fff;
}
.btn-outline {
  background: transparent;
  color: var(--color-primary);
  border: 1.5px solid var(--color-primary);
}
.btn:hover { opacity: 0.85; }

.not-found {
  padding: 4rem;
  text-align: center;
}

/* Responsive */
@media (max-width: 700px) {
  .lesson-view { flex-direction: column; }
  .sidebar {
    width: 100%;
    height: auto;
    position: static;
    border-right: none;
    border-bottom: 1px solid var(--color-border);
  }
  .lesson-main { padding: 1.5rem 1rem 3rem; }
}
</style>
