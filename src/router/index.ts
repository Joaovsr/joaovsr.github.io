import { createRouter, createWebHistory, START_LOCATION } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue')
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/'
    }
  ],
  async scrollBehavior(to, from, savedPosition) {
    const target = document.getElementById(to.hash.slice(1))
    if (!target) return savedPosition ?? { top: 0 }

    // Initial webfont layout can move every section above a deep link.
    if (from === START_LOCATION) await document.fonts.ready
    if (router.currentRoute.value.hash !== to.hash) return
    target.focus({ preventScroll: true })
    target.scrollIntoView({ behavior: from === START_LOCATION || savedPosition ? 'instant' : 'auto' })
  }
})

router.beforeEach(to => {
  if (to.hash === '#now') return { path: to.path, query: to.query, hash: '#experience', replace: true }
})

export default router
