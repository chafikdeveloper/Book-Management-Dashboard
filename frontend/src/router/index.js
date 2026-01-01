import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import BookView from '../views/BookView.vue'
import CreateCategory from '../views/CreateCategory.vue'
import CreateBook from '../views/CreateBook.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/books/:id',
    name: 'Book Details',
    component: BookView,
    props: true
  },
  {
    path: '/categories/create',
    name: 'Create Categroy',
    component: CreateCategory,
  },
  {
    path: '/books/create',
    name: 'Create Book',
    component: CreateBook
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router