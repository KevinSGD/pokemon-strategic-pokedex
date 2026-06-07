import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    redirect: '/pokedex',
  },
  {
    path: '/pokedex',
    name: 'pokedex',
    component: () => import('@/modules/pokedex/views/PokedexView.vue'),
    meta: { title: 'Pokédex' },
  },
  {
    path: '/combat',
    name: 'combat',
    component: () => import('@/modules/combat/views/CombatView.vue'),
    meta: { title: 'Damage Simulator' },
  },
  // Unknown routes fall back to the Pokédex.
  {
    path: '/:pathMatch(.*)*',
    redirect: '/pokedex',
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  // Restore scroll to top on navigation; preserve saved position on back/forward.
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

export default router
