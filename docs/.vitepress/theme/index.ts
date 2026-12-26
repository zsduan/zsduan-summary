import type { Theme } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import Layout from './layout.vue'
import DzsUI from '../../../src'
import ButtonDemo from '../../demos/dzs-button-demo.vue'
import ThemeDemo from '../../demos/theme-demo.vue'
import ToolsDemo from '../../demos/tools-demo.vue'
import ColorDemo from '../../demos/color-demo.vue'
import DemoBlock from './demo-block.vue'
import MarkdownDemo from '../../demos/markdown-demo.vue'
import EditorDemo from '../../demos/editor-demo.vue'
import UploadImgDemo from '../../demos/upload-img-demo.vue'
import UploadFileDemo from '../../demos/upload-file-demo.vue'
import HeaderButtonDemo from '../../demos/header-button-demo.vue'
import DialogDemo from '../../demos/dialog-demo.vue'
import FormDemo from '../../demos/form-demo.vue'
import FormAdvancedDemo from '../../demos/form-advanced-demo.vue'
import TableDemo from '../../demos/table-demo.vue'
import TableJsxDemo from '../../demos/table-jsx-demo.vue'
import BackendFourDemo from '../../demos/backend-four-demo.vue'
import ArticleItemDemo from '../../demos/article-item-demo.vue'
import BacktopDemo from '../../demos/backtop-demo.vue'
import IdentifyingCodeDemo from '../../demos/identifying-code-demo.vue'
import IpInputDemo from '../../demos/ip-input-demo.vue'
import PullToRefreshDemo from '../../demos/pull-to-refresh-demo.vue'
import NoticeBarDemo from '../../demos/notice-bar-demo.vue'
import LicensePlateDemo from '../../demos/license-plate-demo.vue'
import QrCodeDemo from '../../demos/qr-code-demo.vue'
import SlideVerificationDemo from '../../demos/slide-verification-demo.vue'
import DirectivesDemo from '../../demos/directives-demo.vue'
import DirectiveExpandDemo from '../../demos/directive-expand-demo.vue'
import DirectiveVersionDemo from '../../demos/directive-version-demo.vue'
import DirectiveLongpressDemo from '../../demos/directive-longpress-demo.vue'
import ToolCatalogDemo from '../../demos/tool-catalog-demo.vue'
import CalendarToolDemo from '../../demos/calendar-tool-demo.vue'
import FormatTimeDemo from '../../demos/format-time-demo.vue'
import SearchToolDemo from '../../demos/search-tool-demo.vue'
import NotificationToolDemo from '../../demos/notification-tool-demo.vue'
import ExcelToolDemo from '../../demos/excel-tool-demo.vue'
import GuidToolDemo from '../../demos/guid-tool-demo.vue'
import CryptoToolDemo from '../../demos/crypto-tool-demo.vue'
import FileSliceToolDemo from '../../demos/file-slice-tool-demo.vue'
import CopyToolDemo from '../../demos/copy-tool-demo.vue'
import AnimateNumberToolDemo from '../../demos/animate-number-tool-demo.vue'
import GroupSortToolDemo from '../../demos/group-sort-tool-demo.vue'
import InstallCommandDemo from '../../demos/install-command-demo.vue'
import '../../../src/style.scss'
import './style.scss'

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.use(DzsUI)
    app.component('ButtonDemo', ButtonDemo)
    app.component('ThemeDemo', ThemeDemo)
    app.component('ToolsDemo', ToolsDemo)
    app.component('ColorDemo', ColorDemo)
    app.component('DemoBlock', DemoBlock)
    app.component('MarkdownDemo', MarkdownDemo)
    app.component('EditorDemo', EditorDemo)
    app.component('UploadImgDemo', UploadImgDemo)
    app.component('UploadFileDemo', UploadFileDemo)
    app.component('HeaderButtonDemo', HeaderButtonDemo)
    app.component('DialogDemo', DialogDemo)
    app.component('FormDemo', FormDemo)
    app.component('FormAdvancedDemo', FormAdvancedDemo)
    app.component('TableDemo', TableDemo)
    app.component('TableJsxDemo', TableJsxDemo)
    app.component('BackendFourDemo', BackendFourDemo)
    app.component('ArticleItemDemo', ArticleItemDemo)
    app.component('BacktopDemo', BacktopDemo)
    app.component('IdentifyingCodeDemo', IdentifyingCodeDemo)
    app.component('IpInputDemo', IpInputDemo)
    app.component('PullToRefreshDemo', PullToRefreshDemo)
    app.component('NoticeBarDemo', NoticeBarDemo)
    app.component('LicensePlateDemo', LicensePlateDemo)
    app.component('QrCodeDemo', QrCodeDemo)
    app.component('SlideVerificationDemo', SlideVerificationDemo)
    app.component('DirectivesDemo', DirectivesDemo)
    app.component('DirectiveExpandDemo', DirectiveExpandDemo)
    app.component('DirectiveVersionDemo', DirectiveVersionDemo)
    app.component('DirectiveLongpressDemo', DirectiveLongpressDemo)
    app.component('ToolCatalogDemo', ToolCatalogDemo)
    app.component('CalendarToolDemo', CalendarToolDemo)
    app.component('FormatTimeDemo', FormatTimeDemo)
    app.component('SearchToolDemo', SearchToolDemo)
    app.component('NotificationToolDemo', NotificationToolDemo)
    app.component('ExcelToolDemo', ExcelToolDemo)
    app.component('GuidToolDemo', GuidToolDemo)
    app.component('CryptoToolDemo', CryptoToolDemo)
    app.component('FileSliceToolDemo', FileSliceToolDemo)
    app.component('CopyToolDemo', CopyToolDemo)
    app.component('AnimateNumberToolDemo', AnimateNumberToolDemo)
    app.component('GroupSortToolDemo', GroupSortToolDemo)
    app.component('InstallCommandDemo', InstallCommandDemo)
  },
} satisfies Theme
