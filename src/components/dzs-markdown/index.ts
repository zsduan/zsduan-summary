import Markdown from './dzs-markdown.vue'
import { withInstall } from '../../install'
export const DzsMarkdown = withInstall(Markdown, 'DzsMarkdown')
export default DzsMarkdown
export type { DzsMarkdownProps, DzsMarkdownExpose, MarkdownStreamChunk } from './types'
