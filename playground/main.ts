import { createApp } from 'vue'
import DzsUI from '../src'
import '../src/style.scss'
import './style.scss'
import App from './app.vue'

createApp(App).use(DzsUI).mount('#app')
