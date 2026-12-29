import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { ID_INJECTION_KEY, ZINDEX_INJECTION_KEY } from 'element-plus'
import Layout from './layout.vue'
import DemoBlock from './demo-block.vue'
import { DzsDirectives } from '../../../src/directives'
import '../../../src/style.scss'
import 'element-plus/theme-chalk/dark/css-vars.css'
import './style.scss'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.use(DzsDirectives)
    app.provide(ID_INJECTION_KEY, { prefix: 1024, current: 0 })
    app.provide(ZINDEX_INJECTION_KEY, { current: 0 })
    app.component('DemoBlock', DemoBlock)
  },
} satisfies Theme
