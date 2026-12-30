import type { App, Plugin } from 'vue'
import { autoExpandDirective } from './auto-expand'
import { debounceDirective } from './debounce'
import { throttleDirective } from './throttle'
import { createVersionDirective } from './version'
import { longpressDirective } from './longpress'
import { focusDirective } from './focus'
import { draggableDirective } from './draggable'
import { watermarkDirective } from './watermark'
import { resizeDirective } from './resize'
import { phoneFormatDirective } from './phone-format'
import { preventReClickDirective } from './prevent-re-click'
import { highlightDirective } from './highlight'

export {
  autoExpandDirective,
  debounceDirective,
  throttleDirective,
  longpressDirective,
  focusDirective,
  draggableDirective,
  watermarkDirective,
  resizeDirective,
  phoneFormatDirective,
  preventReClickDirective,
  highlightDirective,
}
export {
  createVersionDirective,
  createVersionControlPlugin,
  initNativeVersionControl,
  versionDirective,
  DEFAULT_SUFFIX_RULES,
} from './version'
export type {
  DzsDebounceBinding,
  DzsDirectiveCallback,
  DzsThrottleBinding,
  DzsLongpressHandler,
  DzsVersionControlOptions,
  DzsVersionSuffixRule,
  DzsResizeInfo,
  DzsResizeHandler,
  DzsPhoneFormatOptions,
  DzsHighlightOptions,
  DzsHighlightBinding,
} from './types'

export const DzsDirectives: Plugin = {
  install(app: App) {
    app.directive('dzs-debounce', debounceDirective)
    app.directive('dzs-throttle', throttleDirective)
    app.directive('dzs-auto-expand', autoExpandDirective)
    app.directive('longpress', longpressDirective)
    app.directive('version', createVersionDirective())
    app.directive('dzs-focus', focusDirective)
    app.directive('dzs-draggable', draggableDirective)
    app.directive('dzs-watermark', watermarkDirective)
    app.directive('dzs-resize', resizeDirective)
    app.directive('phone-format', phoneFormatDirective)
    app.directive('prevent-re-click', preventReClickDirective)
    app.directive('highlight', highlightDirective)
  },
}

export default DzsDirectives
