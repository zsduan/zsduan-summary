import { createApp } from 'vue'
import DzsUI, { type DzsButtonProps } from 'dzs-ui'
import { DzsButton } from 'dzs-ui/dzs-button'
import { DzsButton as Nested } from 'dzs-ui/components/dzs-button'
import { debounce } from 'dzs-ui/tools/debounce'
import * as tools from 'dzs-ui/tools'
import App from './app.vue'
const props: DzsButtonProps = { nativeType: 'submit', size: 'medium', plain: true }
const value: number | undefined = debounce((n: number) => n * 2, 100)(2)
createApp(App).use(DzsUI)
console.log(DzsButton, Nested, tools.generateTheme('#409eff'), props, value)
