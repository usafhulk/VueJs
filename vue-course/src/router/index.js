import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import LessonView from '../views/LessonView.vue'

const lessons = [
  { id: 1, slug: 'introduction',  title: 'Introduction & Template Syntax',  demo: { type: 'template-syntax' } },
  { id: 2, slug: 'data-binding',  title: 'Data Binding & Reactivity',        demo: { type: 'data-binding' } },
  { id: 3, slug: 'directives',    title: 'Directives',                        demo: { type: 'directives' } },
  { id: 4, slug: 'events',        title: 'Event Handling & Methods',          demo: { type: 'events' } },
  { id: 5, slug: 'computed',      title: 'Computed Properties & Watchers',    demo: { type: 'computed' } },
  { id: 6, slug: 'components',    title: 'Components & Props',                demo: { type: 'components' } },
  { id: 7, slug: 'lifecycle',     title: 'Lifecycle Hooks',                   demo: { type: 'lifecycle' } },
  { id: 8, slug: 'router',        title: 'Vue Router',                        demo: { type: 'router' } },
  { id: 9, slug: 'pinia',         title: 'State Management with Pinia',       demo: { type: 'pinia' } },
]

const routes = [
  { path: '/', name: 'home', component: HomeView },
  {
    path: '/lesson/:slug',
    name: 'lesson',
    component: LessonView,
    props: true,
  },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})

export { lessons }
export default router
