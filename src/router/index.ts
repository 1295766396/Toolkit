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
        path: 'CheckBox',
        name: 'CheckBox',
        component: () => import('../views/checkBox.vue')
      },
      {
        path: 'fontStyle',
        name: 'fontStyle',
        component: () => import('../views/fontStyle.vue')
      },
      {
        path: 'loading',
        name: 'loading',
        component: () => import('../views/loading.vue')
      },
      {
        path: '',
        redirect: '/home/fontBox' // home默认显示fontBox页面
      }
    ]
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes
});

export default router;