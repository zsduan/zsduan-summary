import { ElInput, ElInputNumber, ElSelect, ElOption, ElDatePicker, ElTimePicker, ElTimeSelect, ElColorPicker, ElSwitch, ElCheckboxGroup, ElCheckbox, ElRadioGroup, ElRadio } from 'element-plus'
import type { Component } from 'vue'
import { DzsUploadImg } from '../dzs-upload-img'
import { DzsUploadFile } from '../dzs-upload-file'
import { DzsEditor } from '../dzs-editor'
import { DzsMarkdown } from '../dzs-markdown'
import type { DzsFormControlType } from './types'

// 从包根导入，保留 ESM/CJS 的选择；样式由独立 SCSS 入口提供。
export const controls: Record<Exclude<DzsFormControlType, 'divider'>, Component> = {
  input: ElInput, textarea: ElInput, number: ElInputNumber, select: ElSelect, date: ElDatePicker,
  time: ElTimePicker, timeSelect: ElTimeSelect, color: ElColorPicker, switch: ElSwitch,
  checkbox: ElCheckboxGroup, radio: ElRadioGroup, uploadImg: DzsUploadImg, uploadFile: DzsUploadFile,
  editor: DzsEditor, markdown: DzsMarkdown,
}
export const optionControls: Record<'select' | 'checkbox' | 'radio', Component> = { select: ElOption, checkbox: ElCheckbox, radio: ElRadio }
