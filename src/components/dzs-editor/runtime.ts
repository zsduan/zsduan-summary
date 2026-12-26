import type { RawEditorOptions, TinyMCE } from 'tinymce'
import iframeContent from 'tinymce/skins/content/default/content.min.css?raw'
import iframeUi from 'tinymce/skins/ui/oxide/content.min.css?raw'
import uiSkin from 'tinymce/skins/ui/oxide/skin.min.css?raw'
import darkIframeContent from 'tinymce/skins/content/dark/content.min.css?raw'
import darkIframeUi from 'tinymce/skins/ui/oxide-dark/content.min.css?raw'
import darkUiSkin from 'tinymce/skins/ui/oxide-dark/skin.min.css?raw'
import zhCN from './zh-cn'

export const editorContentStyle = `${iframeContent}\n${iframeUi}\nbody{font-family:Arial,'Microsoft YaHei',sans-serif;font-size:14px;padding:12px;}`
// Match the Markdown editor's neutral dark surfaces instead of Oxide's blue grey.
const darkSurfaces: Record<string, string> = {
  '#222f3e': '#1f2329', '#161f29': '#16191e', '#2b3b4e': '#292f39',
  '#2f4055': '#353c48', '#324053': '#353c48', '#3d546f': '#444b57', '#34485f': '#3b4350',
}
function neutralDarkSkin(css: string): string {
  return css.replace(/#[\da-f]{6}\b/gi, color => darkSurfaces[color.toLowerCase()] ?? color)
    .replace(/rgba\(34,\s*47,\s*62,/g, 'rgba(31,35,41,')
}
export const darkEditorContentStyle = `${neutralDarkSkin(darkIframeContent)}\n${neutralDarkSkin(darkIframeUi)}\nbody{color-scheme:dark;color:#dce1e8;font-family:Arial,'Microsoft YaHei',sans-serif;font-size:14px;padding:12px;}`
// Scope the complete local skin to each editor, including menus mounted on body.
const scopedDarkUiSkin = neutralDarkSkin(darkUiSkin)
  .replace(/\.tox\b(?!-)/g, '.tox.dzs-tinymce-dark')
  .replace(/\.tox-tinymce(?![\w-])/g, '.tox-tinymce.dzs-tinymce-dark')
export const builtinPlugins = 'anchor autolink charmap code codesample fullscreen image insertdatetime link lists media nonbreaking pagebreak preview save searchreplace table visualblocks visualchars wordcount autosave'
export const defaultToolbar = 'undo redo save | blocks fontfamily fontsize | bold italic underline strikethrough forecolor backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | link image media table | code searchreplace | importword restoredraft fullscreen print help'

let pending: Promise<TinyMCE> | undefined
export function loadTinyMCE(): Promise<TinyMCE> {
  if (pending) return pending
  pending = (async () => {
    if (!document.getElementById('dzs-tinymce-skin')) {
      const style = document.createElement('style')
      style.id = 'dzs-tinymce-skin'; style.textContent = uiSkin; document.head.appendChild(style)
    }
    if (!document.getElementById('dzs-tinymce-dark-skin')) {
      const style = document.createElement('style')
      style.id = 'dzs-tinymce-dark-skin'; style.textContent = scopedDarkUiSkin; document.head.appendChild(style)
    }
    const module = await import('tinymce/tinymce')
    const engine = module.default
    Object.assign(globalThis, { tinymce: engine })
    await Promise.all([
      import('tinymce/models/dom'), import('tinymce/themes/silver'), import('tinymce/icons/default'),
      import('tinymce/plugins/anchor'), import('tinymce/plugins/autolink'), import('tinymce/plugins/charmap'),
      import('tinymce/plugins/code'), import('tinymce/plugins/codesample'), import('tinymce/plugins/fullscreen'),
      import('tinymce/plugins/image'), import('tinymce/plugins/insertdatetime'), import('tinymce/plugins/link'),
      import('tinymce/plugins/lists'), import('tinymce/plugins/media'), import('tinymce/plugins/nonbreaking'),
      import('tinymce/plugins/pagebreak'), import('tinymce/plugins/preview'), import('tinymce/plugins/save'),
      import('tinymce/plugins/searchreplace'), import('tinymce/plugins/table'), import('tinymce/plugins/visualblocks'),
      import('tinymce/plugins/visualchars'), import('tinymce/plugins/wordcount'), import('tinymce/plugins/autosave'),
    ])
    engine.ThemeManager.add('dzs-silver-dark', (editor, url) => {
      const silver = engine.ThemeManager.get('silver')
      if (!silver) throw new Error('TinyMCE 本地 silver 主题未加载')
      const theme = silver(editor, url)
      if (!theme?.renderUI) throw new Error('TinyMCE 本地 silver 主题不可用')
      const renderUI = theme.renderUI
      return {
        ...theme,
        renderUI() {
          const existing = new Set(document.querySelectorAll('.tox-tinymce-aux'))
          const result = renderUI()
          document.querySelectorAll('.tox-tinymce-aux').forEach(element => {
            if (!existing.has(element)) element.classList.add('dzs-tinymce-dark')
          })
          const markContainer = (rendered: Awaited<typeof result>) => {
            rendered.editorContainer.classList.add('dzs-tinymce-dark')
            return rendered
          }
          return result instanceof Promise ? result.then(markContainer) : markContainer(result)
        },
      }
    })
    engine.addI18n('zh_CN', zhCN)
    return engine
  })().catch(error => { pending = undefined; throw error })
  return pending
}

export function imageDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error || new Error('读取图片失败'))
    reader.readAsDataURL(file)
  })
}

export function normalizeToolbar(value: RawEditorOptions['toolbar']): RawEditorOptions['toolbar'] {
  const normalize = (text: string) => text.replace(/\bformatselect\b/g, 'blocks').replace(/\bfontselect\b/g, 'fontfamily').replace(/\bfontsizeselect\b/g, 'fontsize').replace(/\bautosave\b/g, 'restoredraft')
  if (typeof value === 'string') return normalize(value)
  if (Array.isArray(value) && value.every((entry): entry is string => typeof entry === 'string')) return value.map(normalize)
  return value
}
