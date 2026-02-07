import { createRouter, createWebHistory } from 'vue-router'
import UsuarioLista from '@/components/UsuarioLista.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: UsuarioLista,
    },
  ],
})

export default router
