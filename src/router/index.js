import { createRouter, createWebHistory } from 'vue-router'
import AboutMe from '@/views/AboutMe.vue'
import ContactMe from '../views/ContactMe.vue'
import MyCV from '@/views/MyCV.vue'
import MyHobbies from '@/views/MyHobbies.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/', name: 'About', component: AboutMe},
    {
      path: '/contactme',
      name: 'contactme',
      component: ContactMe,
    },
    {
      path: '/mycv',
      name: 'contactme',
      component: MyCV,
    },
    {
      path: '/hobbies',
      name: 'hobbies',
      component: MyHobbies,
    }
  ],
})

export default router
