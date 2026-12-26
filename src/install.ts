import type { App, Component, Plugin } from 'vue'

/** 为组件保留原始类型并添加独立安装能力。 */
export function withInstall<T extends Component>(component: T, name: string): T & Plugin {
  return Object.assign(component, {
    install(app: App) { app.component(name, component) },
  })
}
