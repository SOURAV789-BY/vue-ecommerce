import { createRouter, createWebHistory } from 'vue-router'

import ProductsGrid from '../components/ProductsGrid.vue'
import Cart from '../components/Cart.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: ProductsGrid
  },
  
  {
    path: '/cart',
    name: 'Cart',
    component: Cart
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router

