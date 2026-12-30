import Component from './dzs-verification-code-input.vue'
import { withInstall } from '../../install'

export const DzsVerificationCodeInput = withInstall(Component, 'DzsVerificationCodeInput')
export default DzsVerificationCodeInput
export type {
  DzsVerificationCodeInputProps,
  DzsVerificationCodeInputExpose,
  DzsVerificationCodeType,
} from './types'
