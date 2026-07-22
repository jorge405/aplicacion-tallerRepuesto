import { createRouter, createWebHistory } from 'vue-router'
import login from '@/views/login.vue'
import repuestos from '../views/Repuestos.vue';
import servicios from '../views/servicios.vue';
import cajas from '../views/cajas.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: login,
    },
    {
      path:'/repuestos',
      name:'repuestos',
      component:repuestos
    },
    {
      path:'/servicios',
      name:'servicios',
      component:servicios
    },
    {
      path:'/cajas',
      name:'cajas',
      component:cajas
    }
    
  ],
})

export default router
