import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { lessons } from '../router/index.js'

export const useCourseStore = defineStore('course', () => {
  const completedLessons = ref(
    JSON.parse(localStorage.getItem('completedLessons') || '[]')
  )

  function markComplete(slug) {
    if (!completedLessons.value.includes(slug)) {
      completedLessons.value.push(slug)
      localStorage.setItem('completedLessons', JSON.stringify(completedLessons.value))
    }
  }

  function markIncomplete(slug) {
    completedLessons.value = completedLessons.value.filter((s) => s !== slug)
    localStorage.setItem('completedLessons', JSON.stringify(completedLessons.value))
  }

  function isCompleted(slug) {
    return completedLessons.value.includes(slug)
  }

  const progress = computed(() =>
    Math.round((completedLessons.value.length / lessons.length) * 100)
  )

  return { completedLessons, markComplete, markIncomplete, isCompleted, progress }
})
