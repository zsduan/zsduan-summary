import type { App, Plugin } from 'vue'
import { autoExpandDirective } from './auto-expand'
import { debounceDirective } from './debounce'
import { throttleDirective } from './throttle'
import { createVersionDirective } from './version'
import { longpressDirective } from './longpress'

export { autoExpandDirective } from './auto-expand'
export { debounceDirective } from './debounce'
export { throttleDirective } from './throttle'
export { longpressDirective } from './longpress'
export { createVersionDirective, createVersionControlPlugin, initNativeVersionControl, versionDirective, DEFAULT_SUFFIX_RULES } from './version'
export type { DzsDebounceBinding, DzsDirectiveCallback, DzsThrottleBinding, DzsLongpressHandler, DzsVersionControlOptions, DzsVersionSuffixRule } from './types'

export const DzsDirectives: Plugin = {
  install(app: App) {
    app.directive('dzs-debounce', debounceDirective)
    app.directive('dzs-throttle', throttleDirective)
    app.directive('dzs-auto-expand', autoExpandDirective)
    app.directive('longpress', longpressDirective)
    app.directive('version', createVersionDirective())
  },
}

export default DzsDirectives
