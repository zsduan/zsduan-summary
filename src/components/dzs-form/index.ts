import Form from './dzs-form.vue'
import { withInstall } from '../../install'
export const DzsForm = withInstall(Form, 'DzsForm')
export default DzsForm
export type { DzsFormProps, DzsFormOptions, DzsFormExpose, DzsFormData, DzsFormControlType, DzsFormStatus, DzsFormButtonText, DzsFormLoading, DzsFormChange, DzsFormFailure, DzsFormNative, DzsFormSubmitEvent, FormItemConfig, FormOption, formItemInstance, formInstance, formProps, statusInstance, children, dzsFormInstance } from './types'
