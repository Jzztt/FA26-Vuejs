import Bookdetail from '@/components/Bookdetail.vue'
import BookUpdate from '@/components/BookUpdate.vue'
import ConditionalRendering from '@/components/ConditionalRendering.vue'
import DataBinding from '@/components/DataBinding.vue'
import EventHandling from '@/components/EventHandling.vue'
import FormBinding from '@/components/FormBinding.vue'
import ListRendering from '@/components/ListRendering.vue'
import ReactiveView from '@/components/ReactiveView.vue'
import HomeView from '@/views/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: HomeView },
  { path: '/reactive', component: ReactiveView },
  { path: '/data-binding', component: DataBinding },
  { path: '/conditional-render', component: ConditionalRendering },
  { path: '/list-render', component: ListRendering },
  { path: '/event-handling', component: EventHandling },
  { path: '/form-binding', component: FormBinding },
  { path: '/book-detail/:id', component: Bookdetail },
  { path: '/book-update/:id', component: BookUpdate }

]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})