import fs from 'node:fs'
import ts from 'typescript'

const parse = text => ts.createSourceFile('api.ts', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TS)
const walk = (node, fn) => { fn(node); ts.forEachChild(node, child => walk(child, fn)) }
const md = value => String(value).replace(/\|/g, '\\|').replace(/\r?\n\s*/g, ' ')
const code = value => value === '—' ? value : '`' + md(value) + '`'
const kebab = value => value.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const table = (heads, rows) => '| ' + heads.join(' | ') + ' |\n| ' + heads.map(() => '---').join(' | ') + ' |\n' + rows.map(row => '| ' + row.map(md).join(' | ') + ' |').join('\n') + '\n'
const shared = fs.readFileSync('src/components/shared/upload.ts', 'utf8')
const descriptions = {
 modelValue:'默认 v-model；优先于 value 或 is-show', value:'兼容 v-model:value', isShow:'兼容 v-model:is-show',
 text:'显示文字', speed:'滚动一轮时长；数字单位为秒，字符串为 CSS 时长', isMove:'启用单行滚动', isEline:'多行展示，最多三行', icon:'左侧图标', imgSrc:'左侧图片地址', closeIcon:'关闭图标', closeImgSrc:'关闭图片地址', showIcon:'显示左图标', showCloseIcon:'显示关闭按钮', color:'文字颜色', backgroundColor:'背景颜色',
 disabled:'禁用组件', readonly:'只读状态', placeholder:'输入占位文字', ariaLabel:'辅助访问名称', size:'显示尺寸',
 height:'高度；数字按 px 处理', width:'宽度；数字按 px 处理', title:'标题', bottom:'底部偏移', right:'右侧偏移；数字按 px 处理',
 options:'组件配置，详见上方示例', type:'组件语义类型', loading:'加载状态', loadingText:'加载时的替代文字', className:'附加类名', nativeType:'原生按钮类型', plain:'朴素风格', round:'圆角风格', circle:'圆形风格',
 item:'文章数据，字段见上方示例', placement:'文章图片位置', num:'最多展示图片数', scroll:'图片横向滚动', row:'简介最多行数', showFooter:'显示底部信息',
 target:'滚动容器选择器或元素', visibilityHeight:'超过此滚动距离显示，单位 px', duration:'返回顶部动画时长，单位 ms',
 fullscreen:'全屏状态', showFullscreen:'显示全屏按钮', fontColor:'标题文字与关闭按钮颜色', draggable:'是否拖拽；未设置时跟随原生配置', resizable:'允许从两侧调整宽度', minWidth:'调整时最小宽度，单位 px',
 model:'表单数据', buttonText:'按钮文案，覆盖 botton-text', bottonText:'兼容原版拼写的按钮文案', showButton:'显示默认按钮', showFooter:'显示底部区域', antiShakeTime:'提交防抖间隔，单位 ms', loadingOption:'加载配置', gutter:'栅格间距，单位 px', isScroll:'允许内部滚动', buttonFlex:'按钮水平位置', inline:'横向搜索模式', status:'状态；details 表示详情', copyAndPaste:'显示复制粘贴工具',
 tableHeader:'表头配置；支持多层字段与 render', list:'表格行数据', operation:'行操作列表', operationOption:'操作列的 Element Plus 配置', operationWidth:'兼容旧版操作列宽度；优先使用 operation-option.width', tableOptions:'原生 el-table 配置', selectionOption:'复选列原生配置', paginationOptions:'原生分页配置', showCheckbox:'显示复选列', showOperation:'显示操作列', showPage:'显示分页', showSider:'显示侧栏', showSiders:'侧栏工具列表', forceSearch:'强制启用搜索', maxSize:'初始每页条数', total:'总记录数', currentPage:'当前页，可使用 v-model:current-page', pageSize:'每页条数，可使用 v-model:page-size', footerPosition:'分页对齐方式', border:'显示表格边框',
 labelPosition:'操作栏对齐方式', rules:'允许展示的操作', isBatchDelete:'true 时禁用批量删除', action:'上传地址', uploadProps:'导入面板的 UploadFile 配置',
 uploadUrl:'图片上传接口地址，优先级高于 up-file 和 action', upFile:'旧版上传地址别名，优先级高于 action', imgWidth:'缩略图宽度', imgHeight:'缩略图高度', imgStyle:'附加图片样式字符串', maxSize:'最大文件大小：图片单位 MB；附件单位字节', imgType:'允许的图片 MIME 或扩展名，逗号分隔', fileType:'允许的文件扩展名或 MIME 列表', limit:'最多文件数', autoUpload:'自动上传；自定义上传时由回调接管', uploadFun:'自定义上传函数 (file, success, error)', openUploadFun:'兼容原版自定义上传开关', headers:'上传请求头', data:'额外上传表单数据', name:'上传文件字段名', withCredentials:'上传时携带凭据', multiple:'允许多选', isButton:'按钮模式', isPhone:'手机端模式', isOpenTip:'显示格式与大小提示',
 showSave:'显示保存栏', show_save:'兼容原版保存栏属性，优先于 show-save', autoSave:'编辑时同步模型', plugins:'TinyMCE 插件配置', toolbar:'TinyMCE 工具栏配置', escapeQuotes:'启用旧版引号转义兼容', language:'编辑器语言', languageUrl:'自定义语言包地址', production_url:'兼容外部本地静态资源前缀', licenseKey:'TinyMCE 自托管许可证标识；不需要 Cloud API key', uploadImage:'自定义图片上传，返回图片 URL',
 codeStyle:'代码高亮主题', fontSize:'编辑字号', ishljs:'启用代码高亮', isPreview:'只读预览', previewBackground:'预览区背景', markdownOption:'Markdown 解析开关', aiStream:'开启逐字输出', streamList:'流式消息数组', typingSpeed:'逐字输出间隔，单位 ms',
 codeArr:'可选验证码字符', uppercase:'使用大写字母', caseSensitive:'比较时区分大小写', length:'验证码字符数量',
 allowPoliceO:'允许特殊警用 O 字符', maxLength:'最大车牌长度', overlayTarget:'遮罩从该元素底部开始；不传不显示遮罩',
 enablePullDownRefresh:'允许鼠标与触摸下拉刷新', enableReachBottom:'开启触底加载', reachBottomDistance:'距底部多少 px 触发；优先于旧别名', onReachBottomDistance:'旧版触底距离别名', refreshHeaderHeight:'拉出区域高度，px；优先于旧别名', pullDownRefreshHeight:'旧版刷新区域高度', refreshBackgroundColor:'刷新区域背景色', successDuration:'成功状态停留时间，ms；0 立即结束', finished:'没有更多数据', onPullDownRefresh:'刷新回调；使用 controls.finish/fail 或返回 Promise', onReachBottom:'加载回调；使用 controls.finish/fail 或返回 Promise', refreshFunLoading:'旧版开始刷新通知回调',
 errorRange:'拼图允许误差，px', images:'拼图背景图片列表', puzzleSize:'拼图块大小，px', successDelay:'成功后关闭延迟，ms', autoClose:'成功后自动关闭', option:'二维码配置，字段见下表',
}
const methodDescriptions = {
 open:'打开', close:'关闭', closeNoticeBar:'关闭通知', focus:'聚焦', blur:'移除焦点', clear:'清空输入', validate:'验证四段 IPv4 是否完整有效',
 backToTop:'返回顶部', refresh:'刷新或开始刷新；布尔返回值表示是否成功启动', retryImages:'重试失败图片', getContent:'获取当前内容', setContent:'替换内容', save:'同步内容并触发保存事件', getEditor:'获取 TinyMCE 实例', importWord:'读取 Word 并导入 HTML', insertImage:'在指定位置写入图片', resetStream:'清空流式输出状态',
 getFormMethod:'获取原生 Element Plus 表单实例', getFormData:'获取完整表单副本', getSubmitData:'获取过滤 isNull 后的提交数据', getFieldValue:'按多层路径获取字段', setFieldValue:'按多层路径写入字段', setFormData:'回填数据；merge 合并，resetBaseline 更新重置基线', onSubmit:'校验并提交；失败时 Promise 拒绝', onCancel:'取消或关闭并返回表单数据', onReset:'恢复重置基线', clearForm:'清空表单，返回是否成功', openItem:'展开搜索字段', retractItem:'收起搜索字段', copyData:'复制表单，返回是否成功', pasteData:'粘贴表单，返回是否成功',
 getTableMethods:'获取原生表格实例', setSelection:'回显选中行', clearSelection:'清空选中', getSelectionRows:'获取选中行', search:'搜索并返回匹配行', setVisibleColumns:'指定可见列', setDensity:'设置行高密度', getTableData:'获取当前表格数据', onEdit:'触发编辑', onDetails:'触发详情', onDel:'触发删除',
 getRules:'判断操作权限', exportMethod:'触发对应导出操作', batchDelete:'确认后触发批量删除', submit:'提交上传队列', clearFiles:'清空文件列表', remove:'按文件对象或标识移除', getFiles:'获取文件列表副本', preview:'打开图片预览',
 generateCode:'生成并返回新验证码', getCode:'获取当前验证码', compare:'比较输入与当前验证码', show:'显示', hide:'隐藏', toggle:'切换显示', append:'追加车牌字符', removeLast:'删除末位', validatePlateNumber:'验证指定或当前车牌', refreshOverlay:'重新测量遮罩位置',
 loadMore:'主动加载更多，返回是否成功启动', finishRefresh:'结束刷新，success 默认 true', finishLoadMore:'结束加载，可标记 success/finished', stopPullDownRefresh:'兼容 finishRefresh', stopLoadMore:'兼容 finishLoadMore', checkBottom:'主动检查触底', reset:'重置状态', verify:'验证当前拼图位置', drawQrCode:'重绘并返回图片 data URL', download:'下载当前二维码', openFullscreen:'进入全屏', closeFullscreen:'退出全屏', toggleFullscreen:'切换全屏',
}
for (const dir of fs.readdirSync('src/components').filter(name => name.startsWith('dzs-'))) {
 const file = `docs/components/${dir}.md`
 if (!fs.existsSync(file)) continue
 const vue = fs.readFileSync(`src/components/${dir}/${dir}.vue`, 'utf8')
 const script = parse(vue.match(/<script setup[^>]*>([\s\S]*?)<\/script>/)?.[1] || '')
 const types = parse(fs.readFileSync(`src/components/${dir}/types.ts`, 'utf8') + '\n' + shared)
 const interfaces = new Map(), aliases = new Map()
 for (const node of types.statements) {
  if (ts.isInterfaceDeclaration(node)) interfaces.set(node.name.text, node)
  if (ts.isTypeAliasDeclaration(node)) aliases.set(node.name.text, node.type.getText(types))
 }
 const propsInterface = [...interfaces.values()].find(node => node.name.text.startsWith('Dzs') && node.name.text.endsWith('Props'))
 const members = [...(propsInterface.heritageClauses?.length ? interfaces.get('UploadCommonProps').members : []), ...propsInterface.members]
 const defaults = new Map()
 let events
 walk(script, node => {
  if (ts.isCallExpression(node) && node.expression.getText(script) === 'withDefaults' && node.arguments[1] && ts.isObjectLiteralExpression(node.arguments[1])) {
   for (const prop of node.arguments[1].properties) if (ts.isPropertyAssignment(prop)) {
    let value = prop.initializer
    if (ts.isArrowFunction(value)) value = value.body
    if (ts.isParenthesizedExpression(value)) value = value.expression
    defaults.set(prop.name.getText(script), value.getText(script))
   }
  }
  if (ts.isCallExpression(node) && node.expression.getText(script) === 'defineEmits') events = node.typeArguments?.[0]
 })
 let document = fs.readFileSync(file, 'utf8')
 const apiStart = document.search(/^## (API|Props)/m)
 if (apiStart < 0) throw new Error(file + ': API not found')
 const oldApi = document.slice(apiStart)
 const oldDescriptions = new Map()
 for (const match of oldApi.matchAll(/^\| ([^|]+) \| ([^|]+) \|/gm)) {
  for (const name of match[1].replace(/`/g, '').split(' / ')) oldDescriptions.set(name.trim(), match[2].trim())
 }
 const rows = members.filter(ts.isPropertySignature).map(prop => {
  const key = prop.name.getText(types)
  let type = prop.type.getText(types)
  const choices = aliases.get(type) ?? type
  const enumValues = /(?:^|\s)\|/.test(choices) && /['"]/.test(choices) && !choices.includes('=>') ? choices : '—'
  let def = defaults.get(key) ?? 'undefined'
  if (key === 'images') def = '内置 5 张图片'
  if (key === 'codeArr' && def.length > 100) def = '内置数字与字母列表'
  const comment = ts.getJSDocCommentsAndTags(prop).map(node => node.comment ?? '').join('；')
  return [kebab(key), descriptions[key] ?? comment ?? oldDescriptions.get(kebab(key)) ?? key, code(type), code(def), code(enumValues)]
 })
 let api = '## Props\n\n' + table(['属性', '说明', '类型', '默认值', '可选值'], rows)
 api += '\n`undefined` 表示未显式设置。模型未传时使用组件内部初始状态；模型别名的优先级见说明。对象与数组默认值为每个实例独立创建。相关类型可从组件入口按需导入。\n'
 if (dir === 'dzs-notice-bar') api += '\n未传 `model-value` 时初始显示。`type` 提供主题语义，`color` 和 `background-color` 可覆盖颜色。\n'
 if (dir === 'dzs-ip-input') api += '\n未传模型时使用空字符串；未设置 size 时跟随全局 Element Plus 配置。`invalid` 仅表示粘贴了无效完整地址，不覆盖当前值。\n'
 if (dir === 'dzs-form') api += '\n未传模型时由字段 defaultValue 初始化；默认按钮文案为提交、取消、搜索、重置、关闭。disabled 未传时跟随 options.formProps.disabled。\n'
 if (dir === 'dzs-table') api += '\ncurrent-page 未传时读取 paginationOptions，最终为 1；page-size 未传时读取 paginationOptions，最终为 max-size。operation-width 未传时自动估算。\n'
 if (events && ts.isTypeLiteralNode(events)) {
  const eventRows = []
  for (const event of events.members) {
   if (!ts.isCallSignatureDeclaration(event)) continue
   const names = event.parameters[0].type.getText(script).match(/'([^']+)'/g) ?? []
   const params = event.parameters.slice(1).map(p => p.getText(script)).join(', ') || '无'
   for (const literal of names) {
    const name = literal.slice(1, -1)
    const description = name.startsWith('update:') ? '同步对应 v-model' : ({noticeClick:'点击通知内容', close:'关闭时触发', invalid:'粘贴了无效 IPv4', error:'发生错误', ready:'初始化或绘制完成', change:'内容或状态变化', 'image-error':'图片加载失败', 'image-load':'图片加载成功', 'refresh-success':'刷新成功', 'load-success':'加载成功'}[name] ?? oldDescriptions.get(name) ?? `触发 ${name} 时通知`)
    eventRows.push([name, description, code(params), code('void')])
   }
  }
  api += '\n## Events\n\n' + table(['事件', '说明', '参数（含类型）', '返回值'], eventRows)
 }
 const slots = new Map()
 for (const match of vue.matchAll(/<slot\b([^>]*?)\/?\s*>/g)) {
  const attrs = match[1]
  if (attrs.includes(':name=')) continue
  const name = attrs.match(/(?<!:)\bname="([^"]+)"/)?.[1] ?? 'default'
  const bindings = [...attrs.matchAll(/:([\w-]+)="([^"\n]*)"/g)].map(m => `${m[1]}: ${m[2]}`)
  slots.set(name, bindings.join('; ') || (attrs.includes('v-bind') ? '见下方作用域说明' : '无'))
 }
 if (dir === 'dzs-form') for (const name of ['${key}', '${key}Before', '${key}After', '${key}Label']) slots.set(name, '{ item: FormItemConfig, model: DzsFormData, value: unknown, setValue: (value: unknown) => void }')
 if (dir === 'dzs-table') for (const name of ['${key}', '${key}Header', 'button', 'empty', 'append']) slots.set(name, name.endsWith('Header') ? '{ column, $index }' : ['empty','append'].includes(name) ? '无（原生透传）' : 'DzsTableScope')
 if (dir === 'dzs-notice-bar') for (const name of ['default','left-icon','right-icon']) slots.set(name, '无')
 if (dir === 'dzs-article-item') { for (const name of ['header','image','footer']) slots.set(name, '{ item: DzsArticleInfo }'); slots.set('image-error', '{ src: string, index: number, retry: () => void }') }
 if (dir === 'dzs-dialog') slots.set('header', '{ fullscreen: boolean, toggleFullscreen: () => void, ...原生 header 参数 }')
 if (dir === 'dzs-pull-to-refresh') {
  for (const name of ['refresh-header','refreshHeader']) slots.set(name, '{ state: DzsRefreshState, distance: number, progress: number, refreshing: boolean, height: number, finish: (success?: boolean) => void }')
  for (const name of ['load-more','loadMore']) slots.set(name, '{ state: DzsLoadMoreState, loading: boolean, finished: boolean, loadMore: () => boolean, finish: (result?: boolean | DzsLoadMoreResult) => void }')
 }
 api += '\n## Slots\n\n' + (slots.size ? table(['插槽', '说明', '作用域参数', '内容返回'], [...slots].map(([name, scope]) => [code(name), name === 'default' ? '默认内容' : `自定义 ${name} 区域`, code(scope), 'VNode 内容'])) : '无公开插槽。\n')
 const expose = [...interfaces.values()].find(node => node.name.text.endsWith('Expose'))
 const methods = [], states = []
 for (const member of expose?.members ?? []) {
  const name = member.name.getText(types)
  if (ts.isMethodSignature(member)) methods.push([code(name), methodDescriptions[name] ?? `调用 ${name}`, code(member.parameters.map(p => p.getText(types)).join(', ') || '无'), code(member.type?.getText(types) ?? 'void')])
  else if (ts.isPropertySignature(member)) states.push([code(name), code(member.type.getText(types)), '实例状态；通过组件 ref 读取，模板 ref 会自动解包'])
 }
 api += '\n## 实例方法\n\n' + (methods.length ? table(['方法', '说明', '参数（含类型）', '返回值'], methods) : '无公开实例方法。\n')
 if (states.length) api += '\n### 实例状态\n\n' + table(['名称','类型','说明'], states)
 if (dir === 'dzs-qr-code') {
  const defaultsNode = [...script.statements].flatMap(node => ts.isVariableStatement(node) ? [...node.declarationList.declarations] : []).find(node => node.name.getText(script) === 'defaults')
  const qrDefaults = new Map(defaultsNode.initializer.properties.map(p => [p.name.getText(script), p.initializer.getText(script)]))
  const qrRows = interfaces.get('DzsQrCodeOptions').members.map(p => {
   const key = p.name.getText(types), type = p.type.getText(types)
   const desc = ({value:'编码内容',size:'二维码边长，80–1200 px',level:'兼容容错等级；显式 errorCorrectionLevel 优先',errorCorrectionLevel:'容错等级',wifi:'WiFi 配置，存在时优先于 value',fgColor:'前景色',bgColor:'背景色',margin:'二维码边距',scale:'绘制缩放倍数',version:'二维码版本；-1 为自动',logo:'中心图片 URL，支持在线地址与 blob URL',logoWidth:'Logo 宽度 px',logoHeight:'Logo 高度 px',text:'二维码下方文字',font:'文字字体',fontColor:'文字颜色',textHeight:'文字区域高度 px',showBoder:'兼容旧版边框拼写',showBorder:'显示边框；优先于 showBoder',lineWidth:'边框宽度',lineColor:'边框颜色'})[key]
   return ['option.'+key,desc,code(type),code(qrDefaults.get(key) ?? 'undefined'),code(key === 'level' || key === 'errorCorrectionLevel' ? "'L' | 'M' | 'Q' | 'H'" : '—')]
  })
  api += '\n## option 配置\n\n' + table(['属性','说明','类型','默认值','可选值'], qrRows)
  api += '\n### WiFi 配置\n\n' + table(['属性','说明','类型','默认值','可选值'], interfaces.get('DzsQrCodeWifiOptions').members.map(p => {const key=p.name.getText(types);return ['option.wifi.'+key,({name:'网络名称，优先于 ssid',ssid:'网络名称别名',password:'网络密码',encryption:'加密方式；优先于 type',type:'加密方式别名',hidden:'隐藏网络'})[key],code(p.type.getText(types)),code(key==='hidden'?'false':key==='encryption'||key==='type'?"'WPA'":"''"),code(key==='type'||key==='encryption'?"'WPA' | 'WEP' | 'nopass'；其他字符串按原值编码":'—')]}))
  api += '\n远程 Logo 需允许跨域读取。快捷内容函数可单独导入：`createWifiPayload`、`createVCardPayload`、`createEmailPayload`、`createSmsPayload`、`createGeoPayload`、`createCalendarPayload`。地图和日历仅部分手机支持。\n'
 }
 const suffix = dir === 'dzs-button' ? oldApi.slice(oldApi.indexOf('## 与原生组件共用主题')) : ''
 fs.writeFileSync(file, document.slice(0, apiStart) + api + '\n' + suffix)
 console.log(dir + '：' + rows.length + ' 个独立属性')
}
