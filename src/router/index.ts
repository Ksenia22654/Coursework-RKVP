import { createRouter, createWebHistory } from 'vue-router'

import HomePage from '@/pages/HomePage.vue'
import ProductsPage from '@/pages/ProductsPage.vue'
import SuppliersPage from '@/pages/SuppliersPage.vue'
import DeliveriesPage from '@/pages/DeliveriesPage.vue'
import ReportsPage from '@/pages/ReportsPage.vue'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'home', component: HomePage },
    { path: '/products', name: 'products', component: ProductsPage },
    { path: '/suppliers', name: 'suppliers', component: SuppliersPage },
    { path: '/deliveries', name: 'deliveries', component: DeliveriesPage },
    { path: '/reports', name: 'reports', component: ReportsPage },
  ],
})
