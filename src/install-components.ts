// 由 scripts/generate.ts 生成，请修改 scripts/components.ts。
import type { App } from 'vue'
import { DzsButton } from './components/dzs-button'
import { DzsMarkdown } from './components/dzs-markdown'
import { DzsEditor } from './components/dzs-editor'
import { DzsUploadImg } from './components/dzs-upload-img'
import { DzsUploadFile } from './components/dzs-upload-file'
import { DzsHeaderButton } from './components/dzs-header-button'
import { DzsDialog } from './components/dzs-dialog'
import { DzsForm } from './components/dzs-form'
import { DzsTable } from './components/dzs-table'
import { DzsArticleItem } from './components/dzs-article-item'
import { DzsBacktop } from './components/dzs-backtop'
import { DzsIdentifyingCodeCanvans } from './components/dzs-identifying-code-canvans'
import { DzsIpInput } from './components/dzs-ip-input'
import { DzsVerificationCodeInput } from './components/dzs-verification-code-input'
import { DzsNoticeBar } from './components/dzs-notice-bar'
import { DzsPullToRefresh } from './components/dzs-pull-to-refresh'
import { DzsLicensePlateKeyboard } from './components/dzs-license-plate-keyboard'
import { DzsQrCode } from './components/dzs-qr-code'
import { DzsSlideVerification } from './components/dzs-slide-verification'
import { DzsMultimodalInput } from './components/dzs-multimodal-input'
import { DzsProgress } from './components/dzs-progress'

export function installComponents(app: App) {
  app.use(DzsButton)
  app.use(DzsMarkdown)
  app.use(DzsEditor)
  app.use(DzsUploadImg)
  app.use(DzsUploadFile)
  app.use(DzsHeaderButton)
  app.use(DzsDialog)
  app.use(DzsForm)
  app.use(DzsTable)
  app.use(DzsArticleItem)
  app.use(DzsBacktop)
  app.use(DzsIdentifyingCodeCanvans)
  app.use(DzsIpInput)
  app.use(DzsVerificationCodeInput)
  app.use(DzsNoticeBar)
  app.use(DzsPullToRefresh)
  app.use(DzsLicensePlateKeyboard)
  app.use(DzsQrCode)
  app.use(DzsSlideVerification)
  app.use(DzsMultimodalInput)
  app.use(DzsProgress)
}
