import { createApp } from 'vue'
import 'element-plus/dist/index.css'
import App from './App.vue'
import router from './router'
// 引入全局样式文件
import '@/assets/css/global.css'
const app = createApp(App)
app.use(router)
app.mount('#app')
