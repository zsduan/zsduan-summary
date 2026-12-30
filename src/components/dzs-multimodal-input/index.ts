import Component from './dzs-multimodal-input.vue'
import { withInstall } from '../../install'

export const DzsMultimodalInput = withInstall(Component, 'DzsMultimodalInput')
export default DzsMultimodalInput
export type {
  DzsMultimodalInputProps,
  DzsMultimodalInputExpose,
  DzsMultimodalMessage,
  DzsMultimodalSendScope,
  DzsMultimodalShortcut,
  DzsMultimodalModel,
  DzsMultimodalQuality,
  DzsMentionOption,
  DzsMentionContext,
} from './types'
