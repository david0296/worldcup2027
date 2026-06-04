import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/overview',
      name: 'Overview',
      component: () => import('../views/Overview.vue'),
    },
    {
      path: '/matches',
      name: 'Matches',
      component: () => import('../views/Matches.vue'),
    },
  ],
})

export default router
