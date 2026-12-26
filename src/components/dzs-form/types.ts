import type { FormInstance, FormItemRule, FormRules } from 'element-plus'
import type { Ref } from 'vue'

export type DzsFormData = Record<string, unknown>
export type DzsFormStatus = 'add' | 'edit' | 'details' | 'normal'
export type DzsFormControlType = 'input' | 'textarea' | 'number' | 'select' | 'date' | 'time' | 'timeSelect' | 'switch' | 'checkbox' | 'radio' | 'color' | 'uploadImg' | 'uploadFile' | 'editor' | 'markdown' | 'divider'
export interface FormOption {
  label: string | number
  value: unknown
  disabled?: boolean
  props?: Record<string, unknown>
}
export interface FormItemConfig {
  label?: string
  /** 普通字段或 user.profile.name、contacts.0.phone 等路径。分隔项可省略。 */
  key?: string
  type?: DzsFormControlType
  props?: Record<string, unknown> & { tips?: string; isSlot?: boolean }
  rules?: FormItemRule | FormItemRule[]
  children?: FormOption[]
  defaultValue?: unknown
  span?: number
  colProps?: Record<string, unknown>
  formItemProps?: Record<string, unknown>
  isHidden?: boolean | ((model: DzsFormData) => boolean)
  isShow?: boolean
  /** 整项插槽，不创建 el-form-item；props.isSlot 则保留 label。 */
  isSlot?: boolean
  /** 仍参与编辑，但提交和复制时排除此字段。 */
  isNull?: boolean
  slots?: { name: string; text?: string | number }
  formatter?: (value: unknown, model: DzsFormData, item: FormItemConfig) => string
}
export interface DzsFormOptions {
  formProps?: Record<string, unknown> & {
    labelWidth?: string | number
    labelPosition?: 'left' | 'right' | 'top'
    'label-width'?: string | number
    'label-position'?: 'left' | 'right' | 'top'
    rules?: FormRules
  }
  formItem?: FormItemConfig[]
}
export interface DzsFormButtonText {
  submitText?: string
  cancelText?: string
  resetText?: string
  searchText?: string
  closeText?: string
}
export interface DzsFormLoading {
  loading?: boolean
  loadingText?: string
  text?: string
  spinner?: string
  background?: string
}
export interface DzsFormProps {
  options?: DzsFormOptions
  modelValue?: DzsFormData
  value?: DzsFormData
  /** 保留原组件的拼写。 */
  bottonText?: DzsFormButtonText
  buttonText?: DzsFormButtonText
  showButton?: boolean
  showFooter?: boolean
  antiShakeTime?: number
  loadingOption?: DzsFormLoading
  gutter?: number
  isScroll?: boolean
  height?: string | number
  buttonFlex?: 'left' | 'center' | 'right'
  inline?: boolean
  status?: DzsFormStatus
  disabled?: boolean
  copyAndPaste?: boolean
}
export interface DzsFormChange { key: string; value: unknown }
export type DzsFormSubmitEvent = 'onSubmit' | 'onSearch' | 'submit' | 'search'
export interface DzsFormFailure extends Error { code: number; msg: string; fields?: unknown }
export type DzsFormNative = FormInstance & { readonly value: FormInstance | undefined }
export interface DzsFormExpose {
  formRef: Ref<FormInstance | undefined>
  getFormMethod(): DzsFormNative
  getFormData<T extends DzsFormData = DzsFormData>(): T
  getSubmitData<T extends DzsFormData = DzsFormData>(): T
  getFieldValue(path: string): unknown
  setFieldValue(path: string, value: unknown): void
  setFormData(data: DzsFormData, options?: { merge?: boolean; resetBaseline?: boolean }): void
  onSubmit<T extends DzsFormData = DzsFormData>(event?: DzsFormSubmitEvent): Promise<T>
  onCancel<T extends DzsFormData = DzsFormData>(sendEvent?: boolean, options?: { success?: (data: T) => void }): Promise<T>
  onReset(): Promise<DzsFormData>
  clearForm(callback?: () => void): Promise<boolean>
  openItem(): void
  retractItem(): void
  copyData(): Promise<boolean>
  pasteData(): Promise<boolean>
}
// 旧项目的类型名称仍可按需导入。
export type formItemInstance = FormItemConfig
export type formInstance = DzsFormOptions
export type formProps = NonNullable<DzsFormOptions['formProps']>
export type statusInstance = DzsFormStatus
export type children = FormOption
export type dzsFormInstance = DzsFormExpose
