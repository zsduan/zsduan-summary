import {
  ElInput,
  ElInputNumber,
  ElSelect,
  ElOption,
  ElDatePicker,
  ElTimePicker,
  ElTimeSelect,
  ElColorPicker,
  ElSwitch,
  ElCheckboxGroup,
  ElCheckbox,
  ElRadioGroup,
  ElRadio,
} from 'element-plus'
import { defineAsyncComponent, type Component } from 'vue'
import type { DzsFormControlType } from './types'

// 从包根导入，保留 ESM/CJS 的选择；样式由独立 SCSS 入口提供。
export const controls: Record<Exclude<DzsFormControlType, 'divider'>, Component> = {
  input: ElInput,
  password: ElInput,
  textarea: ElInput,
  number: ElInputNumber,
  select: ElSelect,
  date: ElDatePicker,
  time: ElTimePicker,
  timeSelect: ElTimeSelect,
  color: ElColorPicker,
  switch: ElSwitch,
  checkbox: ElCheckboxGroup,
  radio: ElRadioGroup,
  uploadImg: defineAsyncComponent(() => import('../dzs-upload-img')),
  uploadFile: defineAsyncComponent(() => import('../dzs-upload-file')),
  editor: defineAsyncComponent(() => import('../dzs-editor')),
  markdown: defineAsyncComponent(() => import('../dzs-markdown')),
}
export const optionControls: Record<'select' | 'checkbox' | 'radio', Component> = {
  select: ElOption,
  checkbox: ElCheckbox,
  radio: ElRadio,
}
