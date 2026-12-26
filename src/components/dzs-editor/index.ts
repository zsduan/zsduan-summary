import Editor from './dzs-editor.vue'
import { withInstall } from '../../install'
export const DzsEditor = withInstall(Editor, 'DzsEditor')
export default DzsEditor
export type { DzsEditorProps, DzsEditorExpose } from './types'
