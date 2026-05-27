import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/overview',
      name: 'Overview',
      component: () => import('../views/Overview.vue'),
    },
  ],
})

export default router
