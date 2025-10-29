import { createRouter, createWebHashHistory } from 'vue-router';
import Home from '../views/home.vue';

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'home',
    component: Home,
    children: [
      {
        path: 'fontBox',
        name: 'fontBox',
        component: () => import('../views/fontBox.vue')
      },
      {
        path: 'Button',
        name: 'Button',
        component: () => import('../views/Button.vue')
      },
      {
        path: '',
        redirect: 'fontBox' // 默认显示fontBox页面
      }
    ]
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;