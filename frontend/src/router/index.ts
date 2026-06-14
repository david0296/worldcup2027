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
    {
      path: '/playground',
      name: 'Playground',
      component: () => import('../views/Playground.vue'),
    },
    {
      path: '/teams/:id',
      name: 'TeamsDetail',
      component: () => import('../views/TeamsDetail.vue'),
      props: true,
    },
    {
      path: '/groups/:id',
      name: 'GroupDetail',
      component: () => import('../views/GroupDetail.vue'),
      props: true,
    },
  ],
})

export default router
