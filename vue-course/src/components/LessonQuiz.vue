<template>
  <div class="quiz">
    <h2 class="quiz-title">🎯 Quick Quiz</h2>

    <div
      v-for="(q, qi) in questions"
      :key="qi"
      class="question"
      :class="{ answered: answers[qi] !== undefined }"
    >
      <p class="q-text">{{ qi + 1 }}. {{ q.question }}</p>
      <div class="options">
        <button
          v-for="(opt, oi) in q.options"
          :key="oi"
          class="option-btn"
          :class="optionClass(qi, oi)"
          :disabled="answers[qi] !== undefined"
          @click="answer(qi, oi)"
        >
          <span class="opt-letter">{{ letters[oi] }}</span>
          {{ opt }}
        </button>
      </div>
      <p v-if="answers[qi] !== undefined" class="feedback" :class="{ correct: answers[qi] === q.answer }">
        {{ answers[qi] === q.answer ? '✓ Correct!' : '✗ Not quite — the answer is: ' + q.options[q.answer] }}
      </p>
    </div>

    <div v-if="allAnswered" class="quiz-result">
      <p class="score">
        Score: {{ correctCount }} / {{ questions.length }}
        <span v-if="correctCount === questions.length"> 🎉 Perfect!</span>
      </p>
      <button class="btn btn-outline" @click="reset">Try again</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  questions: { type: Array, required: true },
})

const letters = ['A', 'B', 'C', 'D']
const answers = ref({})

function answer(qi, oi) {
  answers.value[qi] = oi
}

function optionClass(qi, oi) {
  const given = answers.value[qi]
  if (given === undefined) return ''
  if (oi === props.questions[qi].answer) return 'correct'
  if (oi === given) return 'wrong'
  return 'dim'
}

const allAnswered = computed(() =>
  Object.keys(answers.value).length === props.questions.length
)

const correctCount = computed(() =>
  props.questions.filter((q, i) => answers.value[i] === q.answer).length
)

function reset() {
  answers.value = {}
}
</script>

<style scoped>
.quiz {
  margin-top: 3rem;
  padding: 2rem;
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
}
.quiz-title {
  font-size: 1.2rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0 0 1.5rem;
}
.question {
  margin-bottom: 1.75rem;
}
.q-text {
  font-weight: 600;
  color: var(--color-heading);
  margin: 0 0 0.75rem;
  line-height: 1.5;
}
.options {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.option-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.65rem 1rem;
  border: 1.5px solid var(--color-border);
  border-radius: 8px;
  background: transparent;
  color: var(--color-text);
  text-align: left;
  cursor: pointer;
  font-size: 0.9rem;
  transition: border-color 0.15s, background 0.15s;
}
.option-btn:not(:disabled):hover {
  border-color: var(--color-primary);
  background: var(--color-primary-light);
}
.option-btn.correct {
  border-color: #22c55e;
  background: rgba(34,197,94,0.1);
  color: #16a34a;
}
.option-btn.wrong {
  border-color: #ef4444;
  background: rgba(239,68,68,0.1);
  color: #dc2626;
}
.option-btn.dim { opacity: 0.45; }
.opt-letter {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: var(--color-border);
  font-size: 0.75rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.option-btn.correct .opt-letter { background: #22c55e; color: #fff; }
.option-btn.wrong   .opt-letter { background: #ef4444; color: #fff; }

.feedback {
  margin: 0.5rem 0 0;
  font-size: 0.875rem;
  color: #dc2626;
  font-weight: 500;
}
.feedback.correct { color: #16a34a; }

.quiz-result {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--color-border);
}
.score {
  font-size: 1rem;
  font-weight: 700;
  color: var(--color-heading);
  margin: 0;
}
.btn {
  padding: 0.5rem 1rem;
  border-radius: 8px;
  font-size: 0.875rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: opacity 0.2s;
}
.btn-outline {
  background: transparent;
  color: var(--color-primary);
  border: 1.5px solid var(--color-primary);
}
.btn:hover { opacity: 0.8; }
</style>
