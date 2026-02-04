import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Login from '../pages/Login.vue'
import AddJob from '../pages/AddJob.vue'
import EditJob from '../pages/EditJob.vue'


const routes = [
  { path: '/', name: 'Home', component: Home, meta: { requiresAuth: true } },
  { path: '/addJob', name: 'AddJob', component: AddJob, meta: { requiresAuth: true } },
  { path: '/editJob/:id', name: 'EditJob', component: EditJob, meta: { requiresAuth: true } },
  { path: '/login', name: 'Login', component: Login }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})


export default router
