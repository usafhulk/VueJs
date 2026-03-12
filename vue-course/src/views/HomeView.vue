<template>
  <div class="home">
    <!-- Hero -->
    <section class="hero">
      <div class="hero-inner">
        <div class="vue-logo" aria-hidden="true">
          <svg viewBox="0 0 261.76 226.69" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M161.096.001l-30.225 52.351L100.647.001H0l130.871 226.69L261.742.001z"
              fill="#41b883"
            />
            <path
              d="M161.096.001l-30.225 52.351L100.647.001H52.346l78.525 136.01L209.4.001z"
              fill="#34495e"
            />
          </svg>
        </div>
        <h1>Vue.js Course</h1>
        <p class="hero-subtitle">
          Master modern Vue 3 — from template syntax and reactivity to routing
          and state management.
        </p>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-value">{{ lessons.length }}</span>
            <span class="stat-label">Lessons</span>
          </div>
          <div class="stat">
            <span class="stat-value">~3h</span>
            <span class="stat-label">Total time</span>
          </div>
          <div class="stat">
            <span class="stat-value">Free</span>
            <span class="stat-label">Cost</span>
          </div>
        </div>
        <!-- Progress bar -->
        <div v-if="courseStore.completedLessons.length > 0" class="progress-block">
          <div class="progress-header">
            <span>Your progress</span>
            <span>{{ courseStore.completedLessons.length }} / {{ lessons.length }} lessons</span>
          </div>
          <div class="progress-bar" role="progressbar" :aria-valuenow="courseStore.progress">
            <div class="progress-fill" :style="{ width: courseStore.progress + '%' }"></div>
          </div>
        </div>
        <RouterLink v-if="courseStore.completedLessons.length === 0" :to="{ name: 'lesson', params: { slug: lessons[0].slug } }" class="btn btn-primary">
          Start Learning →
        </RouterLink>
        <RouterLink v-else :to="{ name: 'lesson', params: { slug: nextLesson.slug } }" class="btn btn-primary">
          Continue: {{ nextLesson.title }} →
        </RouterLink>
      </div>
    </section>

    <!-- Lessons grid -->
    <section class="lessons-section">
      <h2>Course Curriculum</h2>
      <div class="lessons-grid">
        <RouterLink
          v-for="lesson in lessons"
          :key="lesson.id"
          :to="{ name: 'lesson', params: { slug: lesson.slug } }"
          class="lesson-card"
          :class="{ completed: courseStore.isCompleted(lesson.slug) }"
        >
          <div class="lesson-number">{{ lesson.id }}</div>
          <div class="lesson-info">
            <h3>{{ lesson.title }}</h3>
          </div>
          <div class="lesson-status">
            <span v-if="courseStore.isCompleted(lesson.slug)" class="badge badge-done">✓ Done</span>
            <span v-else class="badge badge-todo">→</span>
          </div>
        </RouterLink>
      </div>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { lessons } from '../router/index.js'
import { useCourseStore } from '../stores/course.js'

const courseStore = useCourseStore()

const nextLesson = computed(() => {
  const incomplete = lessons.find((l) => !courseStore.isCompleted(l.slug))
  return incomplete || lessons[0]
})
</script>

<style scoped>
.home {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 1rem 4rem;
}

/* Hero */
.hero {
  text-align: center;
  padding: 4rem 1rem 3rem;
}
.hero-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.vue-logo svg {
  width: 72px;
  height: 72px;
}
.hero h1 {
  font-size: 2.8rem;
  font-weight: 800;
  color: var(--color-heading);
  margin: 0;
}
.hero-subtitle {
  font-size: 1.1rem;
  color: var(--color-text-light);
  max-width: 520px;
  line-height: 1.6;
}
.hero-stats {
  display: flex;
  gap: 2.5rem;
  margin: 0.5rem 0;
}
.stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.stat-value {
  font-size: 1.6rem;
  font-weight: 700;
  color: var(--color-primary);
}
.stat-label {
  font-size: 0.8rem;
  color: var(--color-text-light);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

/* Progress */
.progress-block {
  width: 100%;
  max-width: 480px;
}
.progress-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  color: var(--color-text-light);
  margin-bottom: 0.4rem;
}
.progress-bar {
  height: 8px;
  background: var(--color-border);
  border-radius: 4px;
  overflow: hidden;
}
.progress-fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 4px;
  transition: width 0.4s ease;
}

/* Buttons */
.btn {
  display: inline-block;
  padding: 0.75rem 1.75rem;
  border-radius: 8px;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: opacity 0.2s;
}
.btn-primary {
  background: var(--color-primary);
  color: #fff;
}
.btn-primary:hover { opacity: 0.88; }

/* Lessons grid */
.lessons-section h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--color-heading);
  margin-bottom: 1.25rem;
}
.lessons-grid {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
.lesson-card {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.25rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 10px;
  text-decoration: none;
  transition: border-color 0.2s, box-shadow 0.2s;
}
.lesson-card:hover {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(66, 185, 131, 0.15);
}
.lesson-card.completed {
  border-color: var(--color-primary);
  background: var(--color-surface-alt);
}
.lesson-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-primary-light);
  color: var(--color-primary);
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.lesson-card.completed .lesson-number {
  background: var(--color-primary);
  color: #fff;
}
.lesson-info {
  flex: 1;
}
.lesson-info h3 {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-heading);
}
.lesson-status {
  flex-shrink: 0;
}
.badge {
  padding: 0.25rem 0.65rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 600;
}
.badge-done {
  background: var(--color-primary-light);
  color: var(--color-primary);
}
.badge-todo {
  background: var(--color-border);
  color: var(--color-text-light);
}
</style>
