import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './layout.vue'
import DemoBlock from './demo-block.vue'
import '../../../src/style.scss'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './style.scss'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component('DemoBlock', DemoBlock)
  },
} satisfies Theme
