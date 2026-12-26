import { createApp, h } from 'vue'
import DzsUI from 'dzs-ui'
import { DzsButton } from 'dzs-ui/dzs-button'
import { debounce } from 'dzs-ui/tools/debounce'
import * as tools from 'dzs-ui/tools'
import 'dzs-ui/dist/style.css'; import './custom.css'
const report = debounce((event: MouseEvent) => console.log(event.clientX), 100)
console.log(tools.generateTheme('#ff6b6b'))
createApp({ render: () => h(DzsButton, { type: 'primary', onClick: report }, () => '消费端按钮') }).use(DzsUI).mount('#app')
