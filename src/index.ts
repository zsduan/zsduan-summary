import './types/global'
import type { App, Plugin } from 'vue'
import { installComponents } from './install-components'
import { DzsDirectives } from './directives'

export * from './components'
export * from './tools'
export * from './directives'

const DzsUI: Plugin = {
  install(app: App) {
    installComponents(app)
    app.use(DzsDirectives)
  },
}

export default DzsUI
