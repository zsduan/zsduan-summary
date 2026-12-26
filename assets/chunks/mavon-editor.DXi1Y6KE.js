import{aV as getAugmentedNamespace,at as getDefaultExportFromCjs}from"./base.BQGjisLo.js";import{v as vue_runtime_esmBundler}from"./theme.fOGyBqWO.js";function _mergeNamespaces(d,h){for(var i=0;i<h.length;i++){const e=h[i];if(typeof e!="string"&&!Array.isArray(e)){for(const t in e)if(t!=="default"&&!(t in d)){const n=Object.getOwnPropertyDescriptor(e,t);n&&Object.defineProperty(d,t,n.get?n:{enumerable:!0,get:()=>e[t]})}}}return Object.freeze(Object.defineProperty(d,Symbol.toStringTag,{value:"Module"}))}var mavonEditor$1={exports:{}};const require$$0=getAugmentedNamespace(vue_runtime_esmBundler);(function(module,exports){(function(d,h){module.exports=h(require$$0)})(window,function(__WEBPACK_EXTERNAL_MODULE__0__){return function(d){var h={};function i(e){if(h[e])return h[e].exports;var t=h[e]={i:e,l:!1,exports:{}};return d[e].call(t.exports,t,t.exports,i),t.l=!0,t.exports}return i.m=d,i.c=h,i.d=function(e,t,n){i.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:n})},i.r=function(e){typeof Symbol<"u"&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},i.t=function(e,t){if(1&t&&(e=i(e)),8&t||4&t&&typeof e=="object"&&e&&e.__esModule)return e;var n=Object.create(null);if(i.r(n),Object.defineProperty(n,"default",{enumerable:!0,value:e}),2&t&&typeof e!="string")for(var r in e)i.d(n,r,(function(l){return e[l]}).bind(null,r));return n},i.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return i.d(t,"a",t),t},i.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},i.p="",i(i.s=79)}([function(d,h){d.exports=__WEBPACK_EXTERNAL_MODULE__0__},function(d,h,i){var e=Object.prototype.hasOwnProperty;function t(g,k){return e.call(g,k)}function n(g){return!(g>=55296&&g<=57343)&&!(g>=64976&&g<=65007)&&(65535&g)!=65535&&(65535&g)!=65534&&!(g>=0&&g<=8)&&g!==11&&!(g>=14&&g<=31)&&!(g>=127&&g<=159)&&!(g>1114111)}function r(g){if(g>65535){var k=55296+((g-=65536)>>10),y=56320+(1023&g);return String.fromCharCode(k,y)}return String.fromCharCode(g)}var l=/\\([!"#$%&'()*+,\-.\/:;<=>?@[\\\]^_`{|}~])/g,a=new RegExp(l.source+"|"+/&([a-z#][a-z0-9]{1,31});/gi.source,"gi"),c=/^#((?:x[a-f0-9]{1,8}|[0-9]{1,8}))/i,s=i(62),o=/[&<>"]/,u=/[&<>"]/g,f={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"};function p(g){return f[g]}var _=/[.?*+^$[\]\\(){}|-]/g,m=i(40);h.lib={},h.lib.mdurl=i(63),h.lib.ucmicro=i(147),h.assign=function(g){var k=Array.prototype.slice.call(arguments,1);return k.forEach(function(y){if(y){if(typeof y!="object")throw new TypeError(y+"must be object");Object.keys(y).forEach(function(v){g[v]=y[v]})}}),g},h.isString=function(g){return function(k){return Object.prototype.toString.call(k)}(g)==="[object String]"},h.has=t,h.unescapeMd=function(g){return g.indexOf("\\")<0?g:g.replace(l,"$1")},h.unescapeAll=function(g){return g.indexOf("\\")<0&&g.indexOf("&")<0?g:g.replace(a,function(k,y,v){return y||function(b,w){var T=0;return t(s,w)?s[w]:w.charCodeAt(0)===35&&c.test(w)&&n(T=w[1].toLowerCase()==="x"?parseInt(w.slice(2),16):parseInt(w.slice(1),10))?r(T):b}(k,v)})},h.isValidEntityCode=n,h.fromCodePoint=r,h.escapeHtml=function(g){return o.test(g)?g.replace(u,p):g},h.arrayReplaceAt=function(g,k,y){return[].concat(g.slice(0,k),y,g.slice(k+1))},h.isSpace=function(g){switch(g){case 9:case 32:return!0}return!1},h.isWhiteSpace=function(g){if(g>=8192&&g<=8202)return!0;switch(g){case 9:case 10:case 11:case 12:case 13:case 32:case 160:case 5760:case 8239:case 8287:case 12288:return!0}return!1},h.isMdAsciiPunct=function(g){switch(g){case 33:case 34:case 35:case 36:case 37:case 38:case 39:case 40:case 41:case 42:case 43:case 44:case 45:case 46:case 47:case 58:case 59:case 60:case 61:case 62:case 63:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 124:case 125:case 126:return!0;default:return!1}},h.isPunctChar=function(g){return m.test(g)},h.escapeRE=function(g){return g.replace(_,"\\$&")},h.normalizeReference=function(g){return g=g.trim().replace(/\s+/g," "),"ẞ".toLowerCase()==="Ṿ"&&(g=g.replace(/ẞ/g,"ß")),g.toLowerCase().toUpperCase()}},function(d,h){var i=d.exports=typeof window<"u"&&window.Math==Math?window:typeof self<"u"&&self.Math==Math?self:Function("return this")();typeof __g=="number"&&(__g=i)},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.default=(e,t)=>{const n=e.__vccOpts||e;for(const[r,l]of t)n[r]=l;return n}},function(d,h){var i={}.hasOwnProperty;d.exports=function(e,t){return i.call(e,t)}},function(d,h,i){var e=i(6),t=i(16);d.exports=i(7)?function(n,r,l){return e.f(n,r,t(1,l))}:function(n,r,l){return n[r]=l,n}},function(d,h,i){var e=i(14),t=i(47),n=i(28),r=Object.defineProperty;h.f=i(7)?Object.defineProperty:function(l,a,c){if(e(l),a=n(a,!0),e(c),t)try{return r(l,a,c)}catch{}if("get"in c||"set"in c)throw TypeError("Accessors not supported!");return"value"in c&&(l[a]=c.value),l}},function(d,h,i){d.exports=!i(15)(function(){return Object.defineProperty({},"a",{get:function(){return 7}}).a!=7})},function(d,h,i){var e=i(89),t=i(27);d.exports=function(n){return e(t(n))}},function(d,h,i){var e=i(32)("wks"),t=i(17),n=i(2).Symbol,r=typeof n=="function";(d.exports=function(l){return e[l]||(e[l]=r&&n[l]||(r?n:t)("Symbol."+l))}).store=e},function(d,h){d.exports=function(i){return typeof i=="object"?i!==null:typeof i=="function"}},function(module,exports,__webpack_require__){Object.defineProperty(exports,"__esModule",{value:!0});var _typeof2=__webpack_require__(25),_typeof3=_interopRequireDefault(_typeof2),_keydownListen=__webpack_require__(110),_langHljsCss=__webpack_require__(111),_langHljsCss2=_interopRequireDefault(_langHljsCss),_langHljs=__webpack_require__(56);_interopRequireDefault(_langHljs);var _extraFunction=__webpack_require__(57),_util=__webpack_require__(112),_toolbar_left_click2=__webpack_require__(113),_toolbar_right_click2=__webpack_require__(114),_config=__webpack_require__(115),_markdown=__webpack_require__(134),_markdown2=_interopRequireDefault(_markdown),_mdToolbarLeft=__webpack_require__(70),_mdToolbarLeft2=_interopRequireDefault(_mdToolbarLeft),_mdToolbarRight=__webpack_require__(72),_mdToolbarRight2=_interopRequireDefault(_mdToolbarRight),_autoTextarea=__webpack_require__(218),_autoTextarea2=_interopRequireDefault(_autoTextarea);function _interopRequireDefault(d){return d&&d.__esModule?d:{default:d}}__webpack_require__(224),__webpack_require__(233),exports.default={emits:["imgDel","change","fullScreen","readModel","previewToggle","subfieldToggle","htmlCode","helpToggle","save","navigationToggle","update:modelValue"],mixins:[_markdown2.default],props:{scrollStyle:{type:Boolean,default:!0},boxShadow:{type:Boolean,default:!0},transition:{type:Boolean,default:!0},autofocus:{type:Boolean,default:!0},fontSize:{type:String,default:"14px"},toolbarsBackground:{type:String,default:"#ffffff"},editorBackground:{type:String,default:"#ffffff"},previewBackground:{type:String,default:"#fbfbfb"},boxShadowStyle:{type:String,default:"0 2px 12px 0 rgba(0, 0, 0, 0.1)"},help:{type:String,default:null},modelValue:{type:String,default:""},language:{type:String,default:"zh-CN"},subfield:{type:Boolean,default:!0},navigation:{type:Boolean,default:!1},defaultOpen:{type:String,default:null},editable:{type:Boolean,default:!0},toolbarsFlag:{type:Boolean,default:!0},toolbars:{type:Object,default:function(){return _config.CONFIG.toolbars}},html:{type:Boolean,default:!0},xssOptions:{type:[Object,Boolean],default:function(){return{}}},codeStyle:{type:String,default:function(){return"github"}},placeholder:{type:String,default:null},ishljs:{type:Boolean,default:!0},externalLink:{type:[Object,Boolean],default:!0},imageFilter:{type:Function,default:null},imageClick:{type:Function,default:null},tabSize:{type:Number,default:0},shortCut:{type:Boolean,default:!0}},data:function(){var d,h,i=this;return{s_right_click_menu_show:!1,right_click_menu_top:0,right_click_menu_left:0,s_subfield:i.subfield,s_autofocus:!0,s_navigation:i.navigation,s_scrollStyle:i.scrollStyle,d_value:"",d_render:"",s_preview_switch:(h=i.defaultOpen,h||(h=i.subfield?"preview":"edit"),h==="preview"),s_fullScreen:!1,s_help:!1,s_html_code:!1,d_help:null,d_words:null,edit_scroll_height:-1,s_readmodel:!1,s_table_enter:!1,d_history:(d=[],d.push(i.modelValue),d),d_history_index:0,currentTimeout:"",d_image_file:[],d_preview_imgsrc:null,s_external_link:{markdown_css:function(){return"https://cdnjs.cloudflare.com/ajax/libs/github-markdown-css/2.9.0/github-markdown.min.css"},hljs_js:function(){return"https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.3.1/highlight.min.js"},hljs_lang:function(e){return"https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.3.1/languages/"+e+".min.js"},hljs_css:function(e){return _langHljsCss2.default[e]?"https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.3.1/styles/"+e+".min.css":""},katex_js:function(){return"https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.8.3/katex.min.js"},katex_css:function(){return"https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.8.3/katex.min.css"}},p_external_link:{},textarea_selectionEnd:0,textarea_selectionEnds:[0],_xssHandler:null}},created:function(){var d=this;this.initLanguage(),this.initExternalFuc(),this.$nextTick(function(){d.editableTextarea()})},mounted:function(){var d=this;this.$el.addEventListener("paste",function(h){d.$paste(h)}),this.$el.addEventListener("drop",function(h){d.$drag(h)}),(0,_keydownListen.keydownListen)(this),(0,_extraFunction.ImagePreviewListener)(this),this.autofocus&&this.getTextareaDom().focus(),(0,_extraFunction.fullscreenchange)(this),this.d_value=this.modelValue||"",document.body.appendChild(this.$refs.help),this.loadExternalLink("markdown_css","css"),this.loadExternalLink("katex_css","css"),this.loadExternalLink("katex_js","js",function(){d.iRender(!0)}),this.loadExternalLink("hljs_js","js",function(){d.iRender(!0)}),(0,_typeof3.default)(d.externalLink)==="object"&&typeof d.externalLink.markdown_css=="function"||d.codeStyleChange(d.codeStyle,!0)},beforeUnmount:function(){document.body.removeChild(this.$refs.help)},getMarkdownIt:function(){var d=this.mixins[0].data().markdownIt;return d||(d=(0,_markdown.initMarkdown)()),d},methods:{loadExternalLink:function(d,h,i){if(typeof this.p_external_link[d]=="function"){var e={css:_extraFunction.loadLink,js:_extraFunction.loadScript};e.hasOwnProperty(h)&&e[h](this.p_external_link[d](),i)}else this.p_external_link[d]!==!1&&console.error("external_link."+d,"is not a function, if you want to disabled this error log, set external_link."+d,"to function or false")},initExternalFuc:function(){for(var d=["markdown_css","hljs_js","hljs_css","hljs_lang","katex_js","katex_css"],h=(0,_typeof3.default)(this.externalLink),i=h==="object",e=h==="boolean",t=0;t<d.length;t++)e&&!this.externalLink||i&&this.externalLink[d[t]]===!1?this.p_external_link[d[t]]=!1:i&&typeof this.externalLink[d[t]]=="function"?this.p_external_link[d[t]]=this.externalLink[d[t]]:this.p_external_link[d[t]]=this.s_external_link[d[t]]},textAreaFocus:function(){this.$refs.vNoteTextarea.$refs.vTextarea.focus()},$drag:function(d){var h=d.dataTransfer;if(h){var i=h.files;i.length>0&&(d.preventDefault(),this.$refs.toolbar_left.$imgFilesAdd(i))}},$paste:function(d){var h=d.clipboardData;if(h){var i=h.items;if(!i)return;for(var e=h.types||[],t=null,n=0;n<e.length;n++)if(e[n]==="Files"){t=i[n];break}if(t&&t.kind==="file"){(0,_util.stopEvent)(d);var r=t.getAsFile();this.$refs.toolbar_left.$imgFilesAdd([r])}}},$imgTouch:function(d){},$imgDel:function(d){this.markdownIt.image_del(d[1]);var h=d[0],i=new RegExp("\\!\\["+d[1]._name+"\\]\\("+h+"\\)","g");this.d_value=this.d_value.replace(i,""),this.iRender(),this.$emit("imgDel",d)},$imgAdd:function(d,h,i){i===void 0&&(i=!0);var e=this;if(this.__rFilter==null&&(this.__rFilter=/^image\//i),this.__oFReader=new FileReader,this.__oFReader.onload=function(n){e.markdownIt.image_add(d,n.target.result),h.miniurl=n.target.result,i===!0&&(h._name=h.name.replace(/[\[\]\(\)\+\{\}&\|\\\*^%$#@\-]/g,""),e.insertText(e.getTextareaDom(),{prefix:"!["+h._name+"]("+d+")",subfix:"",str:""}),e.$nextTick(function(){e.$emit("imgAdd",d,h)}))},h){var t=h;this.__rFilter.test(t.type)&&this.__oFReader.readAsDataURL(t)}},$imgUpdateByUrl:function(d,h){var i=this;this.markdownIt.image_add(d,h),this.$nextTick(function(){i.d_render=this.markdownIt.render(this.d_value)})},$imgAddByUrl:function(d,h){return!!this.$refs.toolbar_left.$imgAddByUrl(d,h)&&(this.$imgUpdateByUrl(d,h),!0)},$img2Url:function $img2Url(fileIndex,url){var reg_str="/(!\\[[^\\[]*?\\](?=\\())\\(\\s*("+fileIndex+")\\s*\\)/g",reg=eval(reg_str);this.d_value=this.d_value.replace(reg,"$1("+url+")"),this.$refs.toolbar_left.$changeUrl(fileIndex,url),this.iRender()},$imglst2Url:function(d){if(d instanceof Array)for(var h=0;h<d.length;h++)this.$img2Url(d[h][0],d[h][1])},toolbar_left_click:function(d){(0,_toolbar_left_click2.toolbar_left_click)(d,this)},toolbar_left_addlink:function(d,h,i){(0,_toolbar_left_click2.toolbar_left_addlink)(d,h,i,this)},toolbar_right_click:function(d){(0,_toolbar_right_click2.toolbar_right_click)(d,this)},getNavigation:function(d,h){return(0,_extraFunction.getNavigation)(d,h)},change:function(d,h){this.$emit("change",d,h)},fullscreen:function(d,h){this.$emit("fullScreen",d,h)},readmodel:function(d,h){this.$emit("readModel",d,h)},previewtoggle:function(d,h){this.$emit("previewToggle",d,h)},subfieldtoggle:function(d,h){this.$emit("subfieldToggle",d,h)},htmlcode:function(d,h){this.$emit("htmlCode",d,h)},helptoggle:function(d,h){this.$emit("helpToggle",d,h)},save:function(d,h){this.$emit("save",d,h)},navigationtoggle:function(d,h){this.$emit("navigationToggle",d,h)},$toolbar_right_read_change_status:function(){this.s_readmodel=!this.s_readmodel,this.readmodel&&this.readmodel(this.s_readmodel,this.d_value),this.s_readmodel&&this.toolbars.navigation&&this.getNavigation(this,!0)},$v_edit_scroll:function(d){(0,_extraFunction.scrollLink)(d,this)},getTextareaDom:function(){return this.$refs.vNoteTextarea.$refs.vTextarea},insertText:function(d,h){var i=h.prefix,e=h.subfix,t=h.str,n=h.type;(0,_extraFunction.insertTextAtCaret)(d,{prefix:i,subfix:e,str:t,type:n},this)},insertTab:function(){(0,_extraFunction.insertTab)(this,this.tabSize)},insertOl:function(){(0,_extraFunction.insertOl)(this)},removeLine:function(){(0,_extraFunction.removeLine)(this)},insertUl:function(){(0,_extraFunction.insertUl)(this)},unInsertTab:function(){(0,_extraFunction.unInsertTab)(this,this.tabSize)},insertCodeBlock:function(){(0,_extraFunction.insertCodeBlock)(this)},insertEnter:function(d){(0,_extraFunction.insertEnter)(this,d)},saveHistory:function(){this.d_history.splice(this.d_history_index+1,this.d_history.length),this.d_history.push(this.d_value),this.textarea_selectionEnds.splice(this.d_history_index+1,this.textarea_selectionEnds.length),this.textarea_selectionEnds.push(this.textarea_selectionEnd),this.d_history_index=this.d_history.length-1},saveSelectionEndsHistory:function(){var d=this.$refs.vNoteTextarea&&this.$refs.vNoteTextarea.$el.querySelector("textarea");this.textarea_selectionEnd=d?d.selectionEnd:this.textarea_selectionEnd},initLanguage:function(){var d=_config.CONFIG.langList.indexOf(this.language)>=0?this.language:"zh-CN",h=this;h.$render(_config.CONFIG["help_"+d],function(i){h.d_help=i}),this.d_words=_config.CONFIG["words_"+d]},editableTextarea:function(){var d=this.$refs.vNoteTextarea.$refs.vTextarea;this.editable?d.removeAttribute("disabled"):d.setAttribute("disabled","disabled")},codeStyleChange:function(d,h){if(h=h||!1,typeof this.p_external_link.hljs_css=="function"){var i=this.p_external_link.hljs_css(d);i.length===0&&h&&(console.warn("hljs color scheme",d,"do not exist, loading default github"),i=this.p_external_link.hljs_css("github")),i.length>0?(0,_extraFunction.loadLink)(i,null,"md-code-style"):console.warn("hljs color scheme",d,"do not exist, hljs color scheme will not change")}else this.p_external_link.hljs_css!==!1&&console.error("external_link.hljs_css is not a function, if you want to disabled this error log, set external_link.hljs_css to function or false")},iRender:function(d){var h=this;this.$render(h.d_value,function(i){h.d_render=i,d||h.change&&h.change(h.d_value,h.d_render),h.s_navigation&&(0,_extraFunction.getNavigation)(h,!1),h.$emit("update:modelValue",h.d_value),h.d_value!==h.d_history[h.d_history_index]&&(window.clearTimeout(h.currentTimeout),h.currentTimeout=setTimeout(function(){h.saveHistory()},500))})},$emptyHistory:function(){this.d_history=[this.d_value],this.d_history_index=0}},watch:{d_value:function(d,h){this.saveSelectionEndsHistory(),this.iRender()},modelValue:function(d,h){d!==this.d_value&&(this.d_value=d)},subfield:function(d,h){this.s_subfield=d},d_history_index:function(){this.d_history_index>20&&(this.d_history.shift(),this.d_history_index=this.d_history_index-1),this.d_value=this.d_history[this.d_history_index]},language:function(d){this.initLanguage()},editable:function(){this.editableTextarea()},defaultOpen:function(d){var h=d;return h||(h=this.subfield?"preview":"edit"),this.s_preview_switch=h==="preview",this.s_preview_switch},codeStyle:function(d){this.codeStyleChange(d)}},components:{"v-autoTextarea":_autoTextarea2.default,"v-md-toolbar-left":_mdToolbarLeft2.default,"v-md-toolbar-right":_mdToolbarRight2.default}}},function(d,h){d.exports=!0},function(d,h){var i=d.exports={version:"2.6.12"};typeof __e=="number"&&(__e=i)},function(d,h,i){var e=i(10);d.exports=function(t){if(!e(t))throw TypeError(t+" is not an object!");return t}},function(d,h){d.exports=function(i){try{return!!i()}catch{return!0}}},function(d,h){d.exports=function(i,e){return{enumerable:!(1&i),configurable:!(2&i),writable:!(4&i),value:e}}},function(d,h){var i=0,e=Math.random();d.exports=function(t){return"Symbol(".concat(t===void 0?"":t,")_",(++i+e).toString(36))}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.default={emits:["toolbar_left_addlink","imgTouch","imgAdd","imgDel","imgAdd","imgAdd","toolbar_left_click","toolbar_left_click"],name:"s-md-toolbar-left",props:{editable:{type:Boolean,default:!0},transition:{type:Boolean,default:!0},toolbars:{type:Object,required:!0},d_words:{type:Object,required:!0},image_filter:{type:Function,default:null}},data:function(){return{img_file:[[0,null]],img_timer:null,header_timer:null,s_img_dropdown_open:!1,s_header_dropdown_open:!1,s_img_link_open:!1,trigger:null,num:0,link_text:"",link_addr:"",link_type:"link"}},methods:{$imgLinkAdd:function(){this.$emit("toolbar_left_addlink",this.link_type,this.link_text,this.link_addr),this.s_img_link_open=!1},$toggle_imgLinkAdd:function(e){var t=this;this.link_type=e,this.link_text=this.link_addr="",this.s_img_link_open=!0,this.$nextTick(function(){t.$refs.linkTextInput.focus()}),this.s_img_dropdown_open=!1},$imgFileListClick:function(e){this.$emit("imgTouch",this.img_file[e])},$changeUrl:function(e,t){this.img_file[e][0]=t},$imgFileAdd:function(e){this.img_file.push([++this.num,e]),this.$emit("imgAdd",this.num,e),this.s_img_dropdown_open=!1},$imgFilesAdd:function(e){for(var t=typeof this.image_filter=="function",n=0;n<e.length;n++)(t&&this.image_filter(e[n])===!0||!t&&e[n].type.match(/^image\//i))&&this.$imgFileAdd(e[n])},$imgAdd:function(e){this.$imgFilesAdd(e.target.files),e.target.value=""},$imgDel:function(e){this.$emit("imgDel",this.img_file[e]),this.img_file.splice(e,1),this.num--,this.s_img_dropdown_open=!1},isEqualName:function(e,t){return!(!this.img_file[t][1]||this.img_file[t][1].name!==e&&this.img_file[t][1]._name!==e)},$imgDelByFilename:function(e){for(var t=0;this.img_file.length>t;){if(this.img_file[t][1]===e||this.isEqualName(e,t))return this.$imgDel(t),!0;t+=1}return!1},$imgAddByFilename:function(e,t){for(var n=0;n<this.img_file.length;n++)if(this.img_file[n][0]===e)return!1;return this.img_file[0][0]=e,this.img_file[0][1]=t,this.img_file[0][2]=e,this.img_file.unshift(["./"+this.num,null]),this.$emit("imgAdd",this.img_file[1][0],t,!1),!0},$imgAddByUrl:function(e,t){for(var n=0;n<this.img_file.length;n++)if(this.img_file[n][0]===e)return!1;return this.img_file[0][0]=e,this.img_file[0][1]=t,this.img_file.unshift(["./"+this.num,null]),!0},$imgUpdateByFilename:function(e,t){for(var n=0;n<this.img_file.length;n++)if(this.img_file[n][0]===e||this.isEqualName(e,n))return this.img_file[n][1]=t,this.$emit("imgAdd",e,t,!1),!0;return!1},$mouseenter_img_dropdown:function(){this.editable&&(clearTimeout(this.img_timer),this.s_img_dropdown_open=!0)},$mouseleave_img_dropdown:function(){var e=this;this.img_timer=setTimeout(function(){e.s_img_dropdown_open=!1},200)},$mouseenter_header_dropdown:function(){this.editable&&(clearTimeout(this.header_timer),this.s_header_dropdown_open=!0)},$mouseleave_header_dropdown:function(){var e=this;this.header_timer=setTimeout(function(){e.s_header_dropdown_open=!1},200)},$clicks:function(e){this.editable&&this.$emit("toolbar_left_click",e)},$click_header:function(e){this.$emit("toolbar_left_click",e),this.s_header_dropdown_open=!1},handleClose:function(e){this.s_img_dropdown_open=!1}},watch:{s_img_link_open:function(e){this.$parent.$el.style.zIndex=e?1501:1500}}}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.default={emits:["toolbar_right_click"],name:"s-md-toolbar-right",props:{s_subfield:{type:Boolean,required:!0},toolbars:{type:Object,required:!0},s_preview_switch:{type:Boolean,required:!0},s_fullScreen:{type:Boolean,required:!0},s_html_code:{type:Boolean,required:!0},s_navigation:{type:Boolean,required:!0},d_words:{type:Object,required:!0}},methods:{$clicks:function(e){this.$emit("toolbar_right_click",e)}}}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.default={emits:["update:modelValue"],data:function(){var e=this;return{temp_value:e.modelValue,s_autofocus:function(){if(e.autofocus)return"autofocus"}()}},created:function(){},props:{fullHeight:{type:Boolean,default:!1},autofocus:{type:Boolean,default:!1},modelValue:{type:String,default:""},placeholder:{type:String,default:""},border:{type:Boolean,default:!1},resize:{type:Boolean,default:!1},onchange:{type:Function,default:null},fontSize:{type:String,default:"14px"},lineHeight:{type:String,default:"18px"}},methods:{change:function(e){this.onchange&&this.onchange(this.temp_value,e)}},watch:{modelValue:function(e,t){this.temp_value=e},temp_value:function(e,t){this.$emit("update:modelValue",e)}}}},function(d,h,i){i.r(h);var e=i(11),t=i.n(e);for(var n in i.d(h,"default",function(){return t.a}),e)["default"].indexOf(n)<0&&function(r){i.d(h,r,function(){return e[r]})}(n)},function(d,h,i){i.r(h);var e=i(18),t=i.n(e);for(var n in i.d(h,"default",function(){return t.a}),e)["default"].indexOf(n)<0&&function(r){i.d(h,r,function(){return e[r]})}(n)},function(d,h,i){i.r(h);var e=i(19),t=i.n(e);for(var n in i.d(h,"default",function(){return t.a}),e)["default"].indexOf(n)<0&&function(r){i.d(h,r,function(){return e[r]})}(n)},function(d,h,i){i.r(h);var e=i(20),t=i.n(e);for(var n in i.d(h,"default",function(){return t.a}),e)["default"].indexOf(n)<0&&function(r){i.d(h,r,function(){return e[r]})}(n)},function(d,h,i){h.__esModule=!0;var e=r(i(81)),t=r(i(99)),n=typeof t.default=="function"&&typeof e.default=="symbol"?function(l){return typeof l}:function(l){return l&&typeof t.default=="function"&&l.constructor===t.default&&l!==t.default.prototype?"symbol":typeof l};function r(l){return l&&l.__esModule?l:{default:l}}h.default=typeof t.default=="function"&&n(e.default)==="symbol"?function(l){return l===void 0?"undefined":n(l)}:function(l){return l&&typeof t.default=="function"&&l.constructor===t.default&&l!==t.default.prototype?"symbol":l===void 0?"undefined":n(l)}},function(d,h){var i=Math.ceil,e=Math.floor;d.exports=function(t){return isNaN(t=+t)?0:(t>0?e:i)(t)}},function(d,h){d.exports=function(i){if(i==null)throw TypeError("Can't call method on  "+i);return i}},function(d,h,i){var e=i(10);d.exports=function(t,n){if(!e(t))return t;var r,l;if(n&&typeof(r=t.toString)=="function"&&!e(l=r.call(t))||typeof(r=t.valueOf)=="function"&&!e(l=r.call(t))||!n&&typeof(r=t.toString)=="function"&&!e(l=r.call(t)))return l;throw TypeError("Can't convert object to primitive value")}},function(d,h){d.exports={}},function(d,h,i){var e=i(51),t=i(33);d.exports=Object.keys||function(n){return e(n,t)}},function(d,h,i){var e=i(32)("keys"),t=i(17);d.exports=function(n){return e[n]||(e[n]=t(n))}},function(d,h,i){var e=i(13),t=i(2),n=t["__core-js_shared__"]||(t["__core-js_shared__"]={});(d.exports=function(r,l){return n[r]||(n[r]=l!==void 0?l:{})})("versions",[]).push({version:e.version,mode:i(12)?"pure":"global",copyright:"© 2020 Denis Pushkarev (zloirock.ru)"})},function(d,h){d.exports="constructor,hasOwnProperty,isPrototypeOf,propertyIsEnumerable,toLocaleString,toString,valueOf".split(",")},function(d,h,i){var e=i(6).f,t=i(4),n=i(9)("toStringTag");d.exports=function(r,l,a){r&&!t(r=a?r:r.prototype,n)&&e(r,n,{configurable:!0,value:l})}},function(d,h,i){h.f=i(9)},function(d,h,i){var e=i(2),t=i(13),n=i(12),r=i(35),l=i(6).f;d.exports=function(a){var c=t.Symbol||(t.Symbol=n?{}:e.Symbol||{});a.charAt(0)=="_"||a in c||l(c,a,{value:r.f(a)})}},function(d,h){h.f={}.propertyIsEnumerable},function(d,h,i){var e=i(59),t=i(137);for(var n in(h=d.exports=function(r,l){return new t(l).process(r)}).FilterCSS=t,e)h[n]=e[n];typeof window<"u"&&(window.filterCSS=d.exports)},function(d,h){d.exports={indexOf:function(i,e){var t,n;if(Array.prototype.indexOf)return i.indexOf(e);for(t=0,n=i.length;t<n;t++)if(i[t]===e)return t;return-1},forEach:function(i,e,t){var n,r;if(Array.prototype.forEach)return i.forEach(e,t);for(n=0,r=i.length;n<r;n++)e.call(t,i[n],n,i)},trim:function(i){return String.prototype.trim?i.trim():i.replace(/(^\s*)|(\s*$)/g,"")},spaceIndex:function(i){var e=/\s|\n|\t/.exec(i);return e?e.index:-1}}},function(d,h){d.exports=/[!-#%-\*,-\/:;\?@\[-\]_\{\}\xA1\xA7\xAB\xB6\xB7\xBB\xBF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061E\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166D\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u2027\u2030-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4E\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDF55-\uDF59]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDF3C-\uDF3E]|\uD806[\uDC3B\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8]|\uD809[\uDC70-\uDC74]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/},function(d,h,i){function e(){this.__rules__=[],this.__cache__=null}e.prototype.__find__=function(t){for(var n=0;n<this.__rules__.length;n++)if(this.__rules__[n].name===t)return n;return-1},e.prototype.__compile__=function(){var t=this,n=[""];t.__rules__.forEach(function(r){r.enabled&&r.alt.forEach(function(l){n.indexOf(l)<0&&n.push(l)})}),t.__cache__={},n.forEach(function(r){t.__cache__[r]=[],t.__rules__.forEach(function(l){l.enabled&&(r&&l.alt.indexOf(r)<0||t.__cache__[r].push(l.fn))})})},e.prototype.at=function(t,n,r){var l=this.__find__(t),a=r||{};if(l===-1)throw new Error("Parser rule not found: "+t);this.__rules__[l].fn=n,this.__rules__[l].alt=a.alt||[],this.__cache__=null},e.prototype.before=function(t,n,r,l){var a=this.__find__(t),c=l||{};if(a===-1)throw new Error("Parser rule not found: "+t);this.__rules__.splice(a,0,{name:n,enabled:!0,fn:r,alt:c.alt||[]}),this.__cache__=null},e.prototype.after=function(t,n,r,l){var a=this.__find__(t),c=l||{};if(a===-1)throw new Error("Parser rule not found: "+t);this.__rules__.splice(a+1,0,{name:n,enabled:!0,fn:r,alt:c.alt||[]}),this.__cache__=null},e.prototype.push=function(t,n,r){var l=r||{};this.__rules__.push({name:t,enabled:!0,fn:n,alt:l.alt||[]}),this.__cache__=null},e.prototype.enable=function(t,n){Array.isArray(t)||(t=[t]);var r=[];return t.forEach(function(l){var a=this.__find__(l);if(a<0){if(n)return;throw new Error("Rules manager: invalid rule name "+l)}this.__rules__[a].enabled=!0,r.push(l)},this),this.__cache__=null,r},e.prototype.enableOnly=function(t,n){Array.isArray(t)||(t=[t]),this.__rules__.forEach(function(r){r.enabled=!1}),this.enable(t,n)},e.prototype.disable=function(t,n){Array.isArray(t)||(t=[t]);var r=[];return t.forEach(function(l){var a=this.__find__(l);if(a<0){if(n)return;throw new Error("Rules manager: invalid rule name "+l)}this.__rules__[a].enabled=!1,r.push(l)},this),this.__cache__=null,r},e.prototype.getRules=function(t){return this.__cache__===null&&this.__compile__(),this.__cache__[t]||[]},d.exports=e},function(d,h,i){function e(t,n,r){this.type=t,this.tag=n,this.attrs=null,this.map=null,this.nesting=r,this.level=0,this.children=null,this.content="",this.markup="",this.info="",this.meta=null,this.block=!1,this.hidden=!1}e.prototype.attrIndex=function(t){var n,r,l;if(!this.attrs)return-1;for(r=0,l=(n=this.attrs).length;r<l;r++)if(n[r][0]===t)return r;return-1},e.prototype.attrPush=function(t){this.attrs?this.attrs.push(t):this.attrs=[t]},e.prototype.attrSet=function(t,n){var r=this.attrIndex(t),l=[t,n];r<0?this.attrPush(l):this.attrs[r]=l},e.prototype.attrGet=function(t){var n=this.attrIndex(t),r=null;return n>=0&&(r=this.attrs[n][1]),r},e.prototype.attrJoin=function(t,n){var r=this.attrIndex(t);r<0?this.attrPush([t,n]):this.attrs[r][1]=this.attrs[r][1]+" "+n},d.exports=e},function(d,h,i){d.exports=function(e){var t=[];return t.toString=function(){return this.map(function(n){var r=function(l,a){var c=l[1]||"",s=l[3];if(!s)return c;if(a&&typeof btoa=="function"){var o=(f=s,p=btoa(unescape(encodeURIComponent(JSON.stringify(f)))),_="sourceMappingURL=data:application/json;charset=utf-8;base64,".concat(p),"/*# ".concat(_," */")),u=s.sources.map(function(m){return"/*# sourceURL=".concat(s.sourceRoot||"").concat(m," */")});return[c].concat(u).concat([o]).join(`
`)}var f,p,_;return[c].join(`
`)}(n,e);return n[2]?"@media ".concat(n[2]," {").concat(r,"}"):r}).join("")},t.i=function(n,r,l){typeof n=="string"&&(n=[[null,n,""]]);var a={};if(l)for(var c=0;c<this.length;c++){var s=this[c][0];s!=null&&(a[s]=!0)}for(var o=0;o<n.length;o++){var u=[].concat(n[o]);l&&a[u[0]]||(r&&(u[2]?u[2]="".concat(r," and ").concat(u[2]):u[2]=r),t.push(u))}},t}},function(d,h,i){function e(b,w){for(var T=[],j={},S=0;S<w.length;S++){var x=w[S],O=x[0],C={id:b+":"+S,css:x[1],media:x[2],sourceMap:x[3]};j[O]?j[O].parts.push(C):T.push(j[O]={id:O,parts:[C]})}return T}i.r(h),i.d(h,"default",function(){return f});var t=typeof document<"u";if(typeof DEBUG<"u"&&DEBUG&&!t)throw new Error("vue-style-loader cannot be used in a non-browser environment. Use { target: 'node' } in your Webpack config to indicate a server-rendering environment.");var n={},r=t&&(document.head||document.getElementsByTagName("head")[0]),l=null,a=0,c=!1,s=function(){},o=null,u=typeof navigator<"u"&&/msie [6-9]\b/.test(navigator.userAgent.toLowerCase());function f(b,w,T,j){c=T,o=j||{};var S=e(b,w);return p(S),function(x){for(var O=[],C=0;C<S.length;C++){var E=S[C];(A=n[E.id]).refs--,O.push(A)}for(x?p(S=e(b,x)):S=[],C=0;C<O.length;C++){var A;if((A=O[C]).refs===0){for(var $=0;$<A.parts.length;$++)A.parts[$]();delete n[A.id]}}}}function p(b){for(var w=0;w<b.length;w++){var T=b[w],j=n[T.id];if(j){j.refs++;for(var S=0;S<j.parts.length;S++)j.parts[S](T.parts[S]);for(;S<T.parts.length;S++)j.parts.push(m(T.parts[S]));j.parts.length>T.parts.length&&(j.parts.length=T.parts.length)}else{var x=[];for(S=0;S<T.parts.length;S++)x.push(m(T.parts[S]));n[T.id]={id:T.id,refs:1,parts:x}}}}function _(){var b=document.createElement("style");return b.type="text/css",r.appendChild(b),b}function m(b){var w,T,j=document.querySelector('style[data-vue-ssr-id~="'+b.id+'"]');if(j){if(c)return s;j.parentNode.removeChild(j)}if(u){var S=a++;j=l||(l=_()),w=y.bind(null,j,S,!1),T=y.bind(null,j,S,!0)}else j=_(),w=v.bind(null,j),T=function(){j.parentNode.removeChild(j)};return w(b),function(x){if(x){if(x.css===b.css&&x.media===b.media&&x.sourceMap===b.sourceMap)return;w(b=x)}else T()}}var g,k=(g=[],function(b,w){return g[b]=w,g.filter(Boolean).join(`
`)});function y(b,w,T,j){var S=T?"":j.css;if(b.styleSheet)b.styleSheet.cssText=k(w,S);else{var x=document.createTextNode(S),O=b.childNodes;O[w]&&b.removeChild(O[w]),O.length?b.insertBefore(x,O[w]):b.appendChild(x)}}function v(b,w){var T=w.css,j=w.media,S=w.sourceMap;if(j&&b.setAttribute("media",j),o.ssrId&&b.setAttribute("data-vue-ssr-id",w.id),S&&(T+=`
/*# sourceURL=`+S.sources[0]+" */",T+=`
/*# sourceMappingURL=data:application/json;base64,`+btoa(unescape(encodeURIComponent(JSON.stringify(S))))+" */"),b.styleSheet)b.styleSheet.cssText=T;else{for(;b.firstChild;)b.removeChild(b.firstChild);b.appendChild(document.createTextNode(T))}}},function(d,h,i){var e=i(12),t=i(46),n=i(49),r=i(5),l=i(29),a=i(87),c=i(34),s=i(94),o=i(9)("iterator"),u=!([].keys&&"next"in[].keys()),f=function(){return this};d.exports=function(p,_,m,g,k,y,v){a(m,_,g);var b,w,T,j=function(F){if(!u&&F in C)return C[F];switch(F){case"keys":case"values":return function(){return new m(this,F)}}return function(){return new m(this,F)}},S=_+" Iterator",x=k=="values",O=!1,C=p.prototype,E=C[o]||C["@@iterator"]||k&&C[k],A=E||j(k),$=k?x?j("entries"):A:void 0,N=_=="Array"&&C.entries||E;if(N&&(T=s(N.call(new p)))!==Object.prototype&&T.next&&(c(T,S,!0),e||typeof T[o]=="function"||r(T,o,f)),x&&E&&E.name!=="values"&&(O=!0,A=function(){return E.call(this)}),e&&!v||!u&&!O&&C[o]||r(C,o,A),l[_]=A,l[S]=f,k)if(b={values:x?A:j("values"),keys:y?A:j("keys"),entries:$},v)for(w in b)w in C||n(C,w,b[w]);else t(t.P+t.F*(u||O),_,b);return b}},function(d,h,i){var e=i(2),t=i(13),n=i(85),r=i(5),l=i(4),a=function(c,s,o){var u,f,p,_=c&a.F,m=c&a.G,g=c&a.S,k=c&a.P,y=c&a.B,v=c&a.W,b=m?t:t[s]||(t[s]={}),w=b.prototype,T=m?e:g?e[s]:(e[s]||{}).prototype;for(u in m&&(o=s),o)(f=!_&&T&&T[u]!==void 0)&&l(b,u)||(p=f?T[u]:o[u],b[u]=m&&typeof T[u]!="function"?o[u]:y&&f?n(p,e):v&&T[u]==p?function(j){var S=function(x,O,C){if(this instanceof j){switch(arguments.length){case 0:return new j;case 1:return new j(x);case 2:return new j(x,O)}return new j(x,O,C)}return j.apply(this,arguments)};return S.prototype=j.prototype,S}(p):k&&typeof p=="function"?n(Function.call,p):p,k&&((b.virtual||(b.virtual={}))[u]=p,c&a.R&&w&&!w[u]&&r(w,u,p)))};a.F=1,a.G=2,a.S=4,a.P=8,a.B=16,a.W=32,a.U=64,a.R=128,d.exports=a},function(d,h,i){d.exports=!i(7)&&!i(15)(function(){return Object.defineProperty(i(48)("div"),"a",{get:function(){return 7}}).a!=7})},function(d,h,i){var e=i(10),t=i(2).document,n=e(t)&&e(t.createElement);d.exports=function(r){return n?t.createElement(r):{}}},function(d,h,i){d.exports=i(5)},function(d,h,i){var e=i(14),t=i(88),n=i(33),r=i(31)("IE_PROTO"),l=function(){},a=function(){var c,s=i(48)("iframe"),o=n.length;for(s.style.display="none",i(93).appendChild(s),s.src="javascript:",(c=s.contentWindow.document).open(),c.write("<script>document.F=Object<\/script>"),c.close(),a=c.F;o--;)delete a.prototype[n[o]];return a()};d.exports=Object.create||function(c,s){var o;return c!==null?(l.prototype=e(c),o=new l,l.prototype=null,o[r]=c):o=a(),s===void 0?o:t(o,s)}},function(d,h,i){var e=i(4),t=i(8),n=i(90)(!1),r=i(31)("IE_PROTO");d.exports=function(l,a){var c,s=t(l),o=0,u=[];for(c in s)c!=r&&e(s,c)&&u.push(c);for(;a.length>o;)e(s,c=a[o++])&&(~n(u,c)||u.push(c));return u}},function(d,h){var i={}.toString;d.exports=function(e){return i.call(e).slice(8,-1)}},function(d,h,i){var e=i(27);d.exports=function(t){return Object(e(t))}},function(d,h){h.f=Object.getOwnPropertySymbols},function(d,h,i){var e=i(51),t=i(33).concat("length","prototype");h.f=Object.getOwnPropertyNames||function(n){return e(n,t)}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.default={"1c":"1c",abnf:"abnf",accesslog:"accesslog",actionscript:"actionscript",as:"actionscript",ada:"ada",apache:"apache",apacheconf:"apache",applescript:"applescript",osascript:"applescript",arduino:"arduino",armasm:"armasm",arm:"armasm",asciidoc:"asciidoc",adoc:"asciidoc",aspectj:"aspectj",autohotkey:"autohotkey",ahk:"autohotkey",autoit:"autoit",avrasm:"avrasm",awk:"awk",axapta:"axapta",bash:"bash",sh:"bash",zsh:"bash",basic:"basic",bnf:"bnf",brainfuck:"brainfuck",bf:"brainfuck",cal:"cal",capnproto:"capnproto",capnp:"capnproto",ceylon:"ceylon",clean:"clean",icl:"clean",dcl:"clean","clojure-repl":"clojure-repl",clojure:"clojure",clj:"clojure",cmake:"cmake","cmake.in":"cmake",coffeescript:"coffeescript",coffee:"coffeescript",cson:"coffeescript",iced:"coffeescript",coq:"coq",cos:"cos",cls:"cos",cpp:"cpp",c:"cpp",cc:"cpp",h:"cpp","c++":"cpp","h++":"cpp",hpp:"cpp",crmsh:"crmsh",crm:"crmsh",pcmk:"crmsh",crystal:"crystal",cr:"crystal",cs:"cs",csharp:"cs",csp:"csp",css:"css",d:"d",dart:"dart",delphi:"delphi",dpr:"delphi",dfm:"delphi",pas:"delphi",pascal:"delphi",freepascal:"delphi",lazarus:"delphi",lpr:"delphi",lfm:"delphi",diff:"diff",patch:"diff",django:"django",jinja:"django",dns:"dns",bind:"dns",zone:"dns",dockerfile:"dockerfile",docker:"dockerfile",dos:"dos",bat:"dos",cmd:"dos",dsconfig:"dsconfig",dts:"dts",dust:"dust",dst:"dust",ebnf:"ebnf",elixir:"elixir",elm:"elm",erb:"erb","erlang-repl":"erlang-repl",erlang:"erlang",erl:"erlang",excel:"excel",xlsx:"excel",xls:"excel",fix:"fix",flix:"flix",fortran:"fortran",f90:"fortran",f95:"fortran",fsharp:"fsharp",fs:"fsharp",gams:"gams",gms:"gams",gauss:"gauss",gss:"gauss",gcode:"gcode",nc:"gcode",gherkin:"gherkin",feature:"gherkin",glsl:"glsl",go:"go",golang:"go",golo:"golo",gradle:"gradle",groovy:"groovy",haml:"haml",handlebars:"handlebars",hbs:"handlebars","html.hbs":"handlebars","html.handlebars":"handlebars",haskell:"haskell",hs:"haskell",haxe:"haxe",hx:"haxe",hsp:"hsp",htmlbars:"htmlbars",http:"http",https:"http",hy:"hy",hylang:"hy",inform7:"inform7",i7:"inform7",ini:"ini",toml:"ini",irpf90:"irpf90",java:"java",jsp:"java",javascript:"javascript",js:"javascript",jsx:"javascript","jboss-cli":"jboss-cli","wildfly-cli":"jboss-cli",json:"json","julia-repl":"julia-repl",julia:"julia",kotlin:"kotlin",lasso:"lasso",ls:"livescript",lassoscript:"lasso",ldif:"ldif",leaf:"leaf",less:"less",lisp:"lisp",livecodeserver:"livecodeserver",livescript:"livescript",llvm:"llvm",lsl:"lsl",lua:"lua",makefile:"makefile",mk:"makefile",mak:"makefile",markdown:"markdown",md:"markdown",mkdown:"markdown",mkd:"markdown",mathematica:"mathematica",mma:"mathematica",matlab:"matlab",maxima:"maxima",mel:"mel",mercury:"mercury",m:"mercury",moo:"mercury",mipsasm:"mipsasm",mips:"mipsasm",mizar:"mizar",mojolicious:"mojolicious",monkey:"monkey",moonscript:"moonscript",moon:"moonscript",n1ql:"n1ql",nginx:"nginx",nginxconf:"nginx",nimrod:"nimrod",nim:"nimrod",nix:"nix",nixos:"nix",nsis:"nsis",objectivec:"objectivec",mm:"objectivec",objc:"objectivec","obj-c":"objectivec",ocaml:"ocaml",ml:"sml",openscad:"openscad",scad:"openscad",oxygene:"oxygene",parser3:"parser3",perl:"perl",pl:"perl",pm:"perl",pf:"pf","pf.conf":"pf",php:"php",php3:"php",php4:"php",php5:"php",php6:"php",pony:"pony",powershell:"powershell",ps:"powershell",processing:"processing",profile:"profile",prolog:"prolog",protobuf:"protobuf",puppet:"puppet",pp:"puppet",purebasic:"purebasic",pb:"purebasic",pbi:"purebasic",python:"python",py:"python",gyp:"python",q:"q",k:"q",kdb:"q",qml:"qml",qt:"qml",r:"r",rib:"rib",roboconf:"roboconf",graph:"roboconf",instances:"roboconf",routeros:"routeros",mikrotik:"routeros",rsl:"rsl",ruby:"ruby",rb:"ruby",gemspec:"ruby",podspec:"ruby",thor:"ruby",irb:"ruby",ruleslanguage:"ruleslanguage",rust:"rust",rs:"rust",scala:"scala",scheme:"scheme",scilab:"scilab",sci:"scilab",scss:"scss",shell:"shell",console:"shell",smali:"smali",smalltalk:"smalltalk",st:"smalltalk",sml:"sml",sqf:"sqf",sql:"sql",stan:"stan",stata:"stata",do:"stata",ado:"stata",step21:"step21",p21:"step21",step:"step21",stp:"step21",stylus:"stylus",styl:"stylus",subunit:"subunit",swift:"swift",taggerscript:"taggerscript",tap:"tap",tcl:"tcl",tk:"tcl",tex:"tex",thrift:"thrift",tp:"tp",twig:"twig",craftcms:"twig",typescript:"typescript",ts:"typescript",vala:"vala",vbnet:"vbnet",vb:"vbnet","vbscript-html":"vbscript-html",vbscript:"vbscript",vbs:"vbscript",verilog:"verilog",v:"verilog",sv:"verilog",svh:"verilog",vhdl:"vhdl",vim:"vim",x86asm:"x86asm",xl:"xl",tao:"xl",xml:"xml",html:"xml",xhtml:"xml",rss:"xml",atom:"xml",xjb:"xml",xsd:"xml",xsl:"xml",plist:"xml",xquery:"xquery",xpath:"xquery",xq:"xquery",yaml:"yaml",yml:"yaml",YAML:"yaml",zephir:"zephir",zep:"zephir"}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.loadScript=function(a,c){typeof c!="function"&&(c=function(){});var s=document.querySelectorAll("script[src='"+a+"']");if(s.length>0)return s[0].addEventListener("load",function(){c()}),void c();var o=document.createElement("script"),u=document.getElementsByTagName("head")[0];o.type="text/javascript",o.charset="UTF-8",o.src=a,o.addEventListener?o.addEventListener("load",function(){c()},!1):o.attachEvent&&o.attachEvent("onreadystatechange",function(){window.event.srcElement.readyState==="loaded"&&c()}),u.appendChild(o)},h.loadLink=function(a,c,s){if(typeof c!="function"&&(c=function(){}),document.querySelectorAll("link[href='"+a+"']").length>0)return void c();if(s){var o=document.querySelectorAll("link#"+s);if(o.length)return void(o[0].href=a)}var u=document.createElement("link"),f=document.getElementsByTagName("head")[0];u.rel="stylesheet",u.href=a,s&&(u.id=s),u.addEventListener?u.addEventListener("load",function(){c()},!1):u.attachEvent&&u.attachEvent("onreadystatechange",function(){window.event.srcElement.readyState==="loaded"&&c()}),f.appendChild(u)},h.insertTextAtCaret=function(a,c,s){var o=c.prefix,u=c.subfix,f=c.str;if(c.type,a.focus(),l(a)){var p=a.selectionStart,_=a.selectionEnd,m=a.value;p===_?(a.value=m.substring(0,p)+o+f+u+m.substring(_,m.length),a.selectionStart=p+o.length,a.selectionEnd=p+(f.length+o.length)):m.substring(p-o.length,p)===o&&m.substring(_,_+u.length)===u&&function(g,k,y,v,b){return!(g==="*"&&k==="*"&&y.substring(v-2,v-1)==="*"&&y.substring(b+1,b+2)==="*")}(o,u,m,p,_)?(a.value=m.substring(0,p-o.length)+m.substring(p,_)+m.substring(_+u.length,m.length),a.selectionStart=p-o.length,a.selectionEnd=_-o.length):(a.value=m.substring(0,p)+o+m.substring(p,_)+u+m.substring(_,m.length),a.selectionStart=p+o.length,a.selectionEnd=p+(_-p+o.length))}else alert("Error: Browser version is too low");s.d_value=a.value,a.focus()};var e="```",t="\n```\n",n="language";h.insertCodeBlock=function(a){var c=a.getTextareaDom();if(l(c)){var s=n,o=c.selectionStart,u=c.selectionEnd,f=c.value;o===u?r(s,"",c):function(p){var _=p.selectionStart,m=p.selectionEnd,g=p.value,k=e,y=t;return g.substring(_-1,_)===`
`?k+=`
`:y=`
`+y,g.substring(_-k.length,_)===k&&g.substring(m,m+y.length)===y}(c)?function(p){var _=e,m=t,g=n,k=p.selectionStart,y=p.selectionEnd,v=p.value,b=v.substring(k,y);if(v.substring(k-1,k)===`
`)_+=`
`;else if(_+g+(m=`
`+m)===v.substring(k-_.length,y+m.length)){var w=v.substring(0,k-_.length);return w+=v.substring(y+m.length,v.length),p.value=w,p.selectionStart=k-_.length,void(p.selectionEnd=p.selectionStart)}var T=v.substring(0,k-_.length);T+=b,T+=v.substring(y+m.length,v.length),p.value=T,p.selectionStart=k-_.length,p.selectionEnd=p.selectionStart+b.length}(c):r("",f.substring(o,u),c),a.d_value=c.value,c.focus()}else alert("Error: Browser version is too low")};function r(a,c,s){var o=e,u=t,f=s.selectionStart,p=s.selectionEnd,_=s.value,m=_.substring(0,f);m+=o+a+`
`,m+=c,m+=u,m+=_.substring(p,_.length),s.value=m,s.selectionStart=f+o.length+(a?0:1),s.selectionEnd=s.selectionStart+a.length+c.length}function l(a){return typeof a.selectionStart=="number"&&typeof a.selectionEnd=="number"}h.insertOl=function(a){var c=a.getTextareaDom();if(l(c)){var s=c.selectionStart,o=c.selectionEnd,u=c.value;if(s===o)c.value=u.substring(0,s)+"1. "+u.substring(o,u.length),c.selectionEnd=c.selectionStart=s+3;else{for(var f=s;f>0&&u.substring(f-1,f)!==`
`;)f--;for(var p=u.substring(f,o),_=p.split(`
`),m=0;m<_.length;m++)_[m]=m+1+". "+_[m];var g=_.join(`
`);c.value=u.substring(0,f)+g+u.substring(o,u.length),c.selectionStart=f,c.selectionEnd=o+g.length-p.length}}else alert("Error: Browser version is too low");a.d_value=c.value,c.focus()},h.removeLine=function(a){var c=a.getTextareaDom();if(l(c)){for(var s=c.selectionStart,o=c.selectionEnd,u=c.value,f=s;f>0&&u.substring(f-1,f)!==`
`;)f--;for(var p=o;p<u.length&&u.substring(p,p+1)!==`
`;)p++;p<u.length&&p++,c.value=u.substring(0,f)+u.substring(p,u.length),c.selectionEnd=c.selectionStart=f===0?0:f-1}else alert("Error: Browser version is too low");a.d_value=c.value,c.focus()},h.insertUl=function(a){var c=a.getTextareaDom();if(l(c)){var s=c.selectionStart,o=c.selectionEnd,u=c.value;if(s===o)c.value=u.substring(0,s)+"- "+u.substring(o,u.length),c.selectionEnd=c.selectionStart=s+2;else{for(var f=s;f>0&&u.substring(f-1,f)!==`
`;)f--;var p=u.substring(f,o),_=p.replace(/\n/g,`
- `);_="- "+_,c.value=u.substring(0,f)+_+u.substring(o,u.length),c.selectionStart=f,c.selectionEnd=o+_.length-p.length}}else alert("Error: Browser version is too low");a.d_value=c.value,c.focus()},h.insertTab=function(a,c){c=c?new Array(c).fill(" ").join(""):"	";var s=a.getTextareaDom();if(l(s)){var o=s.selectionStart,u=s.selectionEnd,f=s.value,p=f.substring(0,o).split(`
`).pop();if(p.match(/^\s*[0-9]+\.\s+\S*/)){var _=p.replace(/(\d+)/,1);s.value=f.substring(0,o-_.length)+c+_+f.substring(u,f.length)}else p.match(/^\s*-\s+\S*/)?s.value=f.substring(0,o-p.length)+c+p+f.substring(u,f.length):s.value=f.substring(0,o)+c+f.substring(u,f.length);s.selectionStart=s.selectionEnd=o+c.length}else alert("Error: Browser version is too low");a.d_value=s.value,s.focus()},h.unInsertTab=function(a,c){var s=new RegExp(c?"\\s{"+c+"}":"	");console.log("regTab:",s);var o=a.getTextareaDom();if(l(o)){var u=o.selectionStart,f=o.selectionEnd,p=o.value,_=p.substring(0,u).split(`
`).pop();_.search(s)>=0&&(o.value=p.substring(0,u-_.length)+_.replace(s,"")+p.substring(f,p.length),o.selectionStart=o.selectionEnd=u-(c||1))}else alert("Error: Browser version is too low");a.d_value=o.value,o.focus()},h.insertEnter=function(a,c){var s=a.getTextareaDom();if(l(s)){var o=s.selectionStart,u=s.selectionEnd,f=s.value,p=f.substring(0,o).split(`
`).pop(),_=p.match(/^\s*(?:[0-9]+\.|-)\s+\S+/);if(_){c.preventDefault();var m=_.shift().match(/^\s*(?:[0-9]+\.|-)\s/).shift();if(m.search(/-/)>=0)s.value=f.substring(0,o)+`
`+m+f.substring(u,f.length),s.selectionStart=s.selectionEnd=o+m.length+1;else{var g=m.replace(/(\d+)/,parseInt(m)+1);s.value=f.substring(0,o)+`
`+g+f.substring(u,f.length),s.selectionStart=s.selectionEnd=o+g.length+1}}else{var k=p.match(/^\s*(?:[0-9]+\.|-)\s+$/);if(k){c.preventDefault();var y=k.shift().length;s.value=f.substring(0,o-y)+`
`+f.substring(u,f.length),s.selectionStart=s.selectionEnd=o-y}}}else alert("Error: Browser version is too low");a.d_value=s.value,s.focus()},h.getNavigation=function(a,c){var s=void 0;(s=a.$refs.navigationContent).innerHTML=a.d_render;var o=s.children;if(o.length)for(var u=0;u<o.length;u++)f(o[u],u);function f(p,_,m){/^H[1-6]{1}$/.exec(p.tagName)?p.onclick=function(){var g=a.$refs.vShowContent,k=a.$refs.vNoteEdit;a.s_subfield?a.s_preview_switch&&(k.scrollTop=g.children[_].offsetTop*(k.scrollHeight-k.offsetHeight)/(g.scrollHeight-g.offsetHeight)):a.s_preview_switch&&(g.scrollTop=g.children[_].offsetTop)}:p.style.display="none"}},h.scrollLink=function(a,c){var s=a.srcElement?a.srcElement:a.target,o=s.scrollTop/(s.scrollHeight-s.offsetHeight);c.edit_scroll_height>=0&&s.scrollHeight!==c.edit_scroll_height&&s.scrollHeight-s.offsetHeight-s.scrollTop<=30&&(c.$refs.vNoteEdit.scrollTop=s.scrollHeight-s.offsetHeight,o=1),c.edit_scroll_height=s.scrollHeight,c.$refs.vShowContent.scrollHeight>c.$refs.vShowContent.offsetHeight&&(c.$refs.vShowContent.scrollTop=(c.$refs.vShowContent.scrollHeight-c.$refs.vShowContent.offsetHeight)*o)},h.fullscreenchange=function(a){a.$el.addEventListener("fullscreenchange",function(c){a.$toolbar_right_read_change_status()},!1),a.$el.addEventListener("mozfullscreenchange",function(c){a.$toolbar_right_read_change_status()},!1),a.$el.addEventListener("webkitfullscreenchange",function(c){a.$toolbar_right_read_change_status()},!1),a.$el.addEventListener("msfullscreenchange",function(c){a.$toolbar_right_read_change_status()},!1)},h.windowResize=function(a){function c(){a.$el.clientWidth>768?a.s_subfield=a.subfield:a.s_subfield=!1}c(),window.addEventListener("resize",c)},h.ImagePreviewListener=function(a){a.$refs.vShowContent.addEventListener("click",function(c){var s=(c=c||window.event).srcElement?c.srcElement:c.target;s.tagName==="IMG"&&(a.imageClick!=null?a.imageClick(s):a.d_preview_imgsrc=s.src)})}},function(d,h,i){var e=i(38).FilterCSS,t=i(38).getDefaultWhiteList,n=i(39);function r(){return{a:["target","href","title"],abbr:["title"],address:[],area:["shape","coords","href","alt"],article:[],aside:[],audio:["autoplay","controls","crossorigin","loop","muted","preload","src"],b:[],bdi:["dir"],bdo:["dir"],big:[],blockquote:["cite"],br:[],caption:[],center:[],cite:[],code:[],col:["align","valign","span","width"],colgroup:["align","valign","span","width"],dd:[],del:["datetime"],details:["open"],div:[],dl:[],dt:[],em:[],figcaption:[],figure:[],font:["color","size","face"],footer:[],h1:[],h2:[],h3:[],h4:[],h5:[],h6:[],header:[],hr:[],i:[],img:["src","alt","title","width","height","loading"],ins:["datetime"],kbd:[],li:[],mark:[],nav:[],ol:[],p:[],pre:[],s:[],section:[],small:[],span:[],sub:[],summary:[],sup:[],strong:[],strike:[],table:["width","border","align","valign"],tbody:["align","valign"],td:["width","rowspan","colspan","align","valign"],tfoot:["align","valign"],th:["width","rowspan","colspan","align","valign"],thead:["align","valign"],tr:["rowspan","align","valign"],tt:[],u:[],ul:[],video:["autoplay","controls","crossorigin","loop","muted","playsinline","poster","preload","src","height","width"]}}var l=new e;function a(x){return x.replace(c,"&lt;").replace(s,"&gt;")}var c=/</g,s=/>/g,o=/"/g,u=/&quot;/g,f=/&#([a-zA-Z0-9]*);?/gim,p=/&colon;?/gim,_=/&newline;?/gim,m=/((j\s*a\s*v\s*a|v\s*b|l\s*i\s*v\s*e)\s*s\s*c\s*r\s*i\s*p\s*t\s*|m\s*o\s*c\s*h\s*a):/gi,g=/e\s*x\s*p\s*r\s*e\s*s\s*s\s*i\s*o\s*n\s*\(.*/gi,k=/u\s*r\s*l\s*\(.*/gi;function y(x){return x.replace(o,"&quot;")}function v(x){return x.replace(u,'"')}function b(x){return x.replace(f,function(O,C){return C[0]==="x"||C[0]==="X"?String.fromCharCode(parseInt(C.substr(1),16)):String.fromCharCode(parseInt(C,10))})}function w(x){return x.replace(p,":").replace(_," ")}function T(x){for(var O="",C=0,E=x.length;C<E;C++)O+=x.charCodeAt(C)<32?" ":x.charAt(C);return n.trim(O)}function j(x){return x=T(x=w(x=b(x=v(x))))}function S(x){return x=a(x=y(x))}h.whiteList={a:["target","href","title"],abbr:["title"],address:[],area:["shape","coords","href","alt"],article:[],aside:[],audio:["autoplay","controls","crossorigin","loop","muted","preload","src"],b:[],bdi:["dir"],bdo:["dir"],big:[],blockquote:["cite"],br:[],caption:[],center:[],cite:[],code:[],col:["align","valign","span","width"],colgroup:["align","valign","span","width"],dd:[],del:["datetime"],details:["open"],div:[],dl:[],dt:[],em:[],figcaption:[],figure:[],font:["color","size","face"],footer:[],h1:[],h2:[],h3:[],h4:[],h5:[],h6:[],header:[],hr:[],i:[],img:["src","alt","title","width","height","loading"],ins:["datetime"],kbd:[],li:[],mark:[],nav:[],ol:[],p:[],pre:[],s:[],section:[],small:[],span:[],sub:[],summary:[],sup:[],strong:[],strike:[],table:["width","border","align","valign"],tbody:["align","valign"],td:["width","rowspan","colspan","align","valign"],tfoot:["align","valign"],th:["width","rowspan","colspan","align","valign"],thead:["align","valign"],tr:["rowspan","align","valign"],tt:[],u:[],ul:[],video:["autoplay","controls","crossorigin","loop","muted","playsinline","poster","preload","src","height","width"]},h.getDefaultWhiteList=r,h.onTag=function(x,O,C){},h.onIgnoreTag=function(x,O,C){},h.onTagAttr=function(x,O,C){},h.onIgnoreTagAttr=function(x,O,C){},h.safeAttrValue=function(x,O,C,E){if(C=j(C),O==="href"||O==="src"){if((C=n.trim(C))==="#")return"#";if(C.substr(0,7)!=="http://"&&C.substr(0,8)!=="https://"&&C.substr(0,7)!=="mailto:"&&C.substr(0,4)!=="tel:"&&C.substr(0,11)!=="data:image/"&&C.substr(0,6)!=="ftp://"&&C.substr(0,2)!=="./"&&C.substr(0,3)!=="../"&&C[0]!=="#"&&C[0]!=="/")return""}else if(O==="background"){if(m.lastIndex=0,m.test(C))return""}else if(O==="style"){if(g.lastIndex=0,g.test(C)||(k.lastIndex=0,k.test(C)&&(m.lastIndex=0,m.test(C))))return"";E!==!1&&(C=(E=E||l).process(C))}return C=S(C)},h.escapeHtml=a,h.escapeQuote=y,h.unescapeQuote=v,h.escapeHtmlEntities=b,h.escapeDangerHtml5Entities=w,h.clearNonPrintableCharacter=T,h.friendlyAttrValue=j,h.escapeAttrValue=S,h.onIgnoreTagStripAll=function(){return""},h.StripTagBody=function(x,O){typeof O!="function"&&(O=function(){});var C=!Array.isArray(x),E=[],A=!1;return{onIgnoreTag:function($,N,F){if(function(R){return!!C||n.indexOf(x,R)!==-1}($)){if(F.isClosing){var V="[/removed]",W=F.position+V.length;return E.push([A!==!1?A:F.position,W]),A=!1,V}return A||(A=F.position),"[removed]"}return O($,N,F)},remove:function($){var N="",F=0;return n.forEach(E,function(V){N+=$.slice(F,V[0]),F=V[1]}),N+=$.slice(F)}}},h.stripCommentTag=function(x){for(var O="",C=0;C<x.length;){var E=x.indexOf("<!--",C);if(E===-1){O+=x.slice(C);break}O+=x.slice(C,E);var A=x.indexOf("-->",E);if(A===-1)break;C=A+3}return O},h.stripBlankChar=function(x){var O=x.split("");return(O=O.filter(function(C){var E=C.charCodeAt(0);return E!==127&&(!(E<=31)||E===10||E===13)})).join("")},h.attributeWrapSign='"',h.cssFilter=l,h.getDefaultCSSWhiteList=t},function(d,h){function i(){var t={"align-content":!1,"align-items":!1,"align-self":!1,"alignment-adjust":!1,"alignment-baseline":!1,all:!1,"anchor-point":!1,animation:!1,"animation-delay":!1,"animation-direction":!1,"animation-duration":!1,"animation-fill-mode":!1,"animation-iteration-count":!1,"animation-name":!1,"animation-play-state":!1,"animation-timing-function":!1,azimuth:!1,"backface-visibility":!1,background:!0,"background-attachment":!0,"background-clip":!0,"background-color":!0,"background-image":!0,"background-origin":!0,"background-position":!0,"background-repeat":!0,"background-size":!0,"baseline-shift":!1,binding:!1,bleed:!1,"bookmark-label":!1,"bookmark-level":!1,"bookmark-state":!1,border:!0,"border-bottom":!0,"border-bottom-color":!0,"border-bottom-left-radius":!0,"border-bottom-right-radius":!0,"border-bottom-style":!0,"border-bottom-width":!0,"border-collapse":!0,"border-color":!0,"border-image":!0,"border-image-outset":!0,"border-image-repeat":!0,"border-image-slice":!0,"border-image-source":!0,"border-image-width":!0,"border-left":!0,"border-left-color":!0,"border-left-style":!0,"border-left-width":!0,"border-radius":!0,"border-right":!0,"border-right-color":!0,"border-right-style":!0,"border-right-width":!0,"border-spacing":!0,"border-style":!0,"border-top":!0,"border-top-color":!0,"border-top-left-radius":!0,"border-top-right-radius":!0,"border-top-style":!0,"border-top-width":!0,"border-width":!0,bottom:!1,"box-decoration-break":!0,"box-shadow":!0,"box-sizing":!0,"box-snap":!0,"box-suppress":!0,"break-after":!0,"break-before":!0,"break-inside":!0,"caption-side":!1,chains:!1,clear:!0,clip:!1,"clip-path":!1,"clip-rule":!1,color:!0,"color-interpolation-filters":!0,"column-count":!1,"column-fill":!1,"column-gap":!1,"column-rule":!1,"column-rule-color":!1,"column-rule-style":!1,"column-rule-width":!1,"column-span":!1,"column-width":!1,columns:!1,contain:!1,content:!1,"counter-increment":!1,"counter-reset":!1,"counter-set":!1,crop:!1,cue:!1,"cue-after":!1,"cue-before":!1,cursor:!1,direction:!1,display:!0,"display-inside":!0,"display-list":!0,"display-outside":!0,"dominant-baseline":!1,elevation:!1,"empty-cells":!1,filter:!1,flex:!1,"flex-basis":!1,"flex-direction":!1,"flex-flow":!1,"flex-grow":!1,"flex-shrink":!1,"flex-wrap":!1,float:!1,"float-offset":!1,"flood-color":!1,"flood-opacity":!1,"flow-from":!1,"flow-into":!1,font:!0,"font-family":!0,"font-feature-settings":!0,"font-kerning":!0,"font-language-override":!0,"font-size":!0,"font-size-adjust":!0,"font-stretch":!0,"font-style":!0,"font-synthesis":!0,"font-variant":!0,"font-variant-alternates":!0,"font-variant-caps":!0,"font-variant-east-asian":!0,"font-variant-ligatures":!0,"font-variant-numeric":!0,"font-variant-position":!0,"font-weight":!0,grid:!1,"grid-area":!1,"grid-auto-columns":!1,"grid-auto-flow":!1,"grid-auto-rows":!1,"grid-column":!1,"grid-column-end":!1,"grid-column-start":!1,"grid-row":!1,"grid-row-end":!1,"grid-row-start":!1,"grid-template":!1,"grid-template-areas":!1,"grid-template-columns":!1,"grid-template-rows":!1,"hanging-punctuation":!1,height:!0,hyphens:!1,icon:!1,"image-orientation":!1,"image-resolution":!1,"ime-mode":!1,"initial-letters":!1,"inline-box-align":!1,"justify-content":!1,"justify-items":!1,"justify-self":!1,left:!1,"letter-spacing":!0,"lighting-color":!0,"line-box-contain":!1,"line-break":!1,"line-grid":!1,"line-height":!1,"line-snap":!1,"line-stacking":!1,"line-stacking-ruby":!1,"line-stacking-shift":!1,"line-stacking-strategy":!1,"list-style":!0,"list-style-image":!0,"list-style-position":!0,"list-style-type":!0,margin:!0,"margin-bottom":!0,"margin-left":!0,"margin-right":!0,"margin-top":!0,"marker-offset":!1,"marker-side":!1,marks:!1,mask:!1,"mask-box":!1,"mask-box-outset":!1,"mask-box-repeat":!1,"mask-box-slice":!1,"mask-box-source":!1,"mask-box-width":!1,"mask-clip":!1,"mask-image":!1,"mask-origin":!1,"mask-position":!1,"mask-repeat":!1,"mask-size":!1,"mask-source-type":!1,"mask-type":!1,"max-height":!0,"max-lines":!1,"max-width":!0,"min-height":!0,"min-width":!0,"move-to":!1,"nav-down":!1,"nav-index":!1,"nav-left":!1,"nav-right":!1,"nav-up":!1,"object-fit":!1,"object-position":!1,opacity:!1,order:!1,orphans:!1,outline:!1,"outline-color":!1,"outline-offset":!1,"outline-style":!1,"outline-width":!1,overflow:!1,"overflow-wrap":!1,"overflow-x":!1,"overflow-y":!1,padding:!0,"padding-bottom":!0,"padding-left":!0,"padding-right":!0,"padding-top":!0,page:!1,"page-break-after":!1,"page-break-before":!1,"page-break-inside":!1,"page-policy":!1,pause:!1,"pause-after":!1,"pause-before":!1,perspective:!1,"perspective-origin":!1,pitch:!1,"pitch-range":!1,"play-during":!1,position:!1,"presentation-level":!1,quotes:!1,"region-fragment":!1,resize:!1,rest:!1,"rest-after":!1,"rest-before":!1,richness:!1,right:!1,rotation:!1,"rotation-point":!1,"ruby-align":!1,"ruby-merge":!1,"ruby-position":!1,"shape-image-threshold":!1,"shape-outside":!1,"shape-margin":!1,size:!1,speak:!1,"speak-as":!1,"speak-header":!1,"speak-numeral":!1,"speak-punctuation":!1,"speech-rate":!1,stress:!1,"string-set":!1,"tab-size":!1,"table-layout":!1,"text-align":!0,"text-align-last":!0,"text-combine-upright":!0,"text-decoration":!0,"text-decoration-color":!0,"text-decoration-line":!0,"text-decoration-skip":!0,"text-decoration-style":!0,"text-emphasis":!0,"text-emphasis-color":!0,"text-emphasis-position":!0,"text-emphasis-style":!0,"text-height":!0,"text-indent":!0,"text-justify":!0,"text-orientation":!0,"text-overflow":!0,"text-shadow":!0,"text-space-collapse":!0,"text-transform":!0,"text-underline-position":!0,"text-wrap":!0,top:!1,transform:!1,"transform-origin":!1,"transform-style":!1,transition:!1,"transition-delay":!1,"transition-duration":!1,"transition-property":!1,"transition-timing-function":!1,"unicode-bidi":!1,"vertical-align":!1,visibility:!1,"voice-balance":!1,"voice-duration":!1,"voice-family":!1,"voice-pitch":!1,"voice-range":!1,"voice-rate":!1,"voice-stress":!1,"voice-volume":!1,volume:!1,"white-space":!1,widows:!1,width:!0,"will-change":!1,"word-break":!0,"word-spacing":!0,"word-wrap":!0,"wrap-flow":!1,"wrap-through":!1,"writing-mode":!1,"z-index":!1};return t}var e=/javascript\s*\:/gim;h.whiteList=i(),h.getDefaultWhiteList=i,h.onAttr=function(t,n,r){},h.onIgnoreAttr=function(t,n,r){},h.safeAttrValue=function(t,n){return e.test(n)?"":n}},function(d,h){d.exports={indexOf:function(i,e){var t,n;if(Array.prototype.indexOf)return i.indexOf(e);for(t=0,n=i.length;t<n;t++)if(i[t]===e)return t;return-1},forEach:function(i,e,t){var n,r;if(Array.prototype.forEach)return i.forEach(e,t);for(n=0,r=i.length;n<r;n++)e.call(t,i[n],n,i)},trim:function(i){return String.prototype.trim?i.trim():i.replace(/(^\s*)|(\s*$)/g,"")},trimRight:function(i){return String.prototype.trimRight?i.trimRight():i.replace(/(\s*$)/g,"")}}},function(d,h,i){var e=i(39);function t(o){var u,f=e.spaceIndex(o);return u=f===-1?o.slice(1,-1):o.slice(1,f+1),(u=e.trim(u).toLowerCase()).slice(0,1)==="/"&&(u=u.slice(1)),u.slice(-1)==="/"&&(u=u.slice(0,-1)),u}function n(o){return o.slice(0,2)==="</"}var r=/[^a-zA-Z0-9\\_:.-]/gim;function l(o,u){for(;u<o.length;u++){var f=o[u];if(f!==" ")return f==="="?u:-1}}function a(o,u){for(;u<o.length;u++){var f=o[u];if(f!==" ")return f==="'"||f==='"'?u:-1}}function c(o,u){for(;u>0;u--){var f=o[u];if(f!==" ")return f==="="?u:-1}}function s(o){return function(u){return u[0]==='"'&&u[u.length-1]==='"'||u[0]==="'"&&u[u.length-1]==="'"}(o)?o.substr(1,o.length-2):o}h.parseTag=function(o,u,f){var p="",_=0,m=!1,g=!1,k=0,y=o.length,v="",b="";e:for(k=0;k<y;k++){var w=o.charAt(k);if(m===!1){if(w==="<"){m=k;continue}}else if(g===!1){if(w==="<"){p+=f(o.slice(_,k)),m=k,_=k;continue}if(w===">"||k===y-1){p+=f(o.slice(_,m)),v=t(b=o.slice(m,k+1)),p+=u(m,p.length,v,b,n(b)),_=k+1,m=!1;continue}if(w==='"'||w==="'")for(var T=1,j=o.charAt(k-T);j.trim()===""||j==="=";){if(j==="="){g=w;continue e}j=o.charAt(k-++T)}}else if(w===g){g=!1;continue}}return _<y&&(p+=f(o.substr(_))),p},h.parseAttr=function(o,u){var f=0,p=0,_=[],m=!1,g=o.length;function k(w,T){if(!((w=(w=e.trim(w)).replace(r,"").toLowerCase()).length<1)){var j=u(w,T||"");j&&_.push(j)}}for(var y=0;y<g;y++){var v,b=o.charAt(y);if(m!==!1||b!=="=")if(m===!1||y!==p){if(/\s|\n|\t/.test(b)){if(o=o.replace(/\s|\n|\t/g," "),m===!1){if((v=l(o,y))===-1){k(e.trim(o.slice(f,y))),m=!1,f=y+1;continue}y=v-1;continue}if((v=c(o,y-1))===-1){k(m,s(e.trim(o.slice(f,y)))),m=!1,f=y+1;continue}}}else{if((v=o.indexOf(b,y+1))===-1)break;k(m,e.trim(o.slice(p+1,v))),m=!1,f=(y=v)+1}else m=o.slice(f,y),f=y+1,p=o.charAt(f)==='"'||o.charAt(f)==="'"?f:a(o,y+1)}return f<o.length&&(m===!1?k(o.slice(f)):k(m,s(e.trim(o.slice(f))))),e.trim(_.join(" "))}},function(d,h,i){d.exports=i(142)},function(d,h,i){d.exports.encode=i(143),d.exports.decode=i(144),d.exports.format=i(145),d.exports.parse=i(146)},function(d,h){d.exports=/[\0-\uD7FF\uE000-\uFFFF]|[\uD800-\uDBFF][\uDC00-\uDFFF]|[\uD800-\uDBFF](?![\uDC00-\uDFFF])|(?:[^\uD800-\uDBFF]|^)[\uDC00-\uDFFF]/},function(d,h){d.exports=/[\0-\x1F\x7F-\x9F]/},function(d,h){d.exports=/[ \xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/},function(d,h,i){var e=`<[A-Za-z][A-Za-z0-9\\-]*(?:\\s+[a-zA-Z_:][a-zA-Z0-9:._-]*(?:\\s*=\\s*(?:[^"'=<>\`\\x00-\\x20]+|'[^']*'|"[^"]*"))?)*\\s*\\/?>`,t="<\\/[A-Za-z][A-Za-z0-9\\-]*\\s*>",n=new RegExp("^(?:"+e+"|"+t+"|<!---->|<!--(?:-?[^>-])(?:-?[^-])*-->|<[?].*?[?]>|<![A-Z]+\\s+[^>]*>|<!\\[CDATA\\[[\\s\\S]*?\\]\\]>)"),r=new RegExp("^(?:"+e+"|"+t+")");d.exports.HTML_TAG_RE=n,d.exports.HTML_OPEN_CLOSE_TAG_RE=r},function(d,h,i){function e(t,n){var r,l,a,c,s,o=[],u=n.length;for(r=0;r<u;r++)(a=n[r]).marker===126&&a.end!==-1&&(c=n[a.end],(s=t.tokens[a.token]).type="s_open",s.tag="s",s.nesting=1,s.markup="~~",s.content="",(s=t.tokens[c.token]).type="s_close",s.tag="s",s.nesting=-1,s.markup="~~",s.content="",t.tokens[c.token-1].type==="text"&&t.tokens[c.token-1].content==="~"&&o.push(c.token-1));for(;o.length;){for(l=(r=o.pop())+1;l<t.tokens.length&&t.tokens[l].type==="s_close";)l++;r!==--l&&(s=t.tokens[l],t.tokens[l]=t.tokens[r],t.tokens[r]=s)}}d.exports.tokenize=function(t,n){var r,l,a,c,s=t.pos,o=t.src.charCodeAt(s);if(n||o!==126||(a=(l=t.scanDelims(t.pos,!0)).length,c=String.fromCharCode(o),a<2))return!1;for(a%2&&(t.push("text","",0).content=c,a--),r=0;r<a;r+=2)t.push("text","",0).content=c+c,t.delimiters.push({marker:o,length:0,jump:r,token:t.tokens.length-1,end:-1,open:l.can_open,close:l.can_close});return t.pos+=l.length,!0},d.exports.postProcess=function(t){var n,r=t.tokens_meta,l=t.tokens_meta.length;for(e(t,t.delimiters),n=0;n<l;n++)r[n]&&r[n].delimiters&&e(t,r[n].delimiters)}},function(d,h,i){function e(t,n){var r,l,a,c,s,o;for(r=n.length-1;r>=0;r--)(l=n[r]).marker!==95&&l.marker!==42||l.end!==-1&&(a=n[l.end],o=r>0&&n[r-1].end===l.end+1&&n[r-1].token===l.token-1&&n[l.end+1].token===a.token+1&&n[r-1].marker===l.marker,s=String.fromCharCode(l.marker),(c=t.tokens[l.token]).type=o?"strong_open":"em_open",c.tag=o?"strong":"em",c.nesting=1,c.markup=o?s+s:s,c.content="",(c=t.tokens[a.token]).type=o?"strong_close":"em_close",c.tag=o?"strong":"em",c.nesting=-1,c.markup=o?s+s:s,c.content="",o&&(t.tokens[n[r-1].token].content="",t.tokens[n[l.end+1].token].content="",r--))}d.exports.tokenize=function(t,n){var r,l,a=t.pos,c=t.src.charCodeAt(a);if(n||c!==95&&c!==42)return!1;for(l=t.scanDelims(t.pos,c===42),r=0;r<l.length;r++)t.push("text","",0).content=String.fromCharCode(c),t.delimiters.push({marker:c,length:l.length,jump:r,token:t.tokens.length-1,end:-1,open:l.can_open,close:l.can_close});return t.pos+=l.length,!0},d.exports.postProcess=function(t){var n,r=t.tokens_meta,l=t.tokens_meta.length;for(e(t,t.delimiters),n=0;n<l;n++)r[n]&&r[n].delimiters&&e(t,r[n].delimiters)}},function(d,h,i){i.r(h);var e=i(76),t=i(22);for(var n in t)["default"].indexOf(n)<0&&function(a){i.d(h,a,function(){return t[a]})}(n);i(216);var r=i(3);const l=i.n(r)()(t.default,[["render",e.a],["__scopeId","data-v-218640b4"]]);h.default=l},function(d,h,i){var e=i(217);e.__esModule&&(e=e.default),typeof e=="string"&&(e=[[d.i,e,""]]),e.locals&&(d.exports=e.locals),(0,i(44).default)("74ee9320",e,!1,{})},function(d,h,i){i.r(h);var e=i(77),t=i(23);for(var n in t)["default"].indexOf(n)<0&&function(a){i.d(h,a,function(){return t[a]})}(n);var r=i(3);const l=i.n(r)()(t.default,[["render",e.a]]);h.default=l},function(d,h,i){var e=i(220);e.__esModule&&(e=e.default),typeof e=="string"&&(e=[[d.i,e,""]]),e.locals&&(d.exports=e.locals),(0,i(44).default)("4958985a",e,!1,{})},function(d,h,i){var e=i(222);e.__esModule&&(e=e.default),typeof e=="string"&&(e=[[d.i,e,""]]),e.locals&&(d.exports=e.locals),(0,i(44).default)("200b97d3",e,!1,{})},function(d,h,i){i.d(h,"a",function(){return o});var e=i(0);const t={class:"v-note-panel"},n=["innerHTML"],r={class:"v-note-navigation-title"},l={ref:"help"},a=["innerHTML"],c=["src"],s=["innerHTML"];function o(u,f,p,_,m,g){const k=Object(e.resolveComponent)("v-md-toolbar-left"),y=Object(e.resolveComponent)("v-md-toolbar-right"),v=Object(e.resolveComponent)("v-autoTextarea");return Object(e.openBlock)(),Object(e.createElementBlock)("div",{class:Object(e.normalizeClass)([[{fullscreen:m.s_fullScreen,shadow:p.boxShadow}],"v-note-wrapper markdown-body"]),style:Object(e.normalizeStyle)({"box-shadow":p.boxShadow?p.boxShadowStyle:""})},[Object(e.createCommentVNode)("工具栏"),Object(e.withDirectives)(Object(e.createElementVNode)("div",{class:"v-note-op",style:Object(e.normalizeStyle)({background:p.toolbarsBackground})},[Object(e.createVNode)(k,{ref:"toolbar_left",editable:p.editable,transition:p.transition,d_words:m.d_words,onToolbar_left_click:g.toolbar_left_click,onToolbar_left_addlink:g.toolbar_left_addlink,toolbars:p.toolbars,onImgAdd:g.$imgAdd,onImgDel:g.$imgDel,onImgTouch:g.$imgTouch,image_filter:p.imageFilter,class:Object(e.normalizeClass)({transition:p.transition})},{"left-toolbar-before":Object(e.withCtx)(()=>[Object(e.renderSlot)(u.$slots,"left-toolbar-before",{},void 0,!0)]),"left-toolbar-after":Object(e.withCtx)(()=>[Object(e.renderSlot)(u.$slots,"left-toolbar-after",{},void 0,!0)]),_:3},8,["editable","transition","d_words","onToolbar_left_click","onToolbar_left_addlink","toolbars","onImgAdd","onImgDel","onImgTouch","image_filter","class"]),Object(e.createVNode)(y,{ref:"toolbar_right",d_words:m.d_words,onToolbar_right_click:g.toolbar_right_click,toolbars:p.toolbars,s_subfield:m.s_subfield,s_preview_switch:m.s_preview_switch,s_fullScreen:m.s_fullScreen,s_html_code:m.s_html_code,s_navigation:m.s_navigation,class:Object(e.normalizeClass)({transition:p.transition})},{"right-toolbar-before":Object(e.withCtx)(()=>[Object(e.renderSlot)(u.$slots,"right-toolbar-before",{},void 0,!0)]),"right-toolbar-after":Object(e.withCtx)(()=>[Object(e.renderSlot)(u.$slots,"right-toolbar-after",{},void 0,!0)]),_:3},8,["d_words","onToolbar_right_click","toolbars","s_subfield","s_preview_switch","s_fullScreen","s_html_code","s_navigation","class"])],4),[[e.vShow,p.toolbarsFlag]]),Object(e.createCommentVNode)("编辑展示区域"),Object(e.createElementVNode)("div",t,[Object(e.createCommentVNode)("编辑区"),Object(e.createElementVNode)("div",{ref:"vNoteEdit",onScroll:f[1]||(f[1]=(...b)=>g.$v_edit_scroll&&g.$v_edit_scroll(...b)),class:Object(e.normalizeClass)(["v-note-edit divarea-wrapper",{"scroll-style":m.s_scrollStyle,"scroll-style-border-radius":m.s_scrollStyle&&!m.s_preview_switch&&!m.s_html_code,"single-edit":!m.s_preview_switch&&!m.s_html_code,"single-show":!m.s_subfield&&m.s_preview_switch||!m.s_subfield&&m.s_html_code,transition:p.transition}]),onClick:f[2]||(f[2]=(...b)=>g.textAreaFocus&&g.textAreaFocus(...b))},[Object(e.createElementVNode)("div",{class:"content-input-wrapper",style:Object(e.normalizeStyle)({"background-color":p.editorBackground})},[Object(e.createCommentVNode)(" 双栏 "),Object(e.createVNode)(v,{ref:"vNoteTextarea",placeholder:p.placeholder?p.placeholder:m.d_words.start_editor,class:"content-input",fontSize:p.fontSize,lineHeight:"1.5",modelValue:m.d_value,"onUpdate:modelValue":f[0]||(f[0]=b=>m.d_value=b),fullHeight:"",style:Object(e.normalizeStyle)({"background-color":p.editorBackground})},null,8,["placeholder","fontSize","modelValue","style"])],4)],34),Object(e.createCommentVNode)("展示区"),Object(e.withDirectives)(Object(e.createElementVNode)("div",{class:Object(e.normalizeClass)([{"single-show":!m.s_subfield&&m.s_preview_switch||!m.s_subfield&&m.s_html_code},"v-note-show"])},[Object(e.withDirectives)(Object(e.createElementVNode)("div",{ref:"vShowContent",innerHTML:m.d_render,class:Object(e.normalizeClass)([{"scroll-style":m.s_scrollStyle,"scroll-style-border-radius":m.s_scrollStyle},"v-show-content"]),style:Object(e.normalizeStyle)({"background-color":p.previewBackground})},null,14,n),[[e.vShow,!m.s_html_code]]),Object(e.withDirectives)(Object(e.createElementVNode)("div",{class:Object(e.normalizeClass)([{"scroll-style":m.s_scrollStyle,"scroll-style-border-radius":m.s_scrollStyle},"v-show-content-html"]),style:Object(e.normalizeStyle)({"background-color":p.previewBackground})},Object(e.toDisplayString)(m.d_render),7),[[e.vShow,m.s_html_code]])],2),[[e.vShow,m.s_preview_switch||m.s_html_code]]),Object(e.createCommentVNode)("标题导航"),Object(e.createVNode)(e.Transition,{name:"slideTop",persisted:""},{default:Object(e.withCtx)(()=>[Object(e.withDirectives)(Object(e.createElementVNode)("div",{class:Object(e.normalizeClass)(["v-note-navigation-wrapper",{transition:p.transition}])},[Object(e.createElementVNode)("div",r,[Object(e.createTextVNode)(Object(e.toDisplayString)(m.d_words.navigation_title),1),Object(e.createElementVNode)("i",{onClick:f[3]||(f[3]=b=>g.toolbar_right_click("navigation")),class:"fa fa-mavon-times v-note-navigation-close","aria-hidden":"true"})]),Object(e.createElementVNode)("div",{ref:"navigationContent",class:Object(e.normalizeClass)(["v-note-navigation-content",{"scroll-style":m.s_scrollStyle}])},null,2)],2),[[e.vShow,m.s_navigation]])]),_:1})]),Object(e.createCommentVNode)("帮助文档"),Object(e.createVNode)(e.Transition,{name:"fade"},{default:Object(e.withCtx)(()=>[Object(e.createElementVNode)("div",l,[m.s_help?(Object(e.openBlock)(),Object(e.createElementBlock)("div",{key:0,onClick:f[5]||(f[5]=Object(e.withModifiers)(b=>g.toolbar_right_click("help"),["self"])),class:"v-note-help-wrapper"},[Object(e.createElementVNode)("div",{class:Object(e.normalizeClass)(["v-note-help-content markdown-body",{shadow:p.boxShadow}])},[Object(e.createElementVNode)("i",{onClick:f[4]||(f[4]=Object(e.withModifiers)(b=>g.toolbar_right_click("help"),["stop","prevent"])),class:"fa fa-mavon-times","aria-hidden":"true"}),Object(e.createElementVNode)("div",{class:"scroll-style v-note-help-show",innerHTML:m.d_help},null,8,a)],2)])):Object(e.createCommentVNode)("v-if",!0)],512)]),_:1}),Object(e.createCommentVNode)(" 预览图片 "),Object(e.createVNode)(e.Transition,{name:"fade"},{default:Object(e.withCtx)(()=>[m.d_preview_imgsrc?(Object(e.openBlock)(),Object(e.createElementBlock)("div",{key:0,onClick:f[6]||(f[6]=b=>m.d_preview_imgsrc=null),class:"v-note-img-wrapper"},[Object(e.createElementVNode)("img",{src:m.d_preview_imgsrc,alt:"none"},null,8,c)])):Object(e.createCommentVNode)("v-if",!0)]),_:1}),Object(e.createCommentVNode)("阅读模式"),Object(e.createElementVNode)("div",{class:Object(e.normalizeClass)([{show:m.s_readmodel},"v-note-read-model scroll-style"]),ref:"vReadModel"},[Object(e.createElementVNode)("div",{ref:"vNoteReadContent",class:"v-note-read-content",innerHTML:m.d_render},null,8,s)],2)],6)}},function(d,h,i){i.d(h,"a",function(){return G});var e=i(0);const t={class:"v-left-item"},n=["disabled","title"],r=["disabled","title"],l=["disabled","title"],a={key:3,class:"op-icon-divider"},c=["disabled","title"],s=["disabled","title"],o=["disabled","title"],u=["disabled","title"],f=["disabled","title"],p=["disabled","title"],_=["disabled","title"],m=["disabled","title"],g={key:12,class:"op-icon-divider"},k=["disabled","title"],y=["disabled","title"],v=["disabled","title"],b={key:16,class:"op-icon-divider"},w=["disabled","title"],T=["disabled"],j={class:"dropdown-item",style:{overflow:"hidden"}},S=["title","onClick"],x=["onClick","title"],O=["src"],C=["disabled","title"],E=["disabled","title"],A={key:21,class:"op-icon-divider"},$=["title"],N=["title"],F=["title"],V=["title"],W={key:0,class:"add-image-link-wrapper"},R={class:"add-image-link"},P={class:"title"},M={class:"link-text input-wrapper"},L=["placeholder"],K={class:"link-addr input-wrapper"},Z=["placeholder"];function G(Q,q,D,re,X,H){return Object(e.openBlock)(),Object(e.createElementBlock)("div",t,[Object(e.renderSlot)(Q.$slots,"left-toolbar-before",{},void 0,!0),D.toolbars.bold?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:0,disabled:!D.editable,type:"button",onClick:q[0]||(q[0]=B=>H.$clicks("bold")),class:"op-icon fa fa-mavon-bold","aria-hidden":"true",title:D.d_words.tl_bold+" (ctrl+b)"},null,8,n)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.italic?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:1,disabled:!D.editable,type:"button",onClick:q[1]||(q[1]=B=>H.$clicks("italic")),class:"op-icon fa fa-mavon-italic","aria-hidden":"true",title:D.d_words.tl_italic+" (ctrl+i)"},null,8,r)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.header?(Object(e.openBlock)(),Object(e.createElementBlock)("div",{key:2,class:Object(e.normalizeClass)([{selected:X.s_header_dropdown_open},"op-icon fa fa-mavon-header dropdown dropdown-wrapper"]),disabled:!D.editable,type:"button",onMouseleave:q[10]||(q[10]=(...B)=>H.$mouseleave_header_dropdown&&H.$mouseleave_header_dropdown(...B)),onMouseenter:q[11]||(q[11]=(...B)=>H.$mouseenter_header_dropdown&&H.$mouseenter_header_dropdown(...B)),"aria-hidden":"true",title:D.d_words.tl_header+" (ctrl+h)"},[Object(e.createVNode)(e.Transition,{name:"fade",persisted:""},{default:Object(e.withCtx)(()=>[Object(e.withDirectives)(Object(e.createElementVNode)("div",{class:Object(e.normalizeClass)(["op-header popup-dropdown",{transition:D.transition}]),onMouseenter:q[8]||(q[8]=(...B)=>H.$mouseenter_header_dropdown&&H.$mouseenter_header_dropdown(...B)),onMouseleave:q[9]||(q[9]=(...B)=>H.$mouseleave_header_dropdown&&H.$mouseleave_header_dropdown(...B))},[Object(e.createElementVNode)("div",{title:"#",class:"dropdown-item",onClick:q[2]||(q[2]=Object(e.withModifiers)(B=>H.$click_header("header1"),["stop"]))},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(D.d_words.tl_header_one),1)]),Object(e.createElementVNode)("div",{title:"## ",class:"dropdown-item",onClick:q[3]||(q[3]=Object(e.withModifiers)(B=>H.$click_header("header2"),["stop"]))},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(D.d_words.tl_header_two),1)]),Object(e.createElementVNode)("div",{title:"### ",class:"dropdown-item",onClick:q[4]||(q[4]=Object(e.withModifiers)(B=>H.$click_header("header3"),["stop"]))},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(D.d_words.tl_header_three),1)]),Object(e.createElementVNode)("div",{title:"#### ",class:"dropdown-item",onClick:q[5]||(q[5]=Object(e.withModifiers)(B=>H.$click_header("header4"),["stop"]))},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(D.d_words.tl_header_four),1)]),Object(e.createElementVNode)("div",{title:"##### ",class:"dropdown-item",onClick:q[6]||(q[6]=Object(e.withModifiers)(B=>H.$click_header("header5"),["stop"]))},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(D.d_words.tl_header_five),1)]),Object(e.createElementVNode)("div",{title:"###### ",class:"dropdown-item",onClick:q[7]||(q[7]=Object(e.withModifiers)(B=>H.$click_header("header6"),["stop"]))},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(D.d_words.tl_header_six),1)])],34),[[e.vShow,X.s_header_dropdown_open]])]),_:1})],42,l)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.header||D.toolbars.italic||D.toolbars.bold?(Object(e.openBlock)(),Object(e.createElementBlock)("span",a)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.underline?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:4,disabled:!D.editable,type:"button",onClick:q[12]||(q[12]=B=>H.$clicks("underline")),class:"op-icon fa fa-mavon-underline",title:D.d_words.tl_underline+" (ctrl+u)","aria-hidden":"true"},null,8,c)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.strikethrough?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:5,disabled:!D.editable,type:"button",onClick:q[13]||(q[13]=B=>H.$clicks("strikethrough")),class:"op-icon fa fa-mavon-strikethrough",title:D.d_words.tl_strikethrough+" (ctrl+shift+d)","aria-hidden":"true"},null,8,s)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.mark?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:6,disabled:!D.editable,type:"button",onClick:q[14]||(q[14]=B=>H.$clicks("mark")),class:"op-icon fa fa-mavon-thumb-tack",title:D.d_words.tl_mark+" (ctrl+m)","aria-hidden":"true"},null,8,o)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.superscript?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:7,disabled:!D.editable,type:"button",onClick:q[15]||(q[15]=B=>H.$clicks("superscript")),class:"op-icon fa fa-mavon-superscript","aria-hidden":"true",title:D.d_words.tl_superscript+" (ctrl+alt+s)"},null,8,u)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.subscript?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:8,disabled:!D.editable,type:"button",onClick:q[16]||(q[16]=B=>H.$clicks("subscript")),class:"op-icon fa fa-mavon-subscript","aria-hidden":"true",title:D.d_words.tl_subscript+" (ctrl+shift+s)"},null,8,f)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.alignleft?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:9,disabled:!D.editable,type:"button",onClick:q[17]||(q[17]=B=>H.$clicks("alignleft")),class:"op-icon fa fa-mavon-align-left","aria-hidden":"true",title:D.d_words.tl_alignleft+" (ctrl+l)"},null,8,p)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.aligncenter?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:10,disabled:!D.editable,type:"button",onClick:q[18]||(q[18]=B=>H.$clicks("aligncenter")),class:"op-icon fa fa-mavon-align-center","aria-hidden":"true",title:D.d_words.tl_aligncenter+" (ctrl+e)"},null,8,_)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.alignright?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:11,disabled:!D.editable,type:"button",onClick:q[19]||(q[19]=B=>H.$clicks("alignright")),class:"op-icon fa fa-mavon-align-right","aria-hidden":"true",title:D.d_words.tl_alignright+" (ctrl+r)"},null,8,m)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.superscript||D.toolbars.subscript||D.toolbars.underline||D.toolbars.strikethrough||D.toolbars.mark?(Object(e.openBlock)(),Object(e.createElementBlock)("span",g)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.quote?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:13,disabled:!D.editable,type:"button",onClick:q[20]||(q[20]=B=>H.$clicks("quote")),class:"op-icon fa fa-mavon-quote-left","aria-hidden":"true",title:D.d_words.tl_quote+" (ctrl+q)"},null,8,k)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.ol?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:14,disabled:!D.editable,type:"button",onClick:q[21]||(q[21]=B=>H.$clicks("ol")),class:"op-icon fa fa-mavon-list-ol","aria-hidden":"true",title:D.d_words.tl_ol+" (ctrl+o)"},null,8,y)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.ul?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:15,disabled:!D.editable,type:"button",onClick:q[22]||(q[22]=B=>H.$clicks("ul")),class:"op-icon fa fa-mavon-list-ul","aria-hidden":"true",title:D.d_words.tl_ul+" (ctrl+alt+u)"},null,8,v)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.ul||D.toolbars.ol||D.toolbars.quote?(Object(e.openBlock)(),Object(e.createElementBlock)("span",b)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.link?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:17,disabled:!D.editable,type:"button",onClick:q[23]||(q[23]=Object(e.withModifiers)(B=>H.$toggle_imgLinkAdd("link"),["stop"])),class:"op-icon fa fa-mavon-link","aria-hidden":"true",title:D.d_words.tl_link+" (ctrl+l)"},null,8,w)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.imagelink?(Object(e.openBlock)(),Object(e.createElementBlock)("div",{key:18,disabled:!D.editable,class:Object(e.normalizeClass)([{selected:X.s_img_dropdown_open},"op-icon fa fa-mavon-picture-o dropdown dropdown-wrapper"]),type:"button",onMouseleave:q[28]||(q[28]=(...B)=>H.$mouseleave_img_dropdown&&H.$mouseleave_img_dropdown(...B)),onMouseenter:q[29]||(q[29]=(...B)=>H.$mouseenter_img_dropdown&&H.$mouseenter_img_dropdown(...B)),"aria-hidden":"true"},[Object(e.createVNode)(e.Transition,{name:"fade",persisted:""},{default:Object(e.withCtx)(()=>[Object(e.withDirectives)(Object(e.createElementVNode)("div",{class:Object(e.normalizeClass)(["op-image popup-dropdown",{transition:D.transition}]),onMouseleave:q[26]||(q[26]=(...B)=>H.$mouseleave_img_dropdown&&H.$mouseleave_img_dropdown(...B)),onMouseenter:q[27]||(q[27]=(...B)=>H.$mouseenter_img_dropdown&&H.$mouseenter_img_dropdown(...B))},[Object(e.createElementVNode)("div",{class:"dropdown-item",onClick:q[24]||(q[24]=Object(e.withModifiers)(B=>H.$toggle_imgLinkAdd("imagelink"),["stop"]))},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(D.d_words.tl_image),1)]),Object(e.createElementVNode)("div",j,[Object(e.createElementVNode)("input",{type:"file",accept:"image/gif,image/jpeg,image/jpg,image/png,image/svg",onChange:q[25]||(q[25]=B=>H.$imgAdd(B)),multiple:"multiple"},null,32),Object(e.createTextVNode)(Object(e.toDisplayString)(D.d_words.tl_upload),1)]),(Object(e.openBlock)(!0),Object(e.createElementBlock)(e.Fragment,null,Object(e.renderList)(X.img_file,(B,ee)=>(Object(e.openBlock)(),Object(e.createElementBlock)(e.Fragment,{key:ee},[B&&B[1]?(Object(e.openBlock)(),Object(e.createElementBlock)("div",{key:0,class:"dropdown-item dropdown-images",title:B[1].name,onClick:Object(e.withModifiers)(ne=>H.$imgFileListClick(ee),["stop"])},[Object(e.createElementVNode)("span",null,Object(e.toDisplayString)(B[1].name),1),Object(e.createElementVNode)("button",{type:"button",onClick:Object(e.withModifiers)(ne=>H.$imgDel(ee),["stop"]),class:"op-icon fa fa-mavon-times","aria-hidden":"true",title:D.d_words.tl_upload_remove},null,8,x),Object(e.createCommentVNode)(" 缩略图展示 "),Object(e.createElementVNode)("img",{class:Object(e.normalizeClass)(["image-show",{transition:D.transition}]),src:B[1].miniurl,alt:"none"},null,10,O)],8,S)):Object(e.createCommentVNode)("v-if",!0)],64))),128))],34),[[e.vShow,X.s_img_dropdown_open]])]),_:1})],42,T)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.code?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:19,disabled:!D.editable,type:"button",onClick:q[30]||(q[30]=B=>H.$clicks("code")),class:"op-icon fa fa-mavon-code","aria-hidden":"true",title:D.d_words.tl_code+" (ctrl+alt+c)"},null,8,C)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.table?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:20,disabled:!D.editable,type:"button",onClick:q[31]||(q[31]=B=>H.$clicks("table")),class:"op-icon fa fa-mavon-table","aria-hidden":"true",title:D.d_words.tl_table+" (ctrl+alt+t)"},null,8,E)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.link||D.toolbars.imagelink||D.toolbars.code||D.toolbars.table?(Object(e.openBlock)(),Object(e.createElementBlock)("span",A)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.undo?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:22,type:"button",onClick:q[32]||(q[32]=B=>H.$clicks("undo")),class:"op-icon fa fa-mavon-undo","aria-hidden":"true",title:D.d_words.tl_undo+" (ctrl+z)"},null,8,$)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.redo?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:23,type:"button",onClick:q[33]||(q[33]=B=>H.$clicks("redo")),class:"op-icon fa fa-mavon-repeat","aria-hidden":"true",title:D.d_words.tl_redo+" (ctrl+y)"},null,8,N)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.trash?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:24,type:"button",onClick:q[34]||(q[34]=B=>H.$clicks("trash")),class:"op-icon fa fa-mavon-trash-o","aria-hidden":"true",title:D.d_words.tl_trash+" (ctrl+breakspace)"},null,8,F)):Object(e.createCommentVNode)("v-if",!0),D.toolbars.save?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:25,type:"button",onClick:q[35]||(q[35]=B=>H.$clicks("save")),class:"op-icon fa fa-mavon-floppy-o","aria-hidden":"true",title:D.d_words.tl_save+" (ctrl+s)"},null,8,V)):Object(e.createCommentVNode)("v-if",!0),Object(e.renderSlot)(Q.$slots,"left-toolbar-after",{},void 0,!0),Object(e.createCommentVNode)(" 添加image链接 "),Object(e.createVNode)(e.Transition,{name:"fade"},{default:Object(e.withCtx)(()=>[X.s_img_link_open?(Object(e.openBlock)(),Object(e.createElementBlock)("div",W,[Object(e.createElementVNode)("div",R,[Object(e.createElementVNode)("i",{onClick:q[36]||(q[36]=Object(e.withModifiers)(B=>X.s_img_link_open=!1,["stop","prevent"])),class:"fa fa-mavon-times","aria-hidden":"true"}),Object(e.createElementVNode)("h3",P,Object(e.toDisplayString)(X.link_type=="link"?D.d_words.tl_popup_link_title:D.d_words.tl_popup_img_link_title),1),Object(e.createElementVNode)("div",M,[Object(e.withDirectives)(Object(e.createElementVNode)("input",{ref:"linkTextInput",type:"text","onUpdate:modelValue":q[37]||(q[37]=B=>X.link_text=B),placeholder:X.link_type=="link"?D.d_words.tl_popup_link_text:D.d_words.tl_popup_img_link_text},null,8,L),[[e.vModelText,X.link_text]])]),Object(e.createElementVNode)("div",K,[Object(e.withDirectives)(Object(e.createElementVNode)("input",{type:"text","onUpdate:modelValue":q[38]||(q[38]=B=>X.link_addr=B),placeholder:X.link_type=="link"?D.d_words.tl_popup_link_addr:D.d_words.tl_popup_img_link_addr},null,8,Z),[[e.vModelText,X.link_addr]])]),Object(e.createElementVNode)("div",{class:"op-btn cancel",onClick:q[39]||(q[39]=Object(e.withModifiers)(B=>X.s_img_link_open=!1,["stop"]))},Object(e.toDisplayString)(D.d_words.tl_popup_link_cancel),1),Object(e.createElementVNode)("div",{class:"op-btn sure",onClick:q[40]||(q[40]=Object(e.withModifiers)(B=>H.$imgLinkAdd(),["stop"]))},Object(e.toDisplayString)(D.d_words.tl_popup_link_sure),1)])])):Object(e.createCommentVNode)("v-if",!0)]),_:1})])}},function(d,h,i){i.d(h,"a",function(){return g});var e=i(0);const t={class:"v-right-item"},n=["title"],r=["title"],l=["title"],a=["title"],c=["title"],s=["title"],o=["title"],u=["title"],f={key:8,class:"op-icon-divider"},p=["title"],_=["title"],m=["title"];function g(k,y,v,b,w,T){return Object(e.openBlock)(),Object(e.createElementBlock)("div",t,[Object(e.renderSlot)(k.$slots,"right-toolbar-before"),v.toolbars.navigation?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:0,type:"button",onClick:y[0]||(y[0]=j=>T.$clicks("navigation")),class:"op-icon fa fa-mavon-bars","aria-hidden":"true",title:v.d_words.tl_navigation_on+" (F8)"},null,8,n)),[[e.vShow,!v.s_navigation]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.navigation?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:1,type:"button",onClick:y[1]||(y[1]=j=>T.$clicks("navigation")),class:"op-icon fa fa-mavon-bars selected","aria-hidden":"true",title:v.d_words.tl_navigation_off+" (F8)"},null,8,r)),[[e.vShow,v.s_navigation]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.preview?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:2,type:"button",onClick:y[2]||(y[2]=j=>T.$clicks("preview")),class:"op-icon fa fa-mavon-eye-slash selected","aria-hidden":"true",title:v.d_words.tl_edit+" (F9)"},null,8,l)),[[e.vShow,v.s_preview_switch]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.preview?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:3,type:"button",onClick:y[3]||(y[3]=j=>T.$clicks("preview")),class:"op-icon fa fa-mavon-eye","aria-hidden":"true",title:v.d_words.tl_preview+" (F9)"},null,8,a)),[[e.vShow,!v.s_preview_switch]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.fullscreen?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:4,type:"button",onClick:y[4]||(y[4]=j=>T.$clicks("fullscreen")),class:"op-icon fa fa-mavon-arrows-alt",title:v.d_words.tl_fullscreen_on+" (F10)","aria-hidden":"true"},null,8,c)),[[e.vShow,!v.s_fullScreen]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.fullscreen?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:5,type:"button",onClick:y[5]||(y[5]=j=>T.$clicks("fullscreen")),class:"op-icon fa fa-mavon-compress selected",title:v.d_words.tl_fullscreen_off+" (F10)","aria-hidden":"true"},null,8,s)),[[e.vShow,v.s_fullScreen]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.readmodel?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:6,type:"button",onClick:y[6]||(y[6]=j=>T.$clicks("read")),class:"op-icon fa fa-mavon-window-maximize","aria-hidden":"true",title:v.d_words.tl_read+" (F11)"},null,8,o)):Object(e.createCommentVNode)("v-if",!0),v.toolbars.subfield?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:7,type:"button",onClick:y[7]||(y[7]=j=>T.$clicks("subfield")),class:Object(e.normalizeClass)(["op-icon fa fa-mavon-columns",{selected:v.s_subfield}]),"aria-hidden":"true",title:(v.s_subfield?v.d_words.tl_single_column:v.d_words.tl_double_column)+" (F12)"},null,10,u)):Object(e.createCommentVNode)("v-if",!0),v.toolbars.help&&v.toolbars.htmlcode&&v.toolbars.readmodel&&v.toolbars.fullscreen&&v.toolbars.subfield&&v.toolbars.navigation?(Object(e.openBlock)(),Object(e.createElementBlock)("span",f)):Object(e.createCommentVNode)("v-if",!0),v.toolbars.htmlcode?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:9,type:"button",onClick:y[8]||(y[8]=j=>T.$clicks("html")),class:"op-icon fa fa-mavon-code",title:v.d_words.tl_html_on,"aria-hidden":"true"},null,8,p)),[[e.vShow,!v.s_html_code]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.htmlcode?Object(e.withDirectives)((Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:10,type:"button",onClick:y[9]||(y[9]=j=>T.$clicks("html")),class:"op-icon fa fa-mavon-code selected",title:v.d_words.tl_html_off,"aria-hidden":"true"},null,8,_)),[[e.vShow,v.s_html_code]]):Object(e.createCommentVNode)("v-if",!0),v.toolbars.help?(Object(e.openBlock)(),Object(e.createElementBlock)("button",{key:11,type:"button",onClick:y[10]||(y[10]=j=>T.$clicks("help")),class:"op-icon fa fa-mavon-question-circle",style:{"font-size":"17px",padding:"5px 6px 5px 3px"},title:v.d_words.tl_help,"aria-hidden":"true"},null,8,m)):Object(e.createCommentVNode)("v-if",!0),Object(e.renderSlot)(k.$slots,"right-toolbar-after")])}},function(d,h,i){i.d(h,"a",function(){return n});var e=i(0);const t=["autofocus","placeholder"];function n(r,l,a,c,s,o){return Object(e.openBlock)(),Object(e.createElementBlock)("div",{style:Object(e.normalizeStyle)({fontSize:a.fontSize,lineHeight:a.lineHeight,height:a.fullHeight?"100%":"auto"}),class:"auto-textarea-wrapper"},[Object(e.createElementVNode)("pre",{style:Object(e.normalizeStyle)({fontSize:a.fontSize,lineHeight:a.lineHeight,minHeight:a.fullHeight?"100%":"auto"}),class:"auto-textarea-block"},[l[2]||(l[2]=Object(e.createElementVNode)("br",null,null,-1)),Object(e.createTextVNode)(Object(e.toDisplayString)(s.temp_value)+" ",1)],4),Object(e.withDirectives)(Object(e.createElementVNode)("textarea",{ref:"vTextarea",autofocus:s.s_autofocus,onKeyup:l[0]||(l[0]=(...u)=>o.change&&o.change(...u)),spellcheck:"false",placeholder:a.placeholder,"onUpdate:modelValue":l[1]||(l[1]=u=>s.temp_value=u),style:Object(e.normalizeStyle)({fontSize:a.fontSize,lineHeight:a.lineHeight}),class:Object(e.normalizeClass)([{"no-border":!a.border,"no-resize":!a.resize},"auto-textarea-input"])},"      ",46,t),[[e.vModelText,s.temp_value]])],4)}},function(d,h,i){var e=i(80).default,t={markdownIt:e.mixins[0].data().markdownIt,mavonEditor:e,LeftToolbar:i(70).default,RightToolbar:i(72).default,install:function(n){n.component("mavon-editor",e)}};d.exports=t},function(d,h,i){i.r(h);var e=i(75),t=i(21);for(var n in t)["default"].indexOf(n)<0&&function(a){i.d(h,a,function(){return t[a]})}(n);i(221),i(223);var r=i(3);const l=i.n(r)()(t.default,[["render",e.a],["__scopeId","data-v-33c11741"]]);h.default=l},function(d,h,i){d.exports={default:i(82),__esModule:!0}},function(d,h,i){i(83),i(95),d.exports=i(35).f("iterator")},function(d,h,i){var e=i(84)(!0);i(45)(String,"String",function(t){this._t=String(t),this._i=0},function(){var t,n=this._t,r=this._i;return r>=n.length?{value:void 0,done:!0}:(t=e(n,r),this._i+=t.length,{value:t,done:!1})})},function(d,h,i){var e=i(26),t=i(27);d.exports=function(n){return function(r,l){var a,c,s=String(t(r)),o=e(l),u=s.length;return o<0||o>=u?n?"":void 0:(a=s.charCodeAt(o))<55296||a>56319||o+1===u||(c=s.charCodeAt(o+1))<56320||c>57343?n?s.charAt(o):a:n?s.slice(o,o+2):c-56320+(a-55296<<10)+65536}}},function(d,h,i){var e=i(86);d.exports=function(t,n,r){if(e(t),n===void 0)return t;switch(r){case 1:return function(l){return t.call(n,l)};case 2:return function(l,a){return t.call(n,l,a)};case 3:return function(l,a,c){return t.call(n,l,a,c)}}return function(){return t.apply(n,arguments)}}},function(d,h){d.exports=function(i){if(typeof i!="function")throw TypeError(i+" is not a function!");return i}},function(d,h,i){var e=i(50),t=i(16),n=i(34),r={};i(5)(r,i(9)("iterator"),function(){return this}),d.exports=function(l,a,c){l.prototype=e(r,{next:t(1,c)}),n(l,a+" Iterator")}},function(d,h,i){var e=i(6),t=i(14),n=i(30);d.exports=i(7)?Object.defineProperties:function(r,l){t(r);for(var a,c=n(l),s=c.length,o=0;s>o;)e.f(r,a=c[o++],l[a]);return r}},function(d,h,i){var e=i(52);d.exports=Object("z").propertyIsEnumerable(0)?Object:function(t){return e(t)=="String"?t.split(""):Object(t)}},function(d,h,i){var e=i(8),t=i(91),n=i(92);d.exports=function(r){return function(l,a,c){var s,o=e(l),u=t(o.length),f=n(c,u);if(r&&a!=a){for(;u>f;)if((s=o[f++])!=s)return!0}else for(;u>f;f++)if((r||f in o)&&o[f]===a)return r||f||0;return!r&&-1}}},function(d,h,i){var e=i(26),t=Math.min;d.exports=function(n){return n>0?t(e(n),9007199254740991):0}},function(d,h,i){var e=i(26),t=Math.max,n=Math.min;d.exports=function(r,l){return(r=e(r))<0?t(r+l,0):n(r,l)}},function(d,h,i){var e=i(2).document;d.exports=e&&e.documentElement},function(d,h,i){var e=i(4),t=i(53),n=i(31)("IE_PROTO"),r=Object.prototype;d.exports=Object.getPrototypeOf||function(l){return l=t(l),e(l,n)?l[n]:typeof l.constructor=="function"&&l instanceof l.constructor?l.constructor.prototype:l instanceof Object?r:null}},function(d,h,i){i(96);for(var e=i(2),t=i(5),n=i(29),r=i(9)("toStringTag"),l="CSSRuleList,CSSStyleDeclaration,CSSValueList,ClientRectList,DOMRectList,DOMStringList,DOMTokenList,DataTransferItemList,FileList,HTMLAllCollection,HTMLCollection,HTMLFormElement,HTMLSelectElement,MediaList,MimeTypeArray,NamedNodeMap,NodeList,PaintRequestList,Plugin,PluginArray,SVGLengthList,SVGNumberList,SVGPathSegList,SVGPointList,SVGStringList,SVGTransformList,SourceBufferList,StyleSheetList,TextTrackCueList,TextTrackList,TouchList".split(","),a=0;a<l.length;a++){var c=l[a],s=e[c],o=s&&s.prototype;o&&!o[r]&&t(o,r,c),n[c]=n.Array}},function(d,h,i){var e=i(97),t=i(98),n=i(29),r=i(8);d.exports=i(45)(Array,"Array",function(l,a){this._t=r(l),this._i=0,this._k=a},function(){var l=this._t,a=this._k,c=this._i++;return!l||c>=l.length?(this._t=void 0,t(1)):t(0,a=="keys"?c:a=="values"?l[c]:[c,l[c]])},"values"),n.Arguments=n.Array,e("keys"),e("values"),e("entries")},function(d,h){d.exports=function(){}},function(d,h){d.exports=function(i,e){return{value:e,done:!!i}}},function(d,h,i){d.exports={default:i(100),__esModule:!0}},function(d,h,i){i(101),i(107),i(108),i(109),d.exports=i(13).Symbol},function(d,h,i){var e=i(2),t=i(4),n=i(7),r=i(46),l=i(49),a=i(102).KEY,c=i(15),s=i(32),o=i(34),u=i(17),f=i(9),p=i(35),_=i(36),m=i(103),g=i(104),k=i(14),y=i(10),v=i(53),b=i(8),w=i(28),T=i(16),j=i(50),S=i(105),x=i(106),O=i(54),C=i(6),E=i(30),A=x.f,$=C.f,N=S.f,F=e.Symbol,V=e.JSON,W=V&&V.stringify,R=f("_hidden"),P=f("toPrimitive"),M={}.propertyIsEnumerable,L=s("symbol-registry"),K=s("symbols"),Z=s("op-symbols"),G=Object.prototype,Q=typeof F=="function"&&!!O.f,q=e.QObject,D=!q||!q.prototype||!q.prototype.findChild,re=n&&c(function(){return j($({},"a",{get:function(){return $(this,"a",{value:7}).a}})).a!=7})?function(z,I,U){var J=A(G,I);J&&delete G[I],$(z,I,U),J&&z!==G&&$(G,I,J)}:$,X=function(z){var I=K[z]=j(F.prototype);return I._k=z,I},H=Q&&typeof F.iterator=="symbol"?function(z){return typeof z=="symbol"}:function(z){return z instanceof F},B=function(z,I,U){return z===G&&B(Z,I,U),k(z),I=w(I,!0),k(U),t(K,I)?(U.enumerable?(t(z,R)&&z[R][I]&&(z[R][I]=!1),U=j(U,{enumerable:T(0,!1)})):(t(z,R)||$(z,R,T(1,{})),z[R][I]=!0),re(z,I,U)):$(z,I,U)},ee=function(z,I){k(z);for(var U,J=m(I=b(I)),Y=0,te=J.length;te>Y;)B(z,U=J[Y++],I[U]);return z},ne=function(z){var I=M.call(this,z=w(z,!0));return!(this===G&&t(K,z)&&!t(Z,z))&&(!(I||!t(this,z)||!t(K,z)||t(this,R)&&this[R][z])||I)},ie=function(z,I){if(z=b(z),I=w(I,!0),z!==G||!t(K,I)||t(Z,I)){var U=A(z,I);return!U||!t(K,I)||t(z,R)&&z[R][I]||(U.enumerable=!0),U}},ae=function(z){for(var I,U=N(b(z)),J=[],Y=0;U.length>Y;)t(K,I=U[Y++])||I==R||I==a||J.push(I);return J},le=function(z){for(var I,U=z===G,J=N(U?Z:b(z)),Y=[],te=0;J.length>te;)!t(K,I=J[te++])||U&&!t(G,I)||Y.push(K[I]);return Y};Q||(l((F=function(){if(this instanceof F)throw TypeError("Symbol is not a constructor!");var z=u(arguments.length>0?arguments[0]:void 0),I=function(U){this===G&&I.call(Z,U),t(this,R)&&t(this[R],z)&&(this[R][z]=!1),re(this,z,T(1,U))};return n&&D&&re(G,z,{configurable:!0,set:I}),X(z)}).prototype,"toString",function(){return this._k}),x.f=ie,C.f=B,i(55).f=S.f=ae,i(37).f=ne,O.f=le,n&&!i(12)&&l(G,"propertyIsEnumerable",ne,!0),p.f=function(z){return X(f(z))}),r(r.G+r.W+r.F*!Q,{Symbol:F});for(var se="hasInstance,isConcatSpreadable,iterator,match,replace,search,species,split,toPrimitive,toStringTag,unscopables".split(","),ce=0;se.length>ce;)f(se[ce++]);for(var ue=E(f.store),pe=0;ue.length>pe;)_(ue[pe++]);r(r.S+r.F*!Q,"Symbol",{for:function(z){return t(L,z+="")?L[z]:L[z]=F(z)},keyFor:function(z){if(!H(z))throw TypeError(z+" is not a symbol!");for(var I in L)if(L[I]===z)return I},useSetter:function(){D=!0},useSimple:function(){D=!1}}),r(r.S+r.F*!Q,"Object",{create:function(z,I){return I===void 0?j(z):ee(j(z),I)},defineProperty:B,defineProperties:ee,getOwnPropertyDescriptor:ie,getOwnPropertyNames:ae,getOwnPropertySymbols:le});var de=c(function(){O.f(1)});r(r.S+r.F*de,"Object",{getOwnPropertySymbols:function(z){return O.f(v(z))}}),V&&r(r.S+r.F*(!Q||c(function(){var z=F();return W([z])!="[null]"||W({a:z})!="{}"||W(Object(z))!="{}"})),"JSON",{stringify:function(z){for(var I,U,J=[z],Y=1;arguments.length>Y;)J.push(arguments[Y++]);if(U=I=J[1],(y(I)||z!==void 0)&&!H(z))return g(I)||(I=function(te,oe){if(typeof U=="function"&&(oe=U.call(this,te,oe)),!H(oe))return oe}),J[1]=I,W.apply(V,J)}}),F.prototype[P]||i(5)(F.prototype,P,F.prototype.valueOf),o(F,"Symbol"),o(Math,"Math",!0),o(e.JSON,"JSON",!0)},function(d,h,i){var e=i(17)("meta"),t=i(10),n=i(4),r=i(6).f,l=0,a=Object.isExtensible||function(){return!0},c=!i(15)(function(){return a(Object.preventExtensions({}))}),s=function(u){r(u,e,{value:{i:"O"+ ++l,w:{}}})},o=d.exports={KEY:e,NEED:!1,fastKey:function(u,f){if(!t(u))return typeof u=="symbol"?u:(typeof u=="string"?"S":"P")+u;if(!n(u,e)){if(!a(u))return"F";if(!f)return"E";s(u)}return u[e].i},getWeak:function(u,f){if(!n(u,e)){if(!a(u))return!0;if(!f)return!1;s(u)}return u[e].w},onFreeze:function(u){return c&&o.NEED&&a(u)&&!n(u,e)&&s(u),u}}},function(d,h,i){var e=i(30),t=i(54),n=i(37);d.exports=function(r){var l=e(r),a=t.f;if(a)for(var c,s=a(r),o=n.f,u=0;s.length>u;)o.call(r,c=s[u++])&&l.push(c);return l}},function(d,h,i){var e=i(52);d.exports=Array.isArray||function(t){return e(t)=="Array"}},function(d,h,i){var e=i(8),t=i(55).f,n={}.toString,r=typeof window=="object"&&window&&Object.getOwnPropertyNames?Object.getOwnPropertyNames(window):[];d.exports.f=function(l){return r&&n.call(l)=="[object Window]"?function(a){try{return t(a)}catch{return r.slice()}}(l):t(e(l))}},function(d,h,i){var e=i(37),t=i(16),n=i(8),r=i(28),l=i(4),a=i(47),c=Object.getOwnPropertyDescriptor;h.f=i(7)?c:function(s,o){if(s=n(s),o=r(o,!0),a)try{return c(s,o)}catch{}if(l(s,o))return t(!e.f.call(s,o),s[o])}},function(d,h){},function(d,h,i){i(36)("asyncIterator")},function(d,h,i){i(36)("observable")},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0});var e=119,t=120,n=121,r=122,l=123,a=66,c=73,s=72,o=85,u=68,f=77,p=81,_=79,m=76,g=83,k=90,y=89,v=67,b=84,w=82,T=8,j=9,S=13,x=97,O=98,C=99,E=100,A=101,$=102,N=49,F=50,V=51,W=52,R=53,P=54;h.keydownListen=function(M){M.shortCut&&M.$el.addEventListener("keydown",function(L){if(L.ctrlKey||L.metaKey||L.altKey||L.shiftKey)if(!L.ctrlKey&&!L.metaKey||L.altKey||L.shiftKey){if((L.ctrlKey||L.metaKey)&&L.altKey&&!L.shiftKey)switch(L.keyCode){case g:L.preventDefault(),M.toolbar_left_click("superscript");break;case o:L.preventDefault(),M.toolbar_left_click("ul");break;case m:L.preventDefault(),M.toolbar_left_click("imagelink");break;case v:L.preventDefault(),M.toolbar_left_click("code");break;case b:L.preventDefault(),M.toolbar_left_click("table")}else if((L.ctrlKey||L.metaKey)&&L.shiftKey&&!L.altKey)switch(L.keyCode){case g:L.preventDefault(),M.toolbar_left_click("subscript");break;case u:L.preventDefault(),M.toolbar_left_click("strikethrough");break;case m:L.preventDefault(),M.toolbar_left_click("alignleft");break;case w:L.preventDefault(),M.toolbar_left_click("alignright");break;case v:L.preventDefault(),M.toolbar_left_click("aligncenter")}else if(!L.ctrlKey&&!L.metaKey&&L.shiftKey&&!L.altKey)switch(L.keyCode){case j:M.$refs.toolbar_left.s_img_link_open||(L.preventDefault(),M.unInsertTab())}}else switch(L.keyCode){case a:L.preventDefault(),M.toolbar_left_click("bold");break;case c:L.preventDefault(),M.toolbar_left_click("italic");break;case s:L.preventDefault(),M.toolbar_left_click("header");break;case o:L.preventDefault(),M.toolbar_left_click("underline");break;case u:L.preventDefault(),M.toolbar_left_click("removeLine");break;case f:L.preventDefault(),M.toolbar_left_click("mark");break;case p:L.preventDefault(),M.toolbar_left_click("quote");break;case _:L.preventDefault(),M.toolbar_left_click("ol");break;case m:L.preventDefault(),M.toolbar_left_click("link");break;case g:L.preventDefault(),M.toolbar_left_click("save");break;case k:L.preventDefault(),M.toolbar_left_click("undo");break;case y:L.preventDefault(),M.toolbar_left_click("redo");break;case T:L.preventDefault(),M.toolbar_left_click("trash");break;case x:L.preventDefault(),M.toolbar_left_click("header1");break;case O:L.preventDefault(),M.toolbar_left_click("header2");break;case C:L.preventDefault(),M.toolbar_left_click("header3");break;case E:L.preventDefault(),M.toolbar_left_click("header4");break;case A:L.preventDefault(),M.toolbar_left_click("header5");break;case $:L.preventDefault(),M.toolbar_left_click("header6");break;case N:L.preventDefault(),M.toolbar_left_click("header1");break;case F:L.preventDefault(),M.toolbar_left_click("header2");break;case V:L.preventDefault(),M.toolbar_left_click("header3");break;case W:L.preventDefault(),M.toolbar_left_click("header4");break;case R:L.preventDefault(),M.toolbar_left_click("header5");break;case P:L.preventDefault(),M.toolbar_left_click("header6")}else switch(L.keyCode){case e:M.toolbars.navigation&&(L.preventDefault(),M.toolbar_right_click("navigation"));break;case t:M.toolbars.preview&&(L.preventDefault(),M.toolbar_right_click("preview"));break;case n:M.toolbars.fullscreen&&(L.preventDefault(),M.toolbar_right_click("fullscreen"));break;case r:M.toolbars.readmodel&&(L.preventDefault(),M.toolbar_right_click("read"));break;case l:M.toolbars.subfield&&(L.preventDefault(),M.toolbar_right_click("subfield"));break;case j:M.$refs.toolbar_left.s_img_link_open||(L.preventDefault(),M.insertTab());break;case S:M.$refs.toolbar_left.s_img_link_open?(L.preventDefault(),M.$refs.toolbar_left.$imgLinkAdd()):M.insertEnter(L)}})}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.default={agate:1,androidstudio:1,"arduino-light":1,arta:1,ascetic:1,"atom-one-dark":1,"atom-one-light":1,"brown-paper":1,"codepen-embed":1,"color-brewer":1,dark:1,default:1,docco:1,far:1,foundation:1,github:1,googlecode:1,grayscale:1,hybrid:1,idea:1,"ir-black":1,magula:1,"mono-blue":1,"monokai-sublime":1,monokai:1,obsidian:1,"paraiso-dark":1,"paraiso-light":1,pojoaque:1,purebasic:1,rainbow:1,routeros:1,"school-book":1,sunburst:1,"tomorrow-night-blue":1,"tomorrow-night-bright":1,vs:1,vs2015:1,xcode:1,xt256:1,"a11y-dark":1,"a11y-light":1,"an-old-hope":1,"atom-one-dark-reasonable":1,"brown-pap":1,devibeans:1,"github-dark":1,"github-dark-dimmed":1,gml:1,"gradient-dark":1,"gradient-light":1,"isbl-editor-dark":1,"isbl-editor-light":1,"kimbie-dark":1,"kimbie-light":1,lightfair:1,lioshi:1,"night-owl":1,"nnfx-dark":1,"nnfx-light":1,nord:1,pojo:1,"qtcreator-dark":1,"qtcreator-light":1,"shades-of-purple":1,srcery:1,"stackoverflow-dark":1,"stackoverflow-light":1}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0});var e,t=i(25),n=(e=t)&&e.__esModule?e:{default:e};h.p_ObjectCopy_DEEP=function r(l,a){for(var c in a){var s=(0,n.default)(a[c]);!l[c]||s!=="Object"&&s!=="object"?l[c]=a[c]:l[c]=r(l[c],a[c])}return l},h.p_urlParse=function(){var r=window.location.search,l={},a=r.match(/[?&][^?&]+=[^?&]+/g);return a&&a.forEach(function(c){var s=c.substring(1).split("="),o=decodeURIComponent(s[0]),u=decodeURIComponent(s[1]);l[o]=u}),l},h.stopEvent=function(r){r&&(r.preventDefault&&r.preventDefault(),r.stopPropagation&&r.stopPropagation())}},function(d,h,i){function e(o){o.d_history_index>0&&o.d_history_index--,o.$nextTick(function(){var u=o.textarea_selectionEnds[o.d_history_index];o.getTextareaDom().selectionStart=u,o.getTextareaDom().selectionEnd=u}),o.getTextareaDom().focus()}function t(o){o.d_history_index<o.d_history.length-1&&o.d_history_index++,o.$nextTick(function(){var u=o.textarea_selectionEnds[o.d_history_index];o.getTextareaDom().selectionStart=u,o.getTextareaDom().selectionEnd=u}),o.getTextareaDom().focus()}function n(o){o.d_value="",o.getTextareaDom().focus()}function r(o){o.save(o.d_value,o.d_render)}function l(o){o.insertOl()}function a(o){o.insertUl()}function c(o){o.removeLine()}function s(o){o.insertCodeBlock()}Object.defineProperty(h,"__esModule",{value:!0}),h.toolbar_left_addlink=function(o,u,f,p){var _={prefix:o==="link"?"["+u+"](":"!["+u+"](",subfix:")",str:f};p.insertText(p.getTextareaDom(),_)},h.toolbar_left_click=function(o,u){var f={bold:{prefix:"**",subfix:"**",str:u.d_words.tl_bold},italic:{prefix:"*",subfix:"*",str:u.d_words.tl_italic},header:{prefix:"# ",subfix:"",str:u.d_words.tl_header},header1:{prefix:"# ",subfix:"",str:u.d_words.tl_header_one},header2:{prefix:"## ",subfix:"",str:u.d_words.tl_header_two},header3:{prefix:"### ",subfix:"",str:u.d_words.tl_header_three},header4:{prefix:"#### ",subfix:"",str:u.d_words.tl_header_four},header5:{prefix:"##### ",subfix:"",str:u.d_words.tl_header_five},header6:{prefix:"###### ",subfix:"",str:u.d_words.tl_header_six},underline:{prefix:"++",subfix:"++",str:u.d_words.tl_underline},strikethrough:{prefix:"~~",subfix:"~~",str:u.d_words.tl_strikethrough},mark:{prefix:"==",subfix:"==",str:u.d_words.tl_mark},superscript:{prefix:"^",subfix:"^",str:u.d_words.tl_superscript},subscript:{prefix:"~",subfix:"~",str:u.d_words.tl_subscript},quote:{prefix:"> ",subfix:"",str:u.d_words.tl_quote},link:{prefix:"[](",subfix:")",str:u.d_words.tl_link},imagelink:{prefix:"![](",subfix:")",str:u.d_words.tl_image},table:{prefix:"",subfix:"",str:`|column1|column2|column3|
|-|-|-|
|content1|content2|content3|
`},aligncenter:{prefix:`::: hljs-center

`,subfix:`

:::
`,str:u.d_words.tl_aligncenter},alignright:{prefix:`::: hljs-right

`,subfix:`

:::
`,str:u.d_words.tl_alignright},alignleft:{prefix:`::: hljs-left

`,subfix:`

:::
`,str:u.d_words.tl_alignleft}};f.hasOwnProperty(o)&&u.insertText(u.getTextareaDom(),f[o]);var p={undo:e,redo:t,trash:n,save:r,ol:l,ul:a,removeLine:c,code:s};p.hasOwnProperty(o)&&p[o](u)}},function(d,h,i){function e(s){s.s_html_code=!s.s_html_code,s.htmlcode&&s.htmlcode(s.s_html_code,s.d_value)}function t(s){s.s_help=!s.s_help,s.helptoggle&&s.helptoggle(s.s_help,s.d_value)}function n(s){var o=s.$refs.vReadModel;o.requestFullscreen?o.requestFullscreen():o.mozRequestFullScreen?o.mozRequestFullScreen():o.webkitRequestFullscreen?o.webkitRequestFullscreen():o.msRequestFullscreen&&o.msRequestFullscreen()}function r(s){s.s_preview_switch=!s.s_preview_switch,s.previewtoggle&&s.previewtoggle(s.s_preview_switch,s.d_value)}function l(s){s.s_fullScreen=!s.s_fullScreen,s.fullscreen&&s.fullscreen(s.s_fullScreen,s.d_value)}function a(s){s.s_subfield=!s.s_subfield,s.s_preview_switch=s.s_subfield,s.previewtoggle&&s.previewtoggle(s.s_preview_switch,s.d_value),s.subfieldtoggle&&s.subfieldtoggle(s.s_subfield,s.d_value)}function c(s){s.s_navigation=!s.s_navigation,s.s_navigation&&(s.s_preview_switch=!0),s.navigationtoggle&&s.navigationtoggle(s.s_navigation,s.d_value),s.s_navigation&&s.getNavigation(s,!1)}Object.defineProperty(h,"__esModule",{value:!0}),h.toolbar_right_click=function(s,o){var u={help:t,html:e,read:n,preview:r,fullscreen:l,navigation:c,subfield:a};u.hasOwnProperty(s)&&u[s](o)}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.CONFIG=void 0;var e=v(i(116)),t=v(i(117)),n=v(i(118)),r=v(i(119)),l=v(i(120)),a=v(i(121)),c=v(i(122)),s=v(i(123)),o=(v(i(124)),v(i(125))),u=v(i(126)),f=v(i(127)),p=v(i(128)),_=v(i(129)),m=v(i(130)),g=v(i(131)),k=v(i(132)),y=v(i(133));function v(b){return b&&b.__esModule?b:{default:b}}h.CONFIG={"help_zh-CN":e.default,"help_zh-TW":t.default,"help_pt-BR":l.default,help_en:n.default,help_fr:r.default,help_ru:a.default,help_de:c.default,help_ja:s.default,"words_zh-CN":o.default,"words_zh-TW":u.default,"words_pt-BR":_.default,words_en:f.default,words_fr:p.default,words_ru:m.default,words_de:g.default,words_ja:k.default,words_kr:y.default,langList:["en","zh-CN","zh-TW","fr","pt-BR","ru","de","ja","kr"],toolbars:{bold:!0,italic:!0,header:!0,underline:!0,strikethrough:!0,mark:!0,superscript:!0,subscript:!0,quote:!0,ol:!0,ul:!0,link:!0,imagelink:!0,code:!0,table:!0,undo:!0,redo:!0,trash:!0,save:!0,alignleft:!0,aligncenter:!0,alignright:!0,navigation:!0,subfield:!0,fullscreen:!0,readmodel:!0,htmlcode:!0,help:!0,preview:!0}}},function(d,h){d.exports=`@[toc](目录)\r
\r
Markdown 语法简介\r
=============\r
> [语法详解](http://commonmark.org/help/)\r
\r
## **目录**\r
\`\`\`\r
@[toc](目录)\r
\`\`\`\r
\r
## **粗体**\r
\`\`\`\r
**粗体**\r
__粗体__\r
\`\`\`\r
## *斜体*\r
\`\`\`\r
*斜体*\r
_斜体_\r
\`\`\`\r
## 标题\r
\`\`\`\r
# 一级标题 #\r
一级标题\r
====\r
## 二级标题 ##\r
二级标题\r
----\r
### 三级标题 ###\r
#### 四级标题 ####\r
##### 五级标题 #####\r
###### 六级标题 ######\r
\`\`\`\r
## 分割线\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^上^角~下~标\r
\`\`\`\r
上角标 x^2^\r
下角标 H~2~0\r
\`\`\`\r
## ++下划线++ ~~中划线~~\r
\`\`\`\r
++下划线++\r
~~中划线~~\r
\`\`\`\r
## ==标记==\r
\`\`\`\r
==标记==\r
\`\`\`\r
## 段落引用\r
\`\`\`\r
> 一级\r
>> 二级\r
>>> 三级\r
...\r
\`\`\`\r
\r
## 列表\r
\`\`\`\r
有序列表\r
1.\r
2.\r
3.\r
...\r
无序列表\r
-\r
-\r
...\r
\`\`\`\r
\r
## 任务列表\r
\r
- [x] 已完成任务\r
- [ ] 未完成任务\r
\r
\`\`\`\r
- [x] 已完成任务\r
- [ ] 未完成任务\r
\`\`\`\r
\r
## 链接\r
\`\`\`\r
[链接](www.baidu.com)\r
![图片描述](http://www.image.com)\r
\`\`\`\r
## 代码段落\r
\\\`\`\` type\r
\r
代码段落\r
\r
\\\`\`\`\r
\r
\\\` 代码块 \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
## 表格(table)\r
\`\`\`\r
| 标题1 | 标题2 | 标题3 |\r
| :--  | :--: | ----: |\r
| 左对齐 | 居中 | 右对齐 |\r
| ---------------------- | ------------- | ----------------- |\r
\`\`\`\r
| 标题1 | 标题2 | 标题3 |\r
| :--  | :--: | ----: |\r
| 左对齐 | 居中 | 右对齐 |\r
| ---------------------- | ------------- | ----------------- |\r
## 脚注(footnote)\r
\`\`\`\r
hello[^hello]\r
\`\`\`\r
\r
见底部脚注[^hello]\r
\r
[^hello]: 一个注脚\r
\r
## 表情(emoji)\r
[参考网站: https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$公式\r
\r
我们可以渲染公式例如：$x_i + y_i = z_i$和$\\sum_{i=1}^n a_i=0$\r
我们也可以单行渲染\r
$$\\sum_{i=1}^n a_i=0$$\r
具体可参照[katex文档](http://www.intmath.com/cg5/katex-mathjax-comparison.php)和[katex支持的函数](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)以及[latex文档](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
## 布局\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`居左\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`居中\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`居右\`\r
\`:::\`\r
:::\r
\r
## 定义\r
\r
术语一\r
\r
:   定义一\r
\r
包含有*行内标记*的术语二\r
\r
:   定义二\r
\r
        {一些定义二的文字或代码}\r
\r
    定义二的第三段\r
\r
\`\`\`\r
术语一\r
\r
:   定义一\r
\r
包含有*行内标记*的术语二\r
\r
:   定义二\r
\r
        {一些定义二的文字或代码}\r
\r
    定义二的第三段\r
\r
\`\`\`\r
\r
## abbr\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
HTML 规范由 W3C 维护\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
HTML 规范由 W3C 维护\r
\`\`\`\r
\r
`},function(d,h){d.exports=`@[toc](目錄)\r
\r
Markdown 語法簡介\r
=============\r
> [語法詳解](http://commonmark.org/help/)\r
\r
## **粗體**\r
\`\`\`\r
**粗體**\r
__粗體__\r
\`\`\`\r
## *斜體*\r
\`\`\`\r
*斜體*\r
_斜體_\r
\`\`\`\r
## 標題\r
\`\`\`\r
# 一級標題 #\r
一級標題\r
====\r
## 二級標題 ##\r
二級標題\r
----\r
### 三級標題 ###\r
#### 四級標題 ####\r
##### 五級標題 #####\r
###### 六級標題 ######\r
\`\`\`\r
## 分割線\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^上^角~下~標\r
\`\`\`\r
上角標 x^2^\r
下角標 H~2~0\r
\`\`\`\r
## ++下劃線++ ~~中劃線~~\r
\`\`\`\r
++下劃線++\r
~~中劃線~~\r
\`\`\`\r
## ==標記==\r
\`\`\`\r
==標記==\r
\`\`\`\r
## 段落引用\r
\`\`\`\r
> 一級\r
>> 二級\r
>>> 三級\r
...\r
\`\`\`\r
\r
## 列表\r
\`\`\`\r
有序列表\r
1.\r
2.\r
3.\r
...\r
無序列表\r
-\r
-\r
...\r
\`\`\`\r
\r
## 任務列表\r
\r
- [x] 已完成任務\r
- [ ] 未完成任務\r
\r
\`\`\`\r
- [x] 已完成任務\r
- [ ] 未完成任務\r
\`\`\`\r
\r
## 鏈接\r
\`\`\`\r
[鏈接](www.baidu.com)\r
![圖片描述](http://www.image.com)\r
\`\`\`\r
## 代碼段落\r
\\\`\`\` type\r
\r
代碼段落\r
\r
\\\`\`\`\r
\r
\\\` 代碼塊 \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
## 表格(table)\r
\`\`\`\r
| 標題1 | 標題2 | 標題3 |\r
| :--  | :--: | ----: |\r
| 左對齊 | 居中 | 右對齊 |\r
| ---------------------- | ------------- | ----------------- |\r
\`\`\`\r
| 標題1 | 標題2 | 標題3 |\r
| :--  | :--: | ----: |\r
| 左對齊 | 居中 | 右對齊 |\r
| ---------------------- | ------------- | ----------------- |\r
## 腳註(footnote)\r
\`\`\`\r
hello[^hello]\r
\`\`\`\r
\r
見底部腳註[^hello]\r
\r
[^hello]: 一個註腳\r
\r
## 表情(emoji)\r
[參考網站: https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$公式\r
\r
我們可以渲染公式例如：$x_i + y_i = z_i$和$\\sum_{i=1}^n a_i=0$\r
我們也可以單行渲染\r
$$\\sum_{i=1}^n a_i=0$$\r
具體可參照[katex文檔](http://www.intmath.com/cg5/katex-mathjax-comparison.php)和[katex支持的函數](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)以及[latex文檔](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
## 布局\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`居左\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`居中\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`居右\`\r
\`:::\`\r
:::\r
\r
## 定義\r
\r
術語一\r
\r
:   定義一\r
\r
包含有*行內標記*的術語二\r
\r
:   定義二\r
\r
        {一些定義二的文字或代碼}\r
\r
    定義二的第三段\r
\r
\`\`\`\r
術語一\r
\r
:   定義一\r
\r
包含有*行內標記*的術語二\r
\r
:   定義二\r
\r
        {一些定義二的文字或代碼}\r
\r
    定義二的第三段\r
\r
\`\`\`\r
\r
## abbr\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
HTML 規範由 W3C 維護\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
HTML 規範由 W3C 維護\r
\`\`\`\r
\r
`},function(d,h){d.exports=`@[toc](Catalog)\r
\r
Markdown Guide\r
===\r
> Detailed: [http://commonmark.org/help/](http://commonmark.org/help/)\r
\r
## **Bold**\r
\`\`\`\r
**bold**\r
__bold__\r
\`\`\`\r
## *Italic*\r
\`\`\`\r
*italic*\r
_italic_\r
\`\`\`\r
## Header\r
\`\`\`\r
# h1 #\r
h1\r
====\r
## h2 ##\r
h2\r
----\r
### h3 ###\r
#### h4 ####\r
##### h5 #####\r
###### h6 ######\r
\`\`\`\r
## Dividing line\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^Super^script & ~Sub~script\r
\`\`\`\r
super x^2^\r
sub H~2~0\r
\`\`\`\r
## ++Underline++ & ~~Strikethrough~~\r
\`\`\`\r
++underline++\r
~~strikethrough~~\r
\`\`\`\r
## ==Mark==\r
\`\`\`\r
==mark==\r
\`\`\`\r
## Quote\r
\r
\`\`\`\r
> quote 1\r
>> quote 2\r
>>> quote 3\r
...\r
\`\`\`\r
\r
## List\r
\`\`\`\r
ol\r
1.\r
2.\r
3.\r
...\r
\r
ul\r
-\r
-\r
...\r
\`\`\`\r
\r
## Todo List\r
\r
- [x] task 1\r
- [ ] task 2\r
\r
\`\`\`\r
- [x] task 1\r
- [ ] task 2\r
\`\`\`\r
\r
## Link\r
\`\`\`\r
Text Link\r
[Text](www.baidu.com)\r
\r
Image Link\r
![Text](http://www.image.com)\r
\`\`\`\r
## Code\r
\\\`\`\` type\r
\r
code block\r
\r
\\\`\`\`\r
\r
\\\` code \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
\r
## Table\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
| ---------------------- | ------------- | ----------------- |\r
## Footnote\r
\`\`\`\r
hello[^hello]\r
\`\`\`\r
\r
Look at the bottom[^hello]\r
\r
[^hello]: footnote\r
\r
## Emojis\r
Detailed: [https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$ Mathematics\r
\r
We can render formulas for example：$x_i + y_i = z_i$ and $\\sum_{i=1}^n a_i=0$\r
We can also single-line rendering\r
$$\\sum_{i=1}^n a_i=0$$\r
Detailed: [katex](http://www.intmath.com/cg5/katex-mathjax-comparison.php)和[katex function](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)以及[latex](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
## Layout\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`left\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`center\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`right\`\r
\`:::\`\r
:::\r
\r
## deflist\r
\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
\r
## abbr\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
`},function(d,h){d.exports=`@[toc](Catalogue)\r
\r
Guide Markdown\r
==============\r
> Détail : [http://commonmark.org/help/](http://commonmark.org/help/)\r
\r
## **Bold**\r
\`\`\`\r
**bold**\r
__bold__\r
\`\`\`\r
## *Italic*\r
\`\`\`\r
*italic*\r
_italic_\r
\`\`\`\r
## Header\r
\`\`\`\r
# h1 #\r
h1\r
====\r
## h2 ##\r
h2\r
----\r
### h3 ###\r
#### h4 ####\r
##### h5 #####\r
###### h6 ######\r
\`\`\`\r
## Dividing line\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^Super^script & ~Sub~script\r
\`\`\`\r
super x^2^\r
sub H~2~0\r
\`\`\`\r
## ++Underline++ & ~~Strikethrough~~\r
\`\`\`\r
++underline++\r
~~strikethrough~~\r
\`\`\`\r
## ==Mark==\r
\`\`\`\r
==mark==\r
\`\`\`\r
## Quote\r
\r
\`\`\`\r
> quote 1\r
>> quote 2\r
>>> quote 3\r
...\r
\`\`\`\r
\r
## List\r
\`\`\`\r
ol\r
1.\r
2.\r
3.\r
...\r
\r
ul\r
-\r
-\r
...\r
\`\`\`\r
## Link\r
\r
## Todo List\r
\r
- [x] Équipe 1\r
- [ ] Équipe 2\r
\r
\`\`\`\r
- [x] Équipe 1\r
- [ ] Équipe 2\r
\`\`\`\r
\r
\`\`\`\r
Text Link\r
[Text](www.baidu.com)\r
\r
Image Link\r
![Text](http://www.image.com)\r
\`\`\`\r
## Code\r
\\\`\`\` type\r
\r
code block\r
\r
\\\`\`\`\r
\r
\\\` code \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
\r
## Table\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
| ---------------------- | ------------- | ----------------- |\r
## Footnote\r
\`\`\`\r
hello[^hello]\r
\`\`\`\r
\r
Look at the bottom[^hello]\r
\r
[^hello]: footnote\r
\r
## Emojis\r
Detailed: [https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$ Mathematics\r
\r
We can render formulas for example：$x_i + y_i = z_i$ and $\\sum_{i=1}^n a_i=0$\r
We can also single-line rendering\r
$$\\sum_{i=1}^n a_i=0$$\r
Detailed: [katex](http://www.intmath.com/cg5/katex-mathjax-comparison.php)和[katex function](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)以及[latex](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
## Layout\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`left\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`center\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`right\`\r
\`:::\`\r
:::\r
\r
## deflist\r
\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
\r
## abbr\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
`},function(d,h){d.exports=`@[toc](Directory)\r
\r
Guia Markdown\r
===\r
> Detalhes: [http://commonmark.org/help/](http://commonmark.org/help/)\r
\r
## **Negrito**\r
\`\`\`\r
**negrito**\r
__negrito__\r
\`\`\`\r
## *Itálico*\r
\`\`\`\r
*itálico*\r
_itálico_\r
\`\`\`\r
## Cabeçalho\r
\`\`\`\r
# h1 #\r
h1\r
====\r
## h2 ##\r
h2\r
----\r
### h3 ###\r
#### h4 ####\r
##### h5 #####\r
###### h6 ######\r
\`\`\`\r
## Linha Divisora\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^Sobre^scrito & ~Sub~scrito\r
\`\`\`\r
sobre x^2^\r
sub H~2~0\r
\`\`\`\r
## ++Sublinhar++ & ~~Tachar~~\r
\`\`\`\r
++sublinhar++\r
~~tachar~~\r
\`\`\`\r
## ==Marcador==\r
\`\`\`\r
==marcador==\r
\`\`\`\r
## Citação\r
\r
\`\`\`\r
> citação 1\r
>> citação 2\r
>>> citação 3\r
...\r
\`\`\`\r
\r
## Listas\r
\`\`\`\r
lista Numerada\r
1.\r
2.\r
3.\r
...\r
\r
lista com marcadores\r
-\r
-\r
...\r
\`\`\`\r
\r
## Todo Listas\r
\r
- [x] Tarefa 1\r
- [ ] Tarefa 2\r
\r
\`\`\`\r
- [x] Tarefa 1\r
- [ ] Tarefa 2\r
\`\`\`\r
\r
## Link\r
\`\`\`\r
Link Texto\r
[Text](www.baidu.com)\r
\r
Link Imagem\r
![Text](http://www.image.com)\r
\`\`\`\r
## Código\r
\\\`\`\` tipo\r
\r
bloco de código\r
\r
\\\`\`\`\r
\r
\\\` código \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
\r
## Tabela\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| esquerda | centro | direita |\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| esquerda | centro | direita |\r
| ---------------------- | ------------- | ----------------- |\r
## Rodapé\r
\`\`\`\r
olá[^olá]\r
\`\`\`\r
\r
Olhe para baixo[^olá]\r
\r
[^olá]: rodapé\r
\r
## Emojis\r
Detalhes: [https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$ Mathematics\r
\r
Podemos mostrar fórmulas por exemplo：$x_i + y_i = z_i$ and $\\sum_{i=1}^n a_i=0$\r
Podemos também mostrar em uma única linha:\r
$$\\sum_{i=1}^n a_i=0$$\r
Detalhes: [katex](http://www.intmath.com/cg5/katex-mathjax-comparison.php)和[katex function](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)以及[latex](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
## Layout\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`esquerda\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`centro\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`direita\`\r
\`:::\`\r
:::\r
\r
## Definições\r
\r
Termo 1\r
\r
:   Definição 1\r
\r
Termo 2 com *markup inline*\r
\r
:   Definição 2\r
\r
        { um pouco de código, parte da Definição 2 }\r
\r
    Terceiro parágrafo da definição 2.\r
\r
\`\`\`\r
Termo 1\r
\r
:   Definição 1\r
\r
Termo 2 com *markup inline*\r
\r
:   Definição 2\r
\r
        { um pouco de código, parte da Definição 2 }\r
\r
    Terceiro parágrafo da definição 2.\r
\r
\`\`\`\r
\r
## Abreviações\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
A especificação HTML\r
é mantida pela W3C.\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
é mantida pela W3C.\r
\`\`\`\r
`},function(d,h){d.exports=`@[toc](Catalog)  \r
  \r
Markdown помощь  \r
===  \r
> Подробнее: [http://commonmark.org/help/](http://commonmark.org/help/)  \r
  \r
## **Полужирный**  \r
\`\`\`  \r
**Полужирный**  \r
__Полужирный__  \r
\`\`\`  \r
## *Курсив*  \r
\`\`\`  \r
*Курсив*  \r
_Курсив_  \r
\`\`\`  \r
## Заголовок  \r
\`\`\`  \r
# h1 #  \r
h1  \r
====  \r
## h2 ##  \r
h2  \r
----  \r
### h3 ###  \r
#### h4 ####  \r
##### h5 #####  \r
###### h6 ######  \r
\`\`\`  \r
## Разделительная линия  \r
\`\`\`  \r
***  \r
---  \r
\`\`\`  \r
****  \r
## ^Верхний^индекс & ~Нижний~индекс  \r
\`\`\`  \r
верхний x^2^  \r
нижний H~2~0  \r
\`\`\`  \r
## ++Подчеркнутый++ & ~~Зачеркнутый~~  \r
\`\`\`  \r
++Подчеркнутый++  \r
~~Зачеркнутый~~  \r
\`\`\`  \r
## ==Отметка==  \r
\`\`\`  \r
==Отметка==  \r
\`\`\`  \r
## Цитата  \r
  \r
\`\`\`  \r
> Цитата  \r
>> Цитата 2  \r
>>> Цитата 3  \r
...  \r
\`\`\`  \r
  \r
## Список  \r
\`\`\`  \r
ol  \r
1.  \r
2.  \r
3.  \r
...  \r
  \r
ul  \r
-  \r
-  \r
...  \r
\`\`\`  \r
  \r
## Список задач  \r
  \r
- [x] Задача 1  \r
- [ ] Задача 2  \r
  \r
\`\`\`  \r
- [x] Задача 1  \r
- [ ] Задача 2  \r
\`\`\`  \r
  \r
## Ссылка  \r
\`\`\`  \r
Ссылка  \r
[Текст](www.baidu.com)  \r
  \r
Ссылка изображения  \r
![Текст](http://www.image.com)  \r
\`\`\`  \r
## Код  \r
\\\`\`\` type  \r
  \r
code block  \r
  \r
\\\`\`\`  \r
  \r
\\\` code \\\`  \r
  \r
\`\`\`c++  \r
int main()  \r
{  \r
 printf("hello world!");}  \r
\`\`\`  \r
\`code\`  \r
  \r
## Таблица  \r
\`\`\`  \r
| th1 | th2 | th3 |  \r
| :--  | :--: | ----: |  \r
| left | center | right |  \r
\`\`\`  \r
| th1 | th2 | th3 |  \r
| :--  | :--: | ----: |  \r
| left | center | right |  \r
| ---------------------- | ------------- | ----------------- |  \r
## Сноска  \r
\`\`\`  \r
Привет[^Привет]  \r
\`\`\`  \r
  \r
Тут что-то непонятное[^Привет]  \r
  \r
[^Привет]: А тут объяснение  \r
  \r
## Emojis  \r
Подробнее: [https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)  \r
\`\`\`  \r
:laughing:  \r
:blush:  \r
:smiley:  \r
:)  \r
...  \r
\`\`\`  \r
:laughing::blush::smiley::)  \r
  \r
## $\\KaTeX$ Mathematics  \r
  \r
Можно выводить такие формулы：$x_i + y_i = z_i$ and $\\sum_{i=1}^n a_i=0$  \r
А также в одну строку:\r
$$\\sum_{i=1}^n a_i=0$$  \r
Подробнее: \r
- [katex](http://www.intmath.com/cg5/katex-mathjax-comparison.php)\r
- [katex function](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)\r
- [latex](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)  \r
  \r
## Разметка\r
  \r
::: hljs-left  \r
\`::: hljs-left\`  \r
\`left\`  \r
\`:::\`  \r
:::  \r
  \r
::: hljs-center  \r
\`::: hljs-center\`  \r
\`center\`  \r
\`:::\`  \r
:::  \r
  \r
::: hljs-right  \r
\`::: hljs-right\`  \r
\`right\`  \r
\`:::\`  \r
:::  \r
  \r
## Список определений\r
  \r
Термин 1  \r
  \r
:   Определение 1  \r
  \r
Термин  2 с использованием *разметки*\r
  \r
:   Определение 2  \r
  \r
 { Какой-нибудь код, часть определения 2 }  \r
 Третий параграф определения 2.  \r
\`\`\`  \r
Термин 1  \r
  \r
:   Определение 1  \r
  \r
Термин  2 с использованием *разметки*\r
  \r
:   Определение 2  \r
  \r
 { Какой-нибудь код, часть определения 2 }  \r
 Третий параграф определения 2.  \r
\`\`\`  \r
  \r
## Сокращения\r
*[HTML]: Hyper Text Markup Language  \r
*[W3C]:  World Wide Web Consortium  \r
The HTML specification  \r
is maintained by the W3C.  \r
\`\`\`  \r
*[HTML]: Hyper Text Markup Language  \r
*[W3C]:  World Wide Web Consortium  \r
The HTML specification  \r
is maintained by the W3C.  \r
\`\`\`\r
`},function(d,h){d.exports=`@[toc](Catalog)\r
\r
Markdown Handbuch\r
===\r
> Details: [http://commonmark.org/help/](http://commonmark.org/help/)\r
\r
## **Fett**\r
\`\`\`\r
**fett**\r
__fett__\r
\`\`\`\r
## *Kursiv*\r
\`\`\`\r
*kursiv*\r
_kursiv_\r
\`\`\`\r
## Überschriften\r
\`\`\`\r
# h1 #\r
h1\r
====\r
## h2 ##\r
h2\r
----\r
### h3 ###\r
#### h4 ####\r
##### h5 #####\r
###### h6 ######\r
\`\`\`\r
## Trennlinien\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^Hoch^gestellt & ~Tief~gestellt\r
\`\`\`\r
hochgestellt x^2^\r
tiefgestellt H~2~0\r
\`\`\`\r
## ++Unterstrichen++ & ~~Durchgestrichen~~\r
\`\`\`\r
++unterstrichen++\r
~~durchgestrichen~~\r
\`\`\`\r
## ==Markiert==\r
\`\`\`\r
==markiert==\r
\`\`\`\r
## Zitat\r
\r
\`\`\`\r
> zitat 1\r
>> zitat 2\r
>>> zitat 3\r
...\r
\`\`\`\r
\r
## Liste\r
\`\`\`\r
ol\r
1.\r
2.\r
3.\r
...\r
\r
ul\r
-\r
-\r
...\r
\`\`\`\r
\r
## Todo Liste\r
\r
- [x] aufgabe 1\r
- [ ] aufgabe 2\r
\r
\`\`\`\r
- [x] aufgabe 1\r
- [ ] aufgabe 2\r
\`\`\`\r
\r
## Link\r
\`\`\`\r
Text Link\r
[Text](www.baidu.com)\r
\r
Link mit Bild\r
![Text](http://www.image.com)\r
\`\`\`\r
## Code\r
\\\`\`\` Typ\r
\r
Codeblock\r
\r
\\\`\`\`\r
\r
\\\` code \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
\r
## Tabelle\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| links | mitte | rechts |\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| links | mitte | rechts |\r
| ---------------------- | ------------- | ----------------- |\r
## Fußnote\r
\`\`\`\r
hallo[^hallo]\r
\`\`\`\r
\r
Schau zum unteren Rand[^hallo]\r
\r
[^hallo]: fussnote\r
\r
## Emojis\r
Details: [https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$ Mathematik\r
\r
Formeln lassen sich darstellen z.b. ：$x_i + y_i = z_i$ und $\\sum_{i=1}^n a_i=0$\r
Formeln können auf einer eigenen Zeile gerendert werden\r
$$\\sum_{i=1}^n a_i=0$$\r
Details: [katex](http://www.intmath.com/cg5/katex-mathjax-comparison.php)和[katex function](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)以及[latex](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
## Layout\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`links\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`mitte\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`rechts\`\r
\`:::\`\r
:::\r
\r
## Liste von Definitionen\r
\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 mit *inline markup*\r
\r
:   Definition 2\r
\r
        { ein wenig code, teil von Definition 2 }\r
\r
    Dritter Absatz von Definition 2.\r
\r
\`\`\`\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 mit *inline markup*\r
\r
:   Definition 2\r
\r
        { ein wenig code, teil von Definition 2 }\r
\r
    Dritter Absatz von Definition 2.\r
\r
\`\`\`\r
\r
## Abkürzungen\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
Die HTML Spezifikation\r
wird gepflegt vom W3C.\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
Die HTML Spezifikation\r
wird gepflegt vom W3C.\r
\`\`\`\r
`},function(d,h){d.exports=`@[toc](目次)\r
\r
Markdown 文法ガイド\r
===\r
> Detailed: [http://commonmark.org/help/](http://commonmark.org/help/)\r
\r
## **太字**\r
\`\`\`\r
**太字**\r
__太字__\r
\`\`\`\r
## *斜体*\r
\`\`\`\r
*斜体*\r
_斜体_\r
\`\`\`\r
## 見出し\r
\`\`\`\r
# h1 #\r
h1\r
====\r
## h2 ##\r
h2\r
----\r
### h3 ###\r
#### h4 ####\r
##### h5 #####\r
###### h6 ######\r
\`\`\`\r
## 横線\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^上付き^文字 & ~下付き~文字\r
\`\`\`\r
super x^2^\r
sub H~2~0\r
\`\`\`\r
## ++下線++ & ~~取り消し線~~\r
\`\`\`\r
++underline++\r
~~strikethrough~~\r
\`\`\`\r
## ==蛍光ペン==\r
\`\`\`\r
==mark==\r
\`\`\`\r
## 引用\r
\r
\`\`\`\r
> quote 1\r
>> quote 2\r
>>> quote 3\r
...\r
\`\`\`\r
\r
## リスト\r
\`\`\`\r
番号付きリスト\r
1.\r
2.\r
3.\r
...\r
\r
箇条書きリスト\r
-\r
-\r
...\r
\`\`\`\r
\r
## Todoリスト\r
\r
- [x] task 1\r
- [ ] task 2\r
\r
\`\`\`\r
- [x] task 1\r
- [ ] task 2\r
\`\`\`\r
\r
## リンク\r
\`\`\`\r
Text Link\r
[Text](www.baidu.com)\r
\r
Image Link\r
![Text](http://www.image.com)\r
\`\`\`\r
## コード\r
\\\`\`\` type\r
\r
code block\r
\r
\\\`\`\`\r
\r
\\\` code \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
\r
## 表\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
| ---------------------- | ------------- | ----------------- |\r
\r
## 脚注\r
\`\`\`\r
hello[^hello]\r
\`\`\`\r
\r
Look at the bottom[^hello]\r
\r
[^hello]: footnote\r
\r
## 絵文字\r
> Detailed: [https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$ 数式\r
> Detailed: [KaTeXマニュアル](http://www.intmath.com/cg5/katex-mathjax-comparison.php)、[KaTeX function](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX)、[LaTeXマニュアル](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
We can render formulas for example：$x_i + y_i = z_i$ and $\\sum_{i=1}^n a_i=0$  \r
We can also single-line rendering\r
$$\\sum_{i=1}^n a_i=0$$\r
\r
## レイアウト\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`left\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`center\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`right\`\r
\`:::\`\r
:::\r
\r
## 定義リスト\r
\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
\r
## abbr\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
`},function(d,h){d.exports=`@[toc](Catalog)\r
\r
\r
마크다운 가이드\r
===\r
> 자세히 보기: [http://commonmark.org/help/](http://commonmark.org/help/)\r
\r
## **볼드체(굵게)**\r
\`\`\`\r
**볼드체**\r
__볼드체__\r
\`\`\`\r
## *이탈릭체(기울임꼴)*\r
\`\`\`\r
*이탈릭체*\r
_이탈릭체_\r
\`\`\`\r
## 헤더\r
\`\`\`\r
# h1 #\r
h1\r
====\r
## h2 ##\r
h2\r
----\r
### h3 ###\r
#### h4 ####\r
##### h5 #####\r
###### h6 ######\r
\`\`\`\r
## 구분선\r
\`\`\`\r
***\r
---\r
\`\`\`\r
****\r
## ^위^첨자 & ~아래~첨자\r
\`\`\`\r
위첨자 x^2^\r
아래첨자 H~2~0\r
\`\`\`\r
## ++밑줄++ & ~~취소선~~\r
\`\`\`\r
++밑줄++\r
~~취소선~~\r
\`\`\`\r
## ==마커==\r
\`\`\`\r
==마커==\r
\`\`\`\r
## 인용\r
\r
\`\`\`\r
> quote 1\r
>> quote 2\r
>>> quote 3\r
...\r
\`\`\`\r
\r
## 리스트\r
\`\`\`\r
ol\r
1.\r
2.\r
3.\r
...\r
\r
ul\r
-\r
-\r
...\r
\`\`\`\r
\r
## 할일\r
\r
- [x] task 1\r
- [ ] task 2\r
\r
\`\`\`\r
- [x] task 1\r
- [ ] task 2\r
\`\`\`\r
\r
## 링크\r
\`\`\`\r
텍스트 링크\r
[Text](www.baidu.com)\r
\r
이미지 링크\r
![Text](http://www.image.com)\r
\`\`\`\r
## 코드블럭\r
\\\`\`\` type\r
\r
code block\r
\r
\\\`\`\`\r
\r
\\\` code \\\`\r
\r
\`\`\`c++\r
int main()\r
{\r
    printf("hello world!");\r
}\r
\`\`\`\r
\`code\`\r
\r
## 테이블\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
\`\`\`\r
| th1 | th2 | th3 |\r
| :--  | :--: | ----: |\r
| left | center | right |\r
| ---------------------- | ------------- | ----------------- |\r
## Footnote\r
\`\`\`\r
hello[^hello]\r
\`\`\`\r
\r
Look at the bottom[^hello]\r
\r
[^hello]: footnote\r
\r
## 이모티콘\r
Detailed: [https://www.webpagefx.com/tools/emoji-cheat-sheet/](https://www.webpagefx.com/tools/emoji-cheat-sheet/)\r
\`\`\`\r
:laughing:\r
:blush:\r
:smiley:\r
:)\r
...\r
\`\`\`\r
:laughing::blush::smiley::)\r
\r
## $\\KaTeX$ 수학공식\r
\r
우리는 다음과 같이 함수를 만들 수 있습니다.：$x_i + y_i = z_i$ and $\\sum_{i=1}^n a_i=0$\r
단일 항으로도 가능합니다.\r
$$\\sum_{i=1}^n a_i=0$$\r
Detailed: [katex](http://www.intmath.com/cg5/katex-mathjax-comparison.php) and [katex function](https://github.com/Khan/KaTeX/wiki/Function-Support-in-KaTeX) and [latex](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference)\r
\r
## 레이아웃\r
\r
::: hljs-left\r
\`::: hljs-left\`\r
\`left\`\r
\`:::\`\r
:::\r
\r
::: hljs-center\r
\`::: hljs-center\`\r
\`center\`\r
\`:::\`\r
:::\r
\r
::: hljs-right\r
\`::: hljs-right\`\r
\`right\`\r
\`:::\`\r
:::\r
\r
## deflist\r
\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
Term 1\r
\r
:   Definition 1\r
\r
Term 2 with *inline markup*\r
\r
:   Definition 2\r
\r
        { some code, part of Definition 2 }\r
\r
    Third paragraph of definition 2.\r
\r
\`\`\`\r
\r
## abbr\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
*[HTML]: Hyper Text Markup Language\r
*[W3C]:  World Wide Web Consortium\r
The HTML specification\r
is maintained by the W3C.\r
\`\`\`\r
`},function(d){d.exports=JSON.parse('{"start_editor":"开始编辑...","navigation_title":"导航目录","tl_bold":"粗体","tl_italic":"斜体","tl_header":"标题","tl_header_one":"一级标题","tl_header_two":"二级标题","tl_header_three":"三级标题","tl_header_four":"四级标题","tl_header_five":"五级标题","tl_header_six":"六级标题","tl_underline":"下划线","tl_strikethrough":"中划线","tl_mark":"标记","tl_superscript":"上角标","tl_subscript":"下角标","tl_quote":"段落引用","tl_ol":"有序列表","tl_ul":"无序列表","tl_link":"链接","tl_image":"添加图片链接","tl_code":"代码块","tl_table":"表格","tl_undo":"上一步","tl_redo":"下一步","tl_trash":"清空","tl_save":"保存","tl_navigation_on":"开启标题导航","tl_navigation_off":"关闭标题导航","tl_preview":"预览","tl_aligncenter":"居中","tl_alignleft":"居左","tl_alignright":"居右","tl_edit":"编辑","tl_single_column":"单栏","tl_double_column":"双栏","tl_fullscreen_on":"全屏编辑","tl_fullscreen_off":"退出全屏","tl_read":"沉浸式阅读","tl_html_on":"查看html文本","tl_html_off":"返回markdown文本","tl_help":"markdown语法帮助","tl_upload":"上传图片","tl_upload_remove":"删除","tl_popup_link_title":"添加链接","tl_popup_link_text":"链接描述","tl_popup_link_addr":"链接地址","tl_popup_img_link_title":"添加图片","tl_popup_img_link_text":"图片描述","tl_popup_img_link_addr":"图片链接","tl_popup_link_sure":"确定","tl_popup_link_cancel":"取消"}')},function(d){d.exports=JSON.parse('{"start_editor":"開始編輯...","navigation_title":"導航目錄","tl_bold":"粗體","tl_italic":"斜體","tl_header":"標題","tl_header_one":"一級標題","tl_header_two":"二級標題","tl_header_three":"三級標題","tl_header_four":"四級標題","tl_header_five":"五級標題","tl_header_six":"六級標題","tl_underline":"下劃線","tl_strikethrough":"中劃線","tl_mark":"標記","tl_superscript":"上角標","tl_subscript":"下角標","tl_quote":"段落引用","tl_ol":"有序列表","tl_ul":"無序列表","tl_link":"鏈接","tl_image":"添加圖片鏈接","tl_code":"代碼塊","tl_table":"表格","tl_undo":"上一步","tl_redo":"下一步","tl_trash":"清空","tl_save":"保存","tl_navigation_on":"開啟標題導航","tl_navigation_off":"關閉標題導航","tl_preview":"預覽","tl_aligncenter":"居中","tl_alignleft":"居左","tl_alignright":"居右","tl_edit":"編輯","tl_single_column":"單欄","tl_double_column":"雙欄","tl_fullscreen_on":"全屏編輯","tl_fullscreen_off":"退出全屏","tl_read":"沈浸式閱讀","tl_html_on":"查看html文本","tl_html_off":"返回markdown文本","tl_help":"markdown語法幫助","tl_upload":"上傳圖片","tl_upload_remove":"刪除","tl_popup_link_title":"添加鏈接","tl_popup_link_text":"鏈接描述","tl_popup_link_addr":"鏈接地址","tl_popup_img_link_title":"添加圖片","tl_popup_img_link_text":"圖片描述","tl_popup_img_link_addr":"圖片鏈接","tl_popup_link_sure":"確定","tl_popup_link_cancel":"取消"}')},function(d){d.exports=JSON.parse('{"start_editor":"Begin editing...","navigation_title":"Navigation","tl_bold":"Bold","tl_italic":"Italic","tl_header":"Header","tl_header_one":"Header 1","tl_header_two":"Header 2","tl_header_three":"Header 3","tl_header_four":"Header 4","tl_header_five":"Header 5","tl_header_six":"Header 6","tl_underline":"Underline","tl_strikethrough":"Strikethrough","tl_mark":"Mark","tl_superscript":"Superscript","tl_subscript":"Subscript","tl_quote":"Quote","tl_ol":"Ol","tl_ul":"Ul","tl_link":"Link","tl_image":"Image Link","tl_code":"Code","tl_table":"Table","tl_undo":"Undo","tl_redo":"Redo","tl_trash":"Trash","tl_save":"Save","tl_navigation_on":"Navigation ON","tl_navigation_off":"Navigation OFF","tl_preview":"Preview","tl_aligncenter":"Center text","tl_alignleft":"Clamp text to the left","tl_alignright":"Clamp text to the right","tl_edit":"Edit","tl_single_column":"Single Column","tl_double_column":"Double Columns","tl_fullscreen_on":"FullScreen ON","tl_fullscreen_off":"FullScreen OFF","tl_read":"Read Model","tl_html_on":"HTML ON","tl_html_off":"HTML OFF","tl_help":"Markdown Guide","tl_upload":"Upload Images","tl_upload_remove":"Remove","tl_popup_link_title":"Add Link","tl_popup_link_text":"Link text","tl_popup_link_addr":"Link address","tl_popup_img_link_title":"Add Image","tl_popup_img_link_text":"Image Text","tl_popup_img_link_addr":"Image Link","tl_popup_link_sure":"Sure","tl_popup_link_cancel":"Cancel"}')},function(d){d.exports=JSON.parse(`{"start_editor":"Début d'édition...","navigation_title":"Navigation","tl_bold":"Gras","tl_italic":"Italique","tl_header":"Entête","tl_header_one":"Entête 1","tl_header_two":"Entête 2","tl_header_three":"Entête 3","tl_header_four":"Entête 4","tl_header_five":"Entête 5","tl_header_six":"Entête 6","tl_underline":"Souligné","tl_strikethrough":"Barré","tl_mark":"Mark","tl_superscript":"Exposant","tl_subscript":"Sous-exposant","tl_quote":"Quote","tl_ol":"Liste ","tl_ul":"Puce","tl_link":"Lien","tl_image":"Image Lien","tl_code":"Code","tl_table":"Table","tl_undo":"Annuler","tl_redo":"Refaire","tl_trash":"Supprimer","tl_save":"Sauver","tl_navigation_on":"Activer la navigation","tl_navigation_off":"Désactiver le navigation","tl_preview":"Previsualisé","tl_aligncenter":"Center le texte","tl_alignleft":"Férer le texte à gauche","tl_alignright":"Férer le texte à droite","tl_edit":"Editer","tl_single_column":"Seule Colonne","tl_double_column":"Colonnes Doubles","tl_fullscreen_on":"Activer le mode plein écran","tl_fullscreen_off":"Désactiver le mode plein écran","tl_read":"Lire le modèle","tl_html_on":"Activer le mode HTML","tl_html_off":"Désactiver le mode HTML","tl_help":"Guide Markdown","tl_upload":"Télécharger les images","tl_upload_remove":"Supprimer","tl_popup_link_title":"Ajouter un lien","tl_popup_link_text":"Description","tl_popup_link_addr":"Link","tl_popup_img_link_title":"Ajouter une image","tl_popup_img_link_text":"Description","tl_popup_img_link_addr":"Link","tl_popup_link_sure":"sûr","tl_popup_link_cancel":"Annuler"}`)},function(d){d.exports=JSON.parse('{"start_editor":"Começar edição...","navigation_title":"Navegação","tl_bold":"Negrito","tl_italic":"Itálico","tl_header":"Cabeçalho","tl_header_one":"Cabeçalho 1","tl_header_two":"Cabeçalho 2","tl_header_three":"Cabeçalho 3","tl_header_four":"Cabeçalho 4","tl_header_five":"Cabeçalho 5","tl_header_six":"Cabeçalho 6","tl_underline":"Sublinhar","tl_strikethrough":"Tachar","tl_mark":"Marcação","tl_superscript":"Sobrescrito","tl_subscript":"Subscrito","tl_quote":"Citação","tl_ol":"Lista Numerada","tl_ul":"Lista com marcadores","tl_link":"Link","tl_image":"Link de imagem","tl_code":"Código","tl_table":"Tabela","tl_undo":"Desfazer","tl_redo":"Refazer","tl_trash":"Lixo","tl_save":"Salvar","tl_navigation_on":"Mostrar Navegação","tl_navigation_off":"Esconder Navegação","tl_preview":"Preview","tl_aligncenter":"Alinhar no centro","tl_alignleft":"Alinhar à esquerda","tl_alignright":"Alinhar à direita","tl_edit":"Editar","tl_single_column":"Coluna Única","tl_double_column":"Duas Colunas","tl_fullscreen_on":"Ligar Tela Cheia","tl_fullscreen_off":"Desligar Tela Cheia","tl_read":"Modo de Leitura","tl_html_on":"Ligar HTML","tl_html_off":"Desligar HTML","tl_help":"Guia Markdown","tl_upload":"Upload de Imagens","tl_upload_remove":"Remover","tl_popup_link_title":"Adicionar Link","tl_popup_link_text":"Descrição","tl_popup_link_addr":"Link","tl_popup_img_link_title":"Adicionar fotos","tl_popup_img_link_text":"Descrição","tl_popup_img_link_addr":"Link","tl_popup_link_sure":"Confirmar","tl_popup_link_cancel":"Cancelar"}')},function(d){d.exports=JSON.parse('{"start_editor":"Начните редактирование...","navigation_title":"Навигация","tl_bold":"Полужирный","tl_italic":"Курсив","tl_header":"Заголовки","tl_header_one":"Заголовок 1","tl_header_two":"Заголовок 2","tl_header_three":"Заголовок 3","tl_header_four":"Заголовок 4","tl_header_five":"Заголовок 5","tl_header_six":"Заголовок 6","tl_underline":"Подчеркнутый","tl_strikethrough":"Зачеркнутый","tl_mark":"Отметка","tl_superscript":"Верхний индекс","tl_subscript":"Нижний индекс","tl_quote":"Цитата","tl_ol":"Нумерованный список","tl_ul":"Список","tl_link":"Ссылка","tl_image":"Ссылка изображения","tl_code":"Код","tl_table":"Таблица","tl_undo":"Отменить","tl_redo":"Вернуть","tl_trash":"Удалить","tl_save":"Сохранить","tl_navigation_on":"Показать навигацию","tl_navigation_off":"Скрыть навигацию","tl_preview":"Предпросмотр","tl_aligncenter":"Выровнять по центру","tl_alignleft":"Выровнять по левому краю","tl_alignright":"Выровнять по правому краю","tl_edit":"Редактор","tl_single_column":"Одно поле","tl_double_column":"Два поля","tl_fullscreen_on":"Полноэкранный режим","tl_fullscreen_off":"Выключить полноэкранный режим","tl_read":"Режим чтения","tl_html_on":"Показать HTML","tl_html_off":"Убрать HTML","tl_help":"Markdown помощь","tl_upload":"Загрузить изображение","tl_upload_remove":"Удалить","tl_popup_link_title":"Добавить ссылку","tl_popup_link_text":"Текст ссылки","tl_popup_link_addr":"Адрес ссылки","tl_popup_img_link_title":"Локальное изображение","tl_popup_img_link_text":"Текст изображения","tl_popup_img_link_addr":"Ссылка изображения","tl_popup_link_sure":"Добавить","tl_popup_link_cancel":"Отменить"}')},function(d){d.exports=JSON.parse('{"start_editor":"Bearbeitung beginnen...","navigation_title":"Navigation","tl_bold":"Fett","tl_italic":"Kursiv","tl_header":"Überschrift","tl_header_one":"Überschrift 1","tl_header_two":"Überschrift 2","tl_header_three":"Überschrift 3","tl_header_four":"Überschrift 4","tl_header_five":"Überschrift 5","tl_header_six":"Überschrift 6","tl_underline":"Unterstrichen","tl_strikethrough":"Durchgestrichen","tl_mark":"Markiert","tl_superscript":"Hochgestellt","tl_subscript":"Tiefgestellt","tl_quote":"Zitat","tl_ol":"Ol","tl_ul":"Ul","tl_link":"Link","tl_image":"Link mit Bild","tl_code":"Code","tl_table":"Tabelle","tl_undo":"Rückgängig","tl_redo":"Wiederherstellen","tl_trash":"Mülleimer","tl_save":"Speichern","tl_navigation_on":"Navigation AN","tl_navigation_off":"Navigation AUS","tl_preview":"Vorschau","tl_aligncenter":"Text zentrieren","tl_alignleft":"Nach links ausrichten","tl_alignright":"Nach rechts ausrichten","tl_edit":"Bearbeiten","tl_single_column":"Einspaltig","tl_double_column":"Zweispaltig","tl_fullscreen_on":"Vollbild AN","tl_fullscreen_off":"Vollbild AUS","tl_read":"Lesemodus","tl_html_on":"HTML AN","tl_html_off":"HTML AUS","tl_help":"Markdown Handbuch","tl_upload":"Bilder-Upload","tl_upload_remove":"Entfernen","tl_popup_link_title":"Link hinzufügen","tl_popup_link_text":"Text des Links","tl_popup_link_addr":"Linkziel","tl_popup_img_link_title":"Bild hinzufügen","tl_popup_img_link_text":"Text des Bildes","tl_popup_img_link_addr":"Link auf Bild","tl_popup_link_sure":"Ja","tl_popup_link_cancel":"Abbruch"}')},function(d){d.exports=JSON.parse('{"start_editor":"編集を始めてね！","navigation_title":"ナビゲーション","tl_bold":"太字","tl_italic":"斜体","tl_header":"見出し","tl_header_one":"見出し1","tl_header_two":"見出し2","tl_header_three":"見出し3","tl_header_four":"見出し4","tl_header_five":"見出し5","tl_header_six":"見出し6","tl_underline":"下線","tl_strikethrough":"取り消し線","tl_mark":"蛍光ペン","tl_superscript":"上付き文字","tl_subscript":"下付き文字","tl_quote":"引用","tl_ol":"番号付きリスト","tl_ul":"箇条書きリスト","tl_link":"ハイパーリンク","tl_image":"画像のリンク","tl_code":"コードの挿入","tl_table":"表の挿入","tl_undo":"戻る","tl_redo":"進む","tl_trash":"削除","tl_save":"保存","tl_navigation_on":"ナビゲーションを表示","tl_navigation_off":"ナビゲーションを非表示","tl_preview":"プレビュー","tl_aligncenter":"中央揃え","tl_alignleft":"左揃え","tl_alignright":"右揃え","tl_edit":"編集","tl_single_column":"一列","tl_double_column":"二列","tl_fullscreen_on":"全画面表示","tl_fullscreen_off":"全画面表示の終了","tl_read":"モデルの読み込み","tl_html_on":"HTMLで表示","tl_html_off":"HTML表示の終了","tl_help":"ヘルプ","tl_upload":"画像をアップロード","tl_upload_remove":"画像の削除","tl_popup_link_title":"リンクの追加","tl_popup_link_text":"リンクテキスト","tl_popup_link_addr":"リンク先のURL","tl_popup_img_link_title":"画像の追加","tl_popup_img_link_text":"画像タイトル","tl_popup_img_link_addr":"画像URL","tl_popup_link_sure":"OK","tl_popup_link_cancel":"戻る"}')},function(d){d.exports=JSON.parse('{"start_editor":"작성해주세요.","navigation_title":"네비게이션","tl_bold":"굵게","tl_italic":"기울임꼴","tl_header":"헤더","tl_header_one":"헤더 1","tl_header_two":"헤더 2","tl_header_three":"헤더 3","tl_header_four":"헤더 4","tl_header_five":"헤더 5","tl_header_six":"헤더 6","tl_underline":"밑줄","tl_strikethrough":"취소선","tl_mark":"마커","tl_superscript":"위첨자","tl_subscript":"아래첨자","tl_quote":"Quote","tl_ol":"숫자 리스트","tl_ul":"점 리스트","tl_link":"링크","tl_image":"이미지 링크","tl_code":"코드블럭","tl_table":"테이블","tl_undo":"실행취소","tl_redo":"되돌리기","tl_trash":"삭제","tl_save":"저장","tl_navigation_on":"네비게이션 끔","tl_navigation_off":"네비게이션 켬","tl_preview":"미리보기","tl_aligncenter":"가운데 정렬","tl_alignleft":"왼쪽 정렬","tl_alignright":"오른쪽 정렬","tl_edit":"수정","tl_single_column":"단일 열","tl_double_column":"복수 열","tl_fullscreen_on":"전체화면 활성화","tl_fullscreen_off":"전체화면 종료","tl_read":"읽기모드","tl_html_on":"HTML 켬","tl_html_off":"HTML 끔","tl_help":"마크다운 가이드","tl_upload":"이미지 업로드","tl_upload_remove":"제거","tl_popup_link_title":"링크 삽입","tl_popup_link_text":"텍스트","tl_popup_link_addr":"링크주소","tl_popup_img_link_title":"이미지 추가","tl_popup_img_link_text":"이미지 이름","tl_popup_img_link_addr":"링크주소","tl_popup_link_sure":"삽입","tl_popup_link_cancel":"취소"}')},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0});var e=l(i(25));h.initMarkdown=O;var t=l(i(56)),n=i(57),r=l(i(135));function l(C){return C&&C.__esModule?C:{default:C}}var a={html:!0,xhtmlOut:!0,breaks:!0,langPrefix:"lang-",linkify:!1,typographer:!0,quotes:"“”‘’"},c=i(140),s=i(197),o=i(203),u=i(204),f=i(205),p=i(206),_=i(207),m=i(208),g=i(209),k=i(210),y=i(211),v=i(212),b=i(213),w=i(214),T=i(215),j={},S=[],x={hljs:"auto",highlighted:!0,langCheck:function(C){C&&t.default[C]&&!j[C]&&(j[C]=1,S.push(t.default[C]))}};function O(){var C=new c(a),E=C.renderer.rules.link_open||function(A,$,N,F,V){return V.renderToken(A,$,N)};return C.renderer.rules.link_open=function(A,$,N,F,V){var W=A[$].attrIndex("href");if(A[$].attrs[W][1].startsWith("#"))return E(A,$,N,F,V);var R=A[$].attrIndex("target");return R<0?A[$].attrPush(["target","_blank"]):A[$].attrs[R][1]="_blank",E(A,$,N,F,V)},C.use(b,x).use(s).use(u).use(o).use(y).use(y,"hljs-left").use(y,"hljs-center").use(y,"hljs-right").use(f).use(p).use(_).use(m).use(g).use(y).use(T).use(w).use(k).use(v),C}h.default={data:function(){return{markdownIt:null}},created:function(){this.markdownIt=O(),this.html?(0,e.default)(this.xssOptions)==="object"&&this.markdownIt.use(r.default,this.xssOptions):(this.markdownIt.set({html:!1}),this.xssOptions=!1)},mounted:function(){x.highlighted=this.ishljs},methods:{$render:function(C,E){j={},S=[];var A=this.markdownIt.render(C);this.ishljs&&S.length>0&&this.$_render(C,E,A),E(A)},$_render:function(C,E,A){for(var $=this,N=0,F=0;F<S.length;F++){var V=$.p_external_link.hljs_lang(S[F]);(0,n.loadScript)(V,function(){(N+=1)===S.length&&(A=$.markdownIt.render(C),E(A))})}}},watch:{ishljs:function(C){x.highlighted=C}}}},function(d,h,i){Object.defineProperty(h,"__esModule",{value:!0}),h.default=function(r,l){r.options.html&&(t=new e.FilterXSS(l),r.core.ruler.push("mavoneditor_sanitizer",n))};var e=i(136),t=void 0;function n(r){t&&function l(a,c){for(var s=void 0,o=void 0,u=0;u<a.length;u++)c.indexOf(a[u].type)!==-1&&(s=a[u].content,o=a[u].children,a[u].content=t.process(s),o&&o.length&&s!==a[u].content&&l(o,["html_inline"]))}(r.tokens,["inline","html_block"])}},function(d,h,i){var e=i(58),t=i(61),n=i(139);function r(l,a){return new n(a).process(l)}(h=d.exports=r).filterXSS=r,h.FilterXSS=n,function(){for(var l in e)h[l]=e[l];for(var a in t)h[a]=t[a]}(),typeof window<"u"&&(window.filterXSS=d.exports),typeof self<"u"&&typeof DedicatedWorkerGlobalScope<"u"&&self instanceof DedicatedWorkerGlobalScope&&(self.filterXSS=d.exports)},function(d,h,i){var e=i(59),t=i(138);i(60);function n(l){return l==null}function r(l){(l=function(a){var c={};for(var s in a)c[s]=a[s];return c}(l||{})).whiteList=l.whiteList||e.whiteList,l.onAttr=l.onAttr||e.onAttr,l.onIgnoreAttr=l.onIgnoreAttr||e.onIgnoreAttr,l.safeAttrValue=l.safeAttrValue||e.safeAttrValue,this.options=l}r.prototype.process=function(l){if(!(l=(l=l||"").toString()))return"";var a=this.options,c=a.whiteList,s=a.onAttr,o=a.onIgnoreAttr,u=a.safeAttrValue;return t(l,function(f,p,_,m,g){var k=c[_],y=!1;if(k===!0?y=k:typeof k=="function"?y=k(m):k instanceof RegExp&&(y=k.test(m)),y!==!0&&(y=!1),m=u(_,m)){var v,b={position:p,sourcePosition:f,source:g,isWhite:y};return y?n(v=s(_,m,b))?_+":"+m:v:n(v=o(_,m,b))?void 0:v}})},d.exports=r},function(d,h,i){var e=i(60);d.exports=function(t,n){(t=e.trimRight(t))[t.length-1]!==";"&&(t+=";");var r=t.length,l=!1,a=0,c=0,s="";function o(){if(!l){var p=e.trim(t.slice(a,c)),_=p.indexOf(":");if(_!==-1){var m=e.trim(p.slice(0,_)),g=e.trim(p.slice(_+1));if(m){var k=n(a,s.length,m,g,p);k&&(s+=k+"; ")}}}a=c+1}for(;c<r;c++){var u=t[c];if(u==="/"&&t[c+1]==="*"){var f=t.indexOf("*/",c+2);if(f===-1)break;a=(c=f+1)+1,l=!1}else u==="("?l=!0:u===")"?l=!1:u===";"?l||o():u===`
`&&o()}return e.trim(s)}},function(d,h,i){var e=i(38).FilterCSS,t=i(58),n=i(61),r=n.parseTag,l=n.parseAttr,a=i(39);function c(o){return o==null}function s(o){(o=function(u){var f={};for(var p in u)f[p]=u[p];return f}(o||{})).stripIgnoreTag&&(o.onIgnoreTag&&console.error('Notes: cannot use these two options "stripIgnoreTag" and "onIgnoreTag" at the same time'),o.onIgnoreTag=t.onIgnoreTagStripAll),o.whiteList||o.allowList?o.whiteList=function(u){var f={};for(var p in u)Array.isArray(u[p])?f[p.toLowerCase()]=u[p].map(function(_){return _.toLowerCase()}):f[p.toLowerCase()]=u[p];return f}(o.whiteList||o.allowList):o.whiteList=t.whiteList,this.attributeWrapSign=o.singleQuotedAttributeValue===!0?"'":t.attributeWrapSign,o.onTag=o.onTag||t.onTag,o.onTagAttr=o.onTagAttr||t.onTagAttr,o.onIgnoreTag=o.onIgnoreTag||t.onIgnoreTag,o.onIgnoreTagAttr=o.onIgnoreTagAttr||t.onIgnoreTagAttr,o.safeAttrValue=o.safeAttrValue||t.safeAttrValue,o.escapeHtml=o.escapeHtml||t.escapeHtml,this.options=o,o.css===!1?this.cssFilter=!1:(o.css=o.css||{},this.cssFilter=new e(o.css))}s.prototype.process=function(o){if(!(o=(o=o||"").toString()))return"";var u=this.options,f=u.whiteList,p=u.onTag,_=u.onIgnoreTag,m=u.onTagAttr,g=u.onIgnoreTagAttr,k=u.safeAttrValue,y=u.escapeHtml,v=this.attributeWrapSign,b=this.cssFilter;u.stripBlankChar&&(o=t.stripBlankChar(o)),u.allowCommentTag||(o=t.stripCommentTag(o));var w=!1;u.stripIgnoreTagBody&&(w=t.StripTagBody(u.stripIgnoreTagBody,_),_=w.onIgnoreTag);var T=r(o,function(j,S,x,O,C){var E={sourcePosition:j,position:S,isClosing:C,isWhite:Object.prototype.hasOwnProperty.call(f,x)},A=p(x,O,E);if(!c(A))return A;if(E.isWhite){if(E.isClosing)return"</"+x+">";var $=function(V){var W=a.spaceIndex(V);if(W===-1)return{html:"",closing:V[V.length-2]==="/"};var R=(V=a.trim(V.slice(W+1,-1)))[V.length-1]==="/";return R&&(V=a.trim(V.slice(0,-1))),{html:V,closing:R}}(O),N=f[x],F=l($.html,function(V,W){var R=a.indexOf(N,V)!==-1,P=m(x,V,W,R);return c(P)?R?(W=k(x,V,W,b))?V+"="+v+W+v:V:c(P=g(x,V,W,R))?void 0:P:P});return O="<"+x,F&&(O+=" "+F),$.closing&&(O+=" /"),O+=">"}return c(A=_(x,O,E))?y(O):A},y);return w&&(T=w.remove(T)),T},d.exports=s},function(d,h,i){d.exports=i(141)},function(d,h,i){var e=i(1),t=i(149),n=i(153),r=i(154),l=i(162),a=i(176),c=i(189),s=i(63),o=i(191),u={default:i(194),zero:i(195),commonmark:i(196)},f=/^(vbscript|javascript|file|data):/,p=/^data:image\/(gif|png|jpeg|webp);/;function _(v){var b=v.trim().toLowerCase();return!f.test(b)||!!p.test(b)}var m=["http:","https:","mailto:"];function g(v){var b=s.parse(v,!0);if(b.hostname&&(!b.protocol||m.indexOf(b.protocol)>=0))try{b.hostname=o.toASCII(b.hostname)}catch{}return s.encode(s.format(b))}function k(v){var b=s.parse(v,!0);if(b.hostname&&(!b.protocol||m.indexOf(b.protocol)>=0))try{b.hostname=o.toUnicode(b.hostname)}catch{}return s.decode(s.format(b))}function y(v,b){if(!(this instanceof y))return new y(v,b);b||e.isString(v)||(b=v||{},v="default"),this.inline=new a,this.block=new l,this.core=new r,this.renderer=new n,this.linkify=new c,this.validateLink=_,this.normalizeLink=g,this.normalizeLinkText=k,this.utils=e,this.helpers=e.assign({},t),this.options={},this.configure(v),b&&this.set(b)}y.prototype.set=function(v){return e.assign(this.options,v),this},y.prototype.configure=function(v){var b,w=this;if(e.isString(v)&&!(v=u[b=v]))throw new Error('Wrong `markdown-it` preset "'+b+'", check name');if(!v)throw new Error("Wrong `markdown-it` preset, can't be empty");return v.options&&w.set(v.options),v.components&&Object.keys(v.components).forEach(function(T){v.components[T].rules&&w[T].ruler.enableOnly(v.components[T].rules),v.components[T].rules2&&w[T].ruler2.enableOnly(v.components[T].rules2)}),this},y.prototype.enable=function(v,b){var w=[];Array.isArray(v)||(v=[v]),["core","block","inline"].forEach(function(j){w=w.concat(this[j].ruler.enable(v,!0))},this),w=w.concat(this.inline.ruler2.enable(v,!0));var T=v.filter(function(j){return w.indexOf(j)<0});if(T.length&&!b)throw new Error("MarkdownIt. Failed to enable unknown rule(s): "+T);return this},y.prototype.disable=function(v,b){var w=[];Array.isArray(v)||(v=[v]),["core","block","inline"].forEach(function(j){w=w.concat(this[j].ruler.disable(v,!0))},this),w=w.concat(this.inline.ruler2.disable(v,!0));var T=v.filter(function(j){return w.indexOf(j)<0});if(T.length&&!b)throw new Error("MarkdownIt. Failed to disable unknown rule(s): "+T);return this},y.prototype.use=function(v){var b=[this].concat(Array.prototype.slice.call(arguments,1));return v.apply(v,b),this},y.prototype.parse=function(v,b){if(typeof v!="string")throw new Error("Input data should be a String");var w=new this.core.State(v,this,b);return this.core.process(w),w.tokens},y.prototype.render=function(v,b){return b=b||{},this.renderer.render(this.parse(v,b),this.options,b)},y.prototype.parseInline=function(v,b){var w=new this.core.State(v,this,b);return w.inlineMode=!0,this.core.process(w),w.tokens},y.prototype.renderInline=function(v,b){return b=b||{},this.renderer.render(this.parseInline(v,b),this.options,b)},d.exports=y},function(d){d.exports=JSON.parse('{"Aacute":"Á","aacute":"á","Abreve":"Ă","abreve":"ă","ac":"∾","acd":"∿","acE":"∾̳","Acirc":"Â","acirc":"â","acute":"´","Acy":"А","acy":"а","AElig":"Æ","aelig":"æ","af":"⁡","Afr":"𝔄","afr":"𝔞","Agrave":"À","agrave":"à","alefsym":"ℵ","aleph":"ℵ","Alpha":"Α","alpha":"α","Amacr":"Ā","amacr":"ā","amalg":"⨿","amp":"&","AMP":"&","andand":"⩕","And":"⩓","and":"∧","andd":"⩜","andslope":"⩘","andv":"⩚","ang":"∠","ange":"⦤","angle":"∠","angmsdaa":"⦨","angmsdab":"⦩","angmsdac":"⦪","angmsdad":"⦫","angmsdae":"⦬","angmsdaf":"⦭","angmsdag":"⦮","angmsdah":"⦯","angmsd":"∡","angrt":"∟","angrtvb":"⊾","angrtvbd":"⦝","angsph":"∢","angst":"Å","angzarr":"⍼","Aogon":"Ą","aogon":"ą","Aopf":"𝔸","aopf":"𝕒","apacir":"⩯","ap":"≈","apE":"⩰","ape":"≊","apid":"≋","apos":"\'","ApplyFunction":"⁡","approx":"≈","approxeq":"≊","Aring":"Å","aring":"å","Ascr":"𝒜","ascr":"𝒶","Assign":"≔","ast":"*","asymp":"≈","asympeq":"≍","Atilde":"Ã","atilde":"ã","Auml":"Ä","auml":"ä","awconint":"∳","awint":"⨑","backcong":"≌","backepsilon":"϶","backprime":"‵","backsim":"∽","backsimeq":"⋍","Backslash":"∖","Barv":"⫧","barvee":"⊽","barwed":"⌅","Barwed":"⌆","barwedge":"⌅","bbrk":"⎵","bbrktbrk":"⎶","bcong":"≌","Bcy":"Б","bcy":"б","bdquo":"„","becaus":"∵","because":"∵","Because":"∵","bemptyv":"⦰","bepsi":"϶","bernou":"ℬ","Bernoullis":"ℬ","Beta":"Β","beta":"β","beth":"ℶ","between":"≬","Bfr":"𝔅","bfr":"𝔟","bigcap":"⋂","bigcirc":"◯","bigcup":"⋃","bigodot":"⨀","bigoplus":"⨁","bigotimes":"⨂","bigsqcup":"⨆","bigstar":"★","bigtriangledown":"▽","bigtriangleup":"△","biguplus":"⨄","bigvee":"⋁","bigwedge":"⋀","bkarow":"⤍","blacklozenge":"⧫","blacksquare":"▪","blacktriangle":"▴","blacktriangledown":"▾","blacktriangleleft":"◂","blacktriangleright":"▸","blank":"␣","blk12":"▒","blk14":"░","blk34":"▓","block":"█","bne":"=⃥","bnequiv":"≡⃥","bNot":"⫭","bnot":"⌐","Bopf":"𝔹","bopf":"𝕓","bot":"⊥","bottom":"⊥","bowtie":"⋈","boxbox":"⧉","boxdl":"┐","boxdL":"╕","boxDl":"╖","boxDL":"╗","boxdr":"┌","boxdR":"╒","boxDr":"╓","boxDR":"╔","boxh":"─","boxH":"═","boxhd":"┬","boxHd":"╤","boxhD":"╥","boxHD":"╦","boxhu":"┴","boxHu":"╧","boxhU":"╨","boxHU":"╩","boxminus":"⊟","boxplus":"⊞","boxtimes":"⊠","boxul":"┘","boxuL":"╛","boxUl":"╜","boxUL":"╝","boxur":"└","boxuR":"╘","boxUr":"╙","boxUR":"╚","boxv":"│","boxV":"║","boxvh":"┼","boxvH":"╪","boxVh":"╫","boxVH":"╬","boxvl":"┤","boxvL":"╡","boxVl":"╢","boxVL":"╣","boxvr":"├","boxvR":"╞","boxVr":"╟","boxVR":"╠","bprime":"‵","breve":"˘","Breve":"˘","brvbar":"¦","bscr":"𝒷","Bscr":"ℬ","bsemi":"⁏","bsim":"∽","bsime":"⋍","bsolb":"⧅","bsol":"\\\\","bsolhsub":"⟈","bull":"•","bullet":"•","bump":"≎","bumpE":"⪮","bumpe":"≏","Bumpeq":"≎","bumpeq":"≏","Cacute":"Ć","cacute":"ć","capand":"⩄","capbrcup":"⩉","capcap":"⩋","cap":"∩","Cap":"⋒","capcup":"⩇","capdot":"⩀","CapitalDifferentialD":"ⅅ","caps":"∩︀","caret":"⁁","caron":"ˇ","Cayleys":"ℭ","ccaps":"⩍","Ccaron":"Č","ccaron":"č","Ccedil":"Ç","ccedil":"ç","Ccirc":"Ĉ","ccirc":"ĉ","Cconint":"∰","ccups":"⩌","ccupssm":"⩐","Cdot":"Ċ","cdot":"ċ","cedil":"¸","Cedilla":"¸","cemptyv":"⦲","cent":"¢","centerdot":"·","CenterDot":"·","cfr":"𝔠","Cfr":"ℭ","CHcy":"Ч","chcy":"ч","check":"✓","checkmark":"✓","Chi":"Χ","chi":"χ","circ":"ˆ","circeq":"≗","circlearrowleft":"↺","circlearrowright":"↻","circledast":"⊛","circledcirc":"⊚","circleddash":"⊝","CircleDot":"⊙","circledR":"®","circledS":"Ⓢ","CircleMinus":"⊖","CirclePlus":"⊕","CircleTimes":"⊗","cir":"○","cirE":"⧃","cire":"≗","cirfnint":"⨐","cirmid":"⫯","cirscir":"⧂","ClockwiseContourIntegral":"∲","CloseCurlyDoubleQuote":"”","CloseCurlyQuote":"’","clubs":"♣","clubsuit":"♣","colon":":","Colon":"∷","Colone":"⩴","colone":"≔","coloneq":"≔","comma":",","commat":"@","comp":"∁","compfn":"∘","complement":"∁","complexes":"ℂ","cong":"≅","congdot":"⩭","Congruent":"≡","conint":"∮","Conint":"∯","ContourIntegral":"∮","copf":"𝕔","Copf":"ℂ","coprod":"∐","Coproduct":"∐","copy":"©","COPY":"©","copysr":"℗","CounterClockwiseContourIntegral":"∳","crarr":"↵","cross":"✗","Cross":"⨯","Cscr":"𝒞","cscr":"𝒸","csub":"⫏","csube":"⫑","csup":"⫐","csupe":"⫒","ctdot":"⋯","cudarrl":"⤸","cudarrr":"⤵","cuepr":"⋞","cuesc":"⋟","cularr":"↶","cularrp":"⤽","cupbrcap":"⩈","cupcap":"⩆","CupCap":"≍","cup":"∪","Cup":"⋓","cupcup":"⩊","cupdot":"⊍","cupor":"⩅","cups":"∪︀","curarr":"↷","curarrm":"⤼","curlyeqprec":"⋞","curlyeqsucc":"⋟","curlyvee":"⋎","curlywedge":"⋏","curren":"¤","curvearrowleft":"↶","curvearrowright":"↷","cuvee":"⋎","cuwed":"⋏","cwconint":"∲","cwint":"∱","cylcty":"⌭","dagger":"†","Dagger":"‡","daleth":"ℸ","darr":"↓","Darr":"↡","dArr":"⇓","dash":"‐","Dashv":"⫤","dashv":"⊣","dbkarow":"⤏","dblac":"˝","Dcaron":"Ď","dcaron":"ď","Dcy":"Д","dcy":"д","ddagger":"‡","ddarr":"⇊","DD":"ⅅ","dd":"ⅆ","DDotrahd":"⤑","ddotseq":"⩷","deg":"°","Del":"∇","Delta":"Δ","delta":"δ","demptyv":"⦱","dfisht":"⥿","Dfr":"𝔇","dfr":"𝔡","dHar":"⥥","dharl":"⇃","dharr":"⇂","DiacriticalAcute":"´","DiacriticalDot":"˙","DiacriticalDoubleAcute":"˝","DiacriticalGrave":"`","DiacriticalTilde":"˜","diam":"⋄","diamond":"⋄","Diamond":"⋄","diamondsuit":"♦","diams":"♦","die":"¨","DifferentialD":"ⅆ","digamma":"ϝ","disin":"⋲","div":"÷","divide":"÷","divideontimes":"⋇","divonx":"⋇","DJcy":"Ђ","djcy":"ђ","dlcorn":"⌞","dlcrop":"⌍","dollar":"$","Dopf":"𝔻","dopf":"𝕕","Dot":"¨","dot":"˙","DotDot":"⃜","doteq":"≐","doteqdot":"≑","DotEqual":"≐","dotminus":"∸","dotplus":"∔","dotsquare":"⊡","doublebarwedge":"⌆","DoubleContourIntegral":"∯","DoubleDot":"¨","DoubleDownArrow":"⇓","DoubleLeftArrow":"⇐","DoubleLeftRightArrow":"⇔","DoubleLeftTee":"⫤","DoubleLongLeftArrow":"⟸","DoubleLongLeftRightArrow":"⟺","DoubleLongRightArrow":"⟹","DoubleRightArrow":"⇒","DoubleRightTee":"⊨","DoubleUpArrow":"⇑","DoubleUpDownArrow":"⇕","DoubleVerticalBar":"∥","DownArrowBar":"⤓","downarrow":"↓","DownArrow":"↓","Downarrow":"⇓","DownArrowUpArrow":"⇵","DownBreve":"̑","downdownarrows":"⇊","downharpoonleft":"⇃","downharpoonright":"⇂","DownLeftRightVector":"⥐","DownLeftTeeVector":"⥞","DownLeftVectorBar":"⥖","DownLeftVector":"↽","DownRightTeeVector":"⥟","DownRightVectorBar":"⥗","DownRightVector":"⇁","DownTeeArrow":"↧","DownTee":"⊤","drbkarow":"⤐","drcorn":"⌟","drcrop":"⌌","Dscr":"𝒟","dscr":"𝒹","DScy":"Ѕ","dscy":"ѕ","dsol":"⧶","Dstrok":"Đ","dstrok":"đ","dtdot":"⋱","dtri":"▿","dtrif":"▾","duarr":"⇵","duhar":"⥯","dwangle":"⦦","DZcy":"Џ","dzcy":"џ","dzigrarr":"⟿","Eacute":"É","eacute":"é","easter":"⩮","Ecaron":"Ě","ecaron":"ě","Ecirc":"Ê","ecirc":"ê","ecir":"≖","ecolon":"≕","Ecy":"Э","ecy":"э","eDDot":"⩷","Edot":"Ė","edot":"ė","eDot":"≑","ee":"ⅇ","efDot":"≒","Efr":"𝔈","efr":"𝔢","eg":"⪚","Egrave":"È","egrave":"è","egs":"⪖","egsdot":"⪘","el":"⪙","Element":"∈","elinters":"⏧","ell":"ℓ","els":"⪕","elsdot":"⪗","Emacr":"Ē","emacr":"ē","empty":"∅","emptyset":"∅","EmptySmallSquare":"◻","emptyv":"∅","EmptyVerySmallSquare":"▫","emsp13":" ","emsp14":" ","emsp":" ","ENG":"Ŋ","eng":"ŋ","ensp":" ","Eogon":"Ę","eogon":"ę","Eopf":"𝔼","eopf":"𝕖","epar":"⋕","eparsl":"⧣","eplus":"⩱","epsi":"ε","Epsilon":"Ε","epsilon":"ε","epsiv":"ϵ","eqcirc":"≖","eqcolon":"≕","eqsim":"≂","eqslantgtr":"⪖","eqslantless":"⪕","Equal":"⩵","equals":"=","EqualTilde":"≂","equest":"≟","Equilibrium":"⇌","equiv":"≡","equivDD":"⩸","eqvparsl":"⧥","erarr":"⥱","erDot":"≓","escr":"ℯ","Escr":"ℰ","esdot":"≐","Esim":"⩳","esim":"≂","Eta":"Η","eta":"η","ETH":"Ð","eth":"ð","Euml":"Ë","euml":"ë","euro":"€","excl":"!","exist":"∃","Exists":"∃","expectation":"ℰ","exponentiale":"ⅇ","ExponentialE":"ⅇ","fallingdotseq":"≒","Fcy":"Ф","fcy":"ф","female":"♀","ffilig":"ﬃ","fflig":"ﬀ","ffllig":"ﬄ","Ffr":"𝔉","ffr":"𝔣","filig":"ﬁ","FilledSmallSquare":"◼","FilledVerySmallSquare":"▪","fjlig":"fj","flat":"♭","fllig":"ﬂ","fltns":"▱","fnof":"ƒ","Fopf":"𝔽","fopf":"𝕗","forall":"∀","ForAll":"∀","fork":"⋔","forkv":"⫙","Fouriertrf":"ℱ","fpartint":"⨍","frac12":"½","frac13":"⅓","frac14":"¼","frac15":"⅕","frac16":"⅙","frac18":"⅛","frac23":"⅔","frac25":"⅖","frac34":"¾","frac35":"⅗","frac38":"⅜","frac45":"⅘","frac56":"⅚","frac58":"⅝","frac78":"⅞","frasl":"⁄","frown":"⌢","fscr":"𝒻","Fscr":"ℱ","gacute":"ǵ","Gamma":"Γ","gamma":"γ","Gammad":"Ϝ","gammad":"ϝ","gap":"⪆","Gbreve":"Ğ","gbreve":"ğ","Gcedil":"Ģ","Gcirc":"Ĝ","gcirc":"ĝ","Gcy":"Г","gcy":"г","Gdot":"Ġ","gdot":"ġ","ge":"≥","gE":"≧","gEl":"⪌","gel":"⋛","geq":"≥","geqq":"≧","geqslant":"⩾","gescc":"⪩","ges":"⩾","gesdot":"⪀","gesdoto":"⪂","gesdotol":"⪄","gesl":"⋛︀","gesles":"⪔","Gfr":"𝔊","gfr":"𝔤","gg":"≫","Gg":"⋙","ggg":"⋙","gimel":"ℷ","GJcy":"Ѓ","gjcy":"ѓ","gla":"⪥","gl":"≷","glE":"⪒","glj":"⪤","gnap":"⪊","gnapprox":"⪊","gne":"⪈","gnE":"≩","gneq":"⪈","gneqq":"≩","gnsim":"⋧","Gopf":"𝔾","gopf":"𝕘","grave":"`","GreaterEqual":"≥","GreaterEqualLess":"⋛","GreaterFullEqual":"≧","GreaterGreater":"⪢","GreaterLess":"≷","GreaterSlantEqual":"⩾","GreaterTilde":"≳","Gscr":"𝒢","gscr":"ℊ","gsim":"≳","gsime":"⪎","gsiml":"⪐","gtcc":"⪧","gtcir":"⩺","gt":">","GT":">","Gt":"≫","gtdot":"⋗","gtlPar":"⦕","gtquest":"⩼","gtrapprox":"⪆","gtrarr":"⥸","gtrdot":"⋗","gtreqless":"⋛","gtreqqless":"⪌","gtrless":"≷","gtrsim":"≳","gvertneqq":"≩︀","gvnE":"≩︀","Hacek":"ˇ","hairsp":" ","half":"½","hamilt":"ℋ","HARDcy":"Ъ","hardcy":"ъ","harrcir":"⥈","harr":"↔","hArr":"⇔","harrw":"↭","Hat":"^","hbar":"ℏ","Hcirc":"Ĥ","hcirc":"ĥ","hearts":"♥","heartsuit":"♥","hellip":"…","hercon":"⊹","hfr":"𝔥","Hfr":"ℌ","HilbertSpace":"ℋ","hksearow":"⤥","hkswarow":"⤦","hoarr":"⇿","homtht":"∻","hookleftarrow":"↩","hookrightarrow":"↪","hopf":"𝕙","Hopf":"ℍ","horbar":"―","HorizontalLine":"─","hscr":"𝒽","Hscr":"ℋ","hslash":"ℏ","Hstrok":"Ħ","hstrok":"ħ","HumpDownHump":"≎","HumpEqual":"≏","hybull":"⁃","hyphen":"‐","Iacute":"Í","iacute":"í","ic":"⁣","Icirc":"Î","icirc":"î","Icy":"И","icy":"и","Idot":"İ","IEcy":"Е","iecy":"е","iexcl":"¡","iff":"⇔","ifr":"𝔦","Ifr":"ℑ","Igrave":"Ì","igrave":"ì","ii":"ⅈ","iiiint":"⨌","iiint":"∭","iinfin":"⧜","iiota":"℩","IJlig":"Ĳ","ijlig":"ĳ","Imacr":"Ī","imacr":"ī","image":"ℑ","ImaginaryI":"ⅈ","imagline":"ℐ","imagpart":"ℑ","imath":"ı","Im":"ℑ","imof":"⊷","imped":"Ƶ","Implies":"⇒","incare":"℅","in":"∈","infin":"∞","infintie":"⧝","inodot":"ı","intcal":"⊺","int":"∫","Int":"∬","integers":"ℤ","Integral":"∫","intercal":"⊺","Intersection":"⋂","intlarhk":"⨗","intprod":"⨼","InvisibleComma":"⁣","InvisibleTimes":"⁢","IOcy":"Ё","iocy":"ё","Iogon":"Į","iogon":"į","Iopf":"𝕀","iopf":"𝕚","Iota":"Ι","iota":"ι","iprod":"⨼","iquest":"¿","iscr":"𝒾","Iscr":"ℐ","isin":"∈","isindot":"⋵","isinE":"⋹","isins":"⋴","isinsv":"⋳","isinv":"∈","it":"⁢","Itilde":"Ĩ","itilde":"ĩ","Iukcy":"І","iukcy":"і","Iuml":"Ï","iuml":"ï","Jcirc":"Ĵ","jcirc":"ĵ","Jcy":"Й","jcy":"й","Jfr":"𝔍","jfr":"𝔧","jmath":"ȷ","Jopf":"𝕁","jopf":"𝕛","Jscr":"𝒥","jscr":"𝒿","Jsercy":"Ј","jsercy":"ј","Jukcy":"Є","jukcy":"є","Kappa":"Κ","kappa":"κ","kappav":"ϰ","Kcedil":"Ķ","kcedil":"ķ","Kcy":"К","kcy":"к","Kfr":"𝔎","kfr":"𝔨","kgreen":"ĸ","KHcy":"Х","khcy":"х","KJcy":"Ќ","kjcy":"ќ","Kopf":"𝕂","kopf":"𝕜","Kscr":"𝒦","kscr":"𝓀","lAarr":"⇚","Lacute":"Ĺ","lacute":"ĺ","laemptyv":"⦴","lagran":"ℒ","Lambda":"Λ","lambda":"λ","lang":"⟨","Lang":"⟪","langd":"⦑","langle":"⟨","lap":"⪅","Laplacetrf":"ℒ","laquo":"«","larrb":"⇤","larrbfs":"⤟","larr":"←","Larr":"↞","lArr":"⇐","larrfs":"⤝","larrhk":"↩","larrlp":"↫","larrpl":"⤹","larrsim":"⥳","larrtl":"↢","latail":"⤙","lAtail":"⤛","lat":"⪫","late":"⪭","lates":"⪭︀","lbarr":"⤌","lBarr":"⤎","lbbrk":"❲","lbrace":"{","lbrack":"[","lbrke":"⦋","lbrksld":"⦏","lbrkslu":"⦍","Lcaron":"Ľ","lcaron":"ľ","Lcedil":"Ļ","lcedil":"ļ","lceil":"⌈","lcub":"{","Lcy":"Л","lcy":"л","ldca":"⤶","ldquo":"“","ldquor":"„","ldrdhar":"⥧","ldrushar":"⥋","ldsh":"↲","le":"≤","lE":"≦","LeftAngleBracket":"⟨","LeftArrowBar":"⇤","leftarrow":"←","LeftArrow":"←","Leftarrow":"⇐","LeftArrowRightArrow":"⇆","leftarrowtail":"↢","LeftCeiling":"⌈","LeftDoubleBracket":"⟦","LeftDownTeeVector":"⥡","LeftDownVectorBar":"⥙","LeftDownVector":"⇃","LeftFloor":"⌊","leftharpoondown":"↽","leftharpoonup":"↼","leftleftarrows":"⇇","leftrightarrow":"↔","LeftRightArrow":"↔","Leftrightarrow":"⇔","leftrightarrows":"⇆","leftrightharpoons":"⇋","leftrightsquigarrow":"↭","LeftRightVector":"⥎","LeftTeeArrow":"↤","LeftTee":"⊣","LeftTeeVector":"⥚","leftthreetimes":"⋋","LeftTriangleBar":"⧏","LeftTriangle":"⊲","LeftTriangleEqual":"⊴","LeftUpDownVector":"⥑","LeftUpTeeVector":"⥠","LeftUpVectorBar":"⥘","LeftUpVector":"↿","LeftVectorBar":"⥒","LeftVector":"↼","lEg":"⪋","leg":"⋚","leq":"≤","leqq":"≦","leqslant":"⩽","lescc":"⪨","les":"⩽","lesdot":"⩿","lesdoto":"⪁","lesdotor":"⪃","lesg":"⋚︀","lesges":"⪓","lessapprox":"⪅","lessdot":"⋖","lesseqgtr":"⋚","lesseqqgtr":"⪋","LessEqualGreater":"⋚","LessFullEqual":"≦","LessGreater":"≶","lessgtr":"≶","LessLess":"⪡","lesssim":"≲","LessSlantEqual":"⩽","LessTilde":"≲","lfisht":"⥼","lfloor":"⌊","Lfr":"𝔏","lfr":"𝔩","lg":"≶","lgE":"⪑","lHar":"⥢","lhard":"↽","lharu":"↼","lharul":"⥪","lhblk":"▄","LJcy":"Љ","ljcy":"љ","llarr":"⇇","ll":"≪","Ll":"⋘","llcorner":"⌞","Lleftarrow":"⇚","llhard":"⥫","lltri":"◺","Lmidot":"Ŀ","lmidot":"ŀ","lmoustache":"⎰","lmoust":"⎰","lnap":"⪉","lnapprox":"⪉","lne":"⪇","lnE":"≨","lneq":"⪇","lneqq":"≨","lnsim":"⋦","loang":"⟬","loarr":"⇽","lobrk":"⟦","longleftarrow":"⟵","LongLeftArrow":"⟵","Longleftarrow":"⟸","longleftrightarrow":"⟷","LongLeftRightArrow":"⟷","Longleftrightarrow":"⟺","longmapsto":"⟼","longrightarrow":"⟶","LongRightArrow":"⟶","Longrightarrow":"⟹","looparrowleft":"↫","looparrowright":"↬","lopar":"⦅","Lopf":"𝕃","lopf":"𝕝","loplus":"⨭","lotimes":"⨴","lowast":"∗","lowbar":"_","LowerLeftArrow":"↙","LowerRightArrow":"↘","loz":"◊","lozenge":"◊","lozf":"⧫","lpar":"(","lparlt":"⦓","lrarr":"⇆","lrcorner":"⌟","lrhar":"⇋","lrhard":"⥭","lrm":"‎","lrtri":"⊿","lsaquo":"‹","lscr":"𝓁","Lscr":"ℒ","lsh":"↰","Lsh":"↰","lsim":"≲","lsime":"⪍","lsimg":"⪏","lsqb":"[","lsquo":"‘","lsquor":"‚","Lstrok":"Ł","lstrok":"ł","ltcc":"⪦","ltcir":"⩹","lt":"<","LT":"<","Lt":"≪","ltdot":"⋖","lthree":"⋋","ltimes":"⋉","ltlarr":"⥶","ltquest":"⩻","ltri":"◃","ltrie":"⊴","ltrif":"◂","ltrPar":"⦖","lurdshar":"⥊","luruhar":"⥦","lvertneqq":"≨︀","lvnE":"≨︀","macr":"¯","male":"♂","malt":"✠","maltese":"✠","Map":"⤅","map":"↦","mapsto":"↦","mapstodown":"↧","mapstoleft":"↤","mapstoup":"↥","marker":"▮","mcomma":"⨩","Mcy":"М","mcy":"м","mdash":"—","mDDot":"∺","measuredangle":"∡","MediumSpace":" ","Mellintrf":"ℳ","Mfr":"𝔐","mfr":"𝔪","mho":"℧","micro":"µ","midast":"*","midcir":"⫰","mid":"∣","middot":"·","minusb":"⊟","minus":"−","minusd":"∸","minusdu":"⨪","MinusPlus":"∓","mlcp":"⫛","mldr":"…","mnplus":"∓","models":"⊧","Mopf":"𝕄","mopf":"𝕞","mp":"∓","mscr":"𝓂","Mscr":"ℳ","mstpos":"∾","Mu":"Μ","mu":"μ","multimap":"⊸","mumap":"⊸","nabla":"∇","Nacute":"Ń","nacute":"ń","nang":"∠⃒","nap":"≉","napE":"⩰̸","napid":"≋̸","napos":"ŉ","napprox":"≉","natural":"♮","naturals":"ℕ","natur":"♮","nbsp":" ","nbump":"≎̸","nbumpe":"≏̸","ncap":"⩃","Ncaron":"Ň","ncaron":"ň","Ncedil":"Ņ","ncedil":"ņ","ncong":"≇","ncongdot":"⩭̸","ncup":"⩂","Ncy":"Н","ncy":"н","ndash":"–","nearhk":"⤤","nearr":"↗","neArr":"⇗","nearrow":"↗","ne":"≠","nedot":"≐̸","NegativeMediumSpace":"​","NegativeThickSpace":"​","NegativeThinSpace":"​","NegativeVeryThinSpace":"​","nequiv":"≢","nesear":"⤨","nesim":"≂̸","NestedGreaterGreater":"≫","NestedLessLess":"≪","NewLine":"\\n","nexist":"∄","nexists":"∄","Nfr":"𝔑","nfr":"𝔫","ngE":"≧̸","nge":"≱","ngeq":"≱","ngeqq":"≧̸","ngeqslant":"⩾̸","nges":"⩾̸","nGg":"⋙̸","ngsim":"≵","nGt":"≫⃒","ngt":"≯","ngtr":"≯","nGtv":"≫̸","nharr":"↮","nhArr":"⇎","nhpar":"⫲","ni":"∋","nis":"⋼","nisd":"⋺","niv":"∋","NJcy":"Њ","njcy":"њ","nlarr":"↚","nlArr":"⇍","nldr":"‥","nlE":"≦̸","nle":"≰","nleftarrow":"↚","nLeftarrow":"⇍","nleftrightarrow":"↮","nLeftrightarrow":"⇎","nleq":"≰","nleqq":"≦̸","nleqslant":"⩽̸","nles":"⩽̸","nless":"≮","nLl":"⋘̸","nlsim":"≴","nLt":"≪⃒","nlt":"≮","nltri":"⋪","nltrie":"⋬","nLtv":"≪̸","nmid":"∤","NoBreak":"⁠","NonBreakingSpace":" ","nopf":"𝕟","Nopf":"ℕ","Not":"⫬","not":"¬","NotCongruent":"≢","NotCupCap":"≭","NotDoubleVerticalBar":"∦","NotElement":"∉","NotEqual":"≠","NotEqualTilde":"≂̸","NotExists":"∄","NotGreater":"≯","NotGreaterEqual":"≱","NotGreaterFullEqual":"≧̸","NotGreaterGreater":"≫̸","NotGreaterLess":"≹","NotGreaterSlantEqual":"⩾̸","NotGreaterTilde":"≵","NotHumpDownHump":"≎̸","NotHumpEqual":"≏̸","notin":"∉","notindot":"⋵̸","notinE":"⋹̸","notinva":"∉","notinvb":"⋷","notinvc":"⋶","NotLeftTriangleBar":"⧏̸","NotLeftTriangle":"⋪","NotLeftTriangleEqual":"⋬","NotLess":"≮","NotLessEqual":"≰","NotLessGreater":"≸","NotLessLess":"≪̸","NotLessSlantEqual":"⩽̸","NotLessTilde":"≴","NotNestedGreaterGreater":"⪢̸","NotNestedLessLess":"⪡̸","notni":"∌","notniva":"∌","notnivb":"⋾","notnivc":"⋽","NotPrecedes":"⊀","NotPrecedesEqual":"⪯̸","NotPrecedesSlantEqual":"⋠","NotReverseElement":"∌","NotRightTriangleBar":"⧐̸","NotRightTriangle":"⋫","NotRightTriangleEqual":"⋭","NotSquareSubset":"⊏̸","NotSquareSubsetEqual":"⋢","NotSquareSuperset":"⊐̸","NotSquareSupersetEqual":"⋣","NotSubset":"⊂⃒","NotSubsetEqual":"⊈","NotSucceeds":"⊁","NotSucceedsEqual":"⪰̸","NotSucceedsSlantEqual":"⋡","NotSucceedsTilde":"≿̸","NotSuperset":"⊃⃒","NotSupersetEqual":"⊉","NotTilde":"≁","NotTildeEqual":"≄","NotTildeFullEqual":"≇","NotTildeTilde":"≉","NotVerticalBar":"∤","nparallel":"∦","npar":"∦","nparsl":"⫽⃥","npart":"∂̸","npolint":"⨔","npr":"⊀","nprcue":"⋠","nprec":"⊀","npreceq":"⪯̸","npre":"⪯̸","nrarrc":"⤳̸","nrarr":"↛","nrArr":"⇏","nrarrw":"↝̸","nrightarrow":"↛","nRightarrow":"⇏","nrtri":"⋫","nrtrie":"⋭","nsc":"⊁","nsccue":"⋡","nsce":"⪰̸","Nscr":"𝒩","nscr":"𝓃","nshortmid":"∤","nshortparallel":"∦","nsim":"≁","nsime":"≄","nsimeq":"≄","nsmid":"∤","nspar":"∦","nsqsube":"⋢","nsqsupe":"⋣","nsub":"⊄","nsubE":"⫅̸","nsube":"⊈","nsubset":"⊂⃒","nsubseteq":"⊈","nsubseteqq":"⫅̸","nsucc":"⊁","nsucceq":"⪰̸","nsup":"⊅","nsupE":"⫆̸","nsupe":"⊉","nsupset":"⊃⃒","nsupseteq":"⊉","nsupseteqq":"⫆̸","ntgl":"≹","Ntilde":"Ñ","ntilde":"ñ","ntlg":"≸","ntriangleleft":"⋪","ntrianglelefteq":"⋬","ntriangleright":"⋫","ntrianglerighteq":"⋭","Nu":"Ν","nu":"ν","num":"#","numero":"№","numsp":" ","nvap":"≍⃒","nvdash":"⊬","nvDash":"⊭","nVdash":"⊮","nVDash":"⊯","nvge":"≥⃒","nvgt":">⃒","nvHarr":"⤄","nvinfin":"⧞","nvlArr":"⤂","nvle":"≤⃒","nvlt":"<⃒","nvltrie":"⊴⃒","nvrArr":"⤃","nvrtrie":"⊵⃒","nvsim":"∼⃒","nwarhk":"⤣","nwarr":"↖","nwArr":"⇖","nwarrow":"↖","nwnear":"⤧","Oacute":"Ó","oacute":"ó","oast":"⊛","Ocirc":"Ô","ocirc":"ô","ocir":"⊚","Ocy":"О","ocy":"о","odash":"⊝","Odblac":"Ő","odblac":"ő","odiv":"⨸","odot":"⊙","odsold":"⦼","OElig":"Œ","oelig":"œ","ofcir":"⦿","Ofr":"𝔒","ofr":"𝔬","ogon":"˛","Ograve":"Ò","ograve":"ò","ogt":"⧁","ohbar":"⦵","ohm":"Ω","oint":"∮","olarr":"↺","olcir":"⦾","olcross":"⦻","oline":"‾","olt":"⧀","Omacr":"Ō","omacr":"ō","Omega":"Ω","omega":"ω","Omicron":"Ο","omicron":"ο","omid":"⦶","ominus":"⊖","Oopf":"𝕆","oopf":"𝕠","opar":"⦷","OpenCurlyDoubleQuote":"“","OpenCurlyQuote":"‘","operp":"⦹","oplus":"⊕","orarr":"↻","Or":"⩔","or":"∨","ord":"⩝","order":"ℴ","orderof":"ℴ","ordf":"ª","ordm":"º","origof":"⊶","oror":"⩖","orslope":"⩗","orv":"⩛","oS":"Ⓢ","Oscr":"𝒪","oscr":"ℴ","Oslash":"Ø","oslash":"ø","osol":"⊘","Otilde":"Õ","otilde":"õ","otimesas":"⨶","Otimes":"⨷","otimes":"⊗","Ouml":"Ö","ouml":"ö","ovbar":"⌽","OverBar":"‾","OverBrace":"⏞","OverBracket":"⎴","OverParenthesis":"⏜","para":"¶","parallel":"∥","par":"∥","parsim":"⫳","parsl":"⫽","part":"∂","PartialD":"∂","Pcy":"П","pcy":"п","percnt":"%","period":".","permil":"‰","perp":"⊥","pertenk":"‱","Pfr":"𝔓","pfr":"𝔭","Phi":"Φ","phi":"φ","phiv":"ϕ","phmmat":"ℳ","phone":"☎","Pi":"Π","pi":"π","pitchfork":"⋔","piv":"ϖ","planck":"ℏ","planckh":"ℎ","plankv":"ℏ","plusacir":"⨣","plusb":"⊞","pluscir":"⨢","plus":"+","plusdo":"∔","plusdu":"⨥","pluse":"⩲","PlusMinus":"±","plusmn":"±","plussim":"⨦","plustwo":"⨧","pm":"±","Poincareplane":"ℌ","pointint":"⨕","popf":"𝕡","Popf":"ℙ","pound":"£","prap":"⪷","Pr":"⪻","pr":"≺","prcue":"≼","precapprox":"⪷","prec":"≺","preccurlyeq":"≼","Precedes":"≺","PrecedesEqual":"⪯","PrecedesSlantEqual":"≼","PrecedesTilde":"≾","preceq":"⪯","precnapprox":"⪹","precneqq":"⪵","precnsim":"⋨","pre":"⪯","prE":"⪳","precsim":"≾","prime":"′","Prime":"″","primes":"ℙ","prnap":"⪹","prnE":"⪵","prnsim":"⋨","prod":"∏","Product":"∏","profalar":"⌮","profline":"⌒","profsurf":"⌓","prop":"∝","Proportional":"∝","Proportion":"∷","propto":"∝","prsim":"≾","prurel":"⊰","Pscr":"𝒫","pscr":"𝓅","Psi":"Ψ","psi":"ψ","puncsp":" ","Qfr":"𝔔","qfr":"𝔮","qint":"⨌","qopf":"𝕢","Qopf":"ℚ","qprime":"⁗","Qscr":"𝒬","qscr":"𝓆","quaternions":"ℍ","quatint":"⨖","quest":"?","questeq":"≟","quot":"\\"","QUOT":"\\"","rAarr":"⇛","race":"∽̱","Racute":"Ŕ","racute":"ŕ","radic":"√","raemptyv":"⦳","rang":"⟩","Rang":"⟫","rangd":"⦒","range":"⦥","rangle":"⟩","raquo":"»","rarrap":"⥵","rarrb":"⇥","rarrbfs":"⤠","rarrc":"⤳","rarr":"→","Rarr":"↠","rArr":"⇒","rarrfs":"⤞","rarrhk":"↪","rarrlp":"↬","rarrpl":"⥅","rarrsim":"⥴","Rarrtl":"⤖","rarrtl":"↣","rarrw":"↝","ratail":"⤚","rAtail":"⤜","ratio":"∶","rationals":"ℚ","rbarr":"⤍","rBarr":"⤏","RBarr":"⤐","rbbrk":"❳","rbrace":"}","rbrack":"]","rbrke":"⦌","rbrksld":"⦎","rbrkslu":"⦐","Rcaron":"Ř","rcaron":"ř","Rcedil":"Ŗ","rcedil":"ŗ","rceil":"⌉","rcub":"}","Rcy":"Р","rcy":"р","rdca":"⤷","rdldhar":"⥩","rdquo":"”","rdquor":"”","rdsh":"↳","real":"ℜ","realine":"ℛ","realpart":"ℜ","reals":"ℝ","Re":"ℜ","rect":"▭","reg":"®","REG":"®","ReverseElement":"∋","ReverseEquilibrium":"⇋","ReverseUpEquilibrium":"⥯","rfisht":"⥽","rfloor":"⌋","rfr":"𝔯","Rfr":"ℜ","rHar":"⥤","rhard":"⇁","rharu":"⇀","rharul":"⥬","Rho":"Ρ","rho":"ρ","rhov":"ϱ","RightAngleBracket":"⟩","RightArrowBar":"⇥","rightarrow":"→","RightArrow":"→","Rightarrow":"⇒","RightArrowLeftArrow":"⇄","rightarrowtail":"↣","RightCeiling":"⌉","RightDoubleBracket":"⟧","RightDownTeeVector":"⥝","RightDownVectorBar":"⥕","RightDownVector":"⇂","RightFloor":"⌋","rightharpoondown":"⇁","rightharpoonup":"⇀","rightleftarrows":"⇄","rightleftharpoons":"⇌","rightrightarrows":"⇉","rightsquigarrow":"↝","RightTeeArrow":"↦","RightTee":"⊢","RightTeeVector":"⥛","rightthreetimes":"⋌","RightTriangleBar":"⧐","RightTriangle":"⊳","RightTriangleEqual":"⊵","RightUpDownVector":"⥏","RightUpTeeVector":"⥜","RightUpVectorBar":"⥔","RightUpVector":"↾","RightVectorBar":"⥓","RightVector":"⇀","ring":"˚","risingdotseq":"≓","rlarr":"⇄","rlhar":"⇌","rlm":"‏","rmoustache":"⎱","rmoust":"⎱","rnmid":"⫮","roang":"⟭","roarr":"⇾","robrk":"⟧","ropar":"⦆","ropf":"𝕣","Ropf":"ℝ","roplus":"⨮","rotimes":"⨵","RoundImplies":"⥰","rpar":")","rpargt":"⦔","rppolint":"⨒","rrarr":"⇉","Rrightarrow":"⇛","rsaquo":"›","rscr":"𝓇","Rscr":"ℛ","rsh":"↱","Rsh":"↱","rsqb":"]","rsquo":"’","rsquor":"’","rthree":"⋌","rtimes":"⋊","rtri":"▹","rtrie":"⊵","rtrif":"▸","rtriltri":"⧎","RuleDelayed":"⧴","ruluhar":"⥨","rx":"℞","Sacute":"Ś","sacute":"ś","sbquo":"‚","scap":"⪸","Scaron":"Š","scaron":"š","Sc":"⪼","sc":"≻","sccue":"≽","sce":"⪰","scE":"⪴","Scedil":"Ş","scedil":"ş","Scirc":"Ŝ","scirc":"ŝ","scnap":"⪺","scnE":"⪶","scnsim":"⋩","scpolint":"⨓","scsim":"≿","Scy":"С","scy":"с","sdotb":"⊡","sdot":"⋅","sdote":"⩦","searhk":"⤥","searr":"↘","seArr":"⇘","searrow":"↘","sect":"§","semi":";","seswar":"⤩","setminus":"∖","setmn":"∖","sext":"✶","Sfr":"𝔖","sfr":"𝔰","sfrown":"⌢","sharp":"♯","SHCHcy":"Щ","shchcy":"щ","SHcy":"Ш","shcy":"ш","ShortDownArrow":"↓","ShortLeftArrow":"←","shortmid":"∣","shortparallel":"∥","ShortRightArrow":"→","ShortUpArrow":"↑","shy":"­","Sigma":"Σ","sigma":"σ","sigmaf":"ς","sigmav":"ς","sim":"∼","simdot":"⩪","sime":"≃","simeq":"≃","simg":"⪞","simgE":"⪠","siml":"⪝","simlE":"⪟","simne":"≆","simplus":"⨤","simrarr":"⥲","slarr":"←","SmallCircle":"∘","smallsetminus":"∖","smashp":"⨳","smeparsl":"⧤","smid":"∣","smile":"⌣","smt":"⪪","smte":"⪬","smtes":"⪬︀","SOFTcy":"Ь","softcy":"ь","solbar":"⌿","solb":"⧄","sol":"/","Sopf":"𝕊","sopf":"𝕤","spades":"♠","spadesuit":"♠","spar":"∥","sqcap":"⊓","sqcaps":"⊓︀","sqcup":"⊔","sqcups":"⊔︀","Sqrt":"√","sqsub":"⊏","sqsube":"⊑","sqsubset":"⊏","sqsubseteq":"⊑","sqsup":"⊐","sqsupe":"⊒","sqsupset":"⊐","sqsupseteq":"⊒","square":"□","Square":"□","SquareIntersection":"⊓","SquareSubset":"⊏","SquareSubsetEqual":"⊑","SquareSuperset":"⊐","SquareSupersetEqual":"⊒","SquareUnion":"⊔","squarf":"▪","squ":"□","squf":"▪","srarr":"→","Sscr":"𝒮","sscr":"𝓈","ssetmn":"∖","ssmile":"⌣","sstarf":"⋆","Star":"⋆","star":"☆","starf":"★","straightepsilon":"ϵ","straightphi":"ϕ","strns":"¯","sub":"⊂","Sub":"⋐","subdot":"⪽","subE":"⫅","sube":"⊆","subedot":"⫃","submult":"⫁","subnE":"⫋","subne":"⊊","subplus":"⪿","subrarr":"⥹","subset":"⊂","Subset":"⋐","subseteq":"⊆","subseteqq":"⫅","SubsetEqual":"⊆","subsetneq":"⊊","subsetneqq":"⫋","subsim":"⫇","subsub":"⫕","subsup":"⫓","succapprox":"⪸","succ":"≻","succcurlyeq":"≽","Succeeds":"≻","SucceedsEqual":"⪰","SucceedsSlantEqual":"≽","SucceedsTilde":"≿","succeq":"⪰","succnapprox":"⪺","succneqq":"⪶","succnsim":"⋩","succsim":"≿","SuchThat":"∋","sum":"∑","Sum":"∑","sung":"♪","sup1":"¹","sup2":"²","sup3":"³","sup":"⊃","Sup":"⋑","supdot":"⪾","supdsub":"⫘","supE":"⫆","supe":"⊇","supedot":"⫄","Superset":"⊃","SupersetEqual":"⊇","suphsol":"⟉","suphsub":"⫗","suplarr":"⥻","supmult":"⫂","supnE":"⫌","supne":"⊋","supplus":"⫀","supset":"⊃","Supset":"⋑","supseteq":"⊇","supseteqq":"⫆","supsetneq":"⊋","supsetneqq":"⫌","supsim":"⫈","supsub":"⫔","supsup":"⫖","swarhk":"⤦","swarr":"↙","swArr":"⇙","swarrow":"↙","swnwar":"⤪","szlig":"ß","Tab":"\\t","target":"⌖","Tau":"Τ","tau":"τ","tbrk":"⎴","Tcaron":"Ť","tcaron":"ť","Tcedil":"Ţ","tcedil":"ţ","Tcy":"Т","tcy":"т","tdot":"⃛","telrec":"⌕","Tfr":"𝔗","tfr":"𝔱","there4":"∴","therefore":"∴","Therefore":"∴","Theta":"Θ","theta":"θ","thetasym":"ϑ","thetav":"ϑ","thickapprox":"≈","thicksim":"∼","ThickSpace":"  ","ThinSpace":" ","thinsp":" ","thkap":"≈","thksim":"∼","THORN":"Þ","thorn":"þ","tilde":"˜","Tilde":"∼","TildeEqual":"≃","TildeFullEqual":"≅","TildeTilde":"≈","timesbar":"⨱","timesb":"⊠","times":"×","timesd":"⨰","tint":"∭","toea":"⤨","topbot":"⌶","topcir":"⫱","top":"⊤","Topf":"𝕋","topf":"𝕥","topfork":"⫚","tosa":"⤩","tprime":"‴","trade":"™","TRADE":"™","triangle":"▵","triangledown":"▿","triangleleft":"◃","trianglelefteq":"⊴","triangleq":"≜","triangleright":"▹","trianglerighteq":"⊵","tridot":"◬","trie":"≜","triminus":"⨺","TripleDot":"⃛","triplus":"⨹","trisb":"⧍","tritime":"⨻","trpezium":"⏢","Tscr":"𝒯","tscr":"𝓉","TScy":"Ц","tscy":"ц","TSHcy":"Ћ","tshcy":"ћ","Tstrok":"Ŧ","tstrok":"ŧ","twixt":"≬","twoheadleftarrow":"↞","twoheadrightarrow":"↠","Uacute":"Ú","uacute":"ú","uarr":"↑","Uarr":"↟","uArr":"⇑","Uarrocir":"⥉","Ubrcy":"Ў","ubrcy":"ў","Ubreve":"Ŭ","ubreve":"ŭ","Ucirc":"Û","ucirc":"û","Ucy":"У","ucy":"у","udarr":"⇅","Udblac":"Ű","udblac":"ű","udhar":"⥮","ufisht":"⥾","Ufr":"𝔘","ufr":"𝔲","Ugrave":"Ù","ugrave":"ù","uHar":"⥣","uharl":"↿","uharr":"↾","uhblk":"▀","ulcorn":"⌜","ulcorner":"⌜","ulcrop":"⌏","ultri":"◸","Umacr":"Ū","umacr":"ū","uml":"¨","UnderBar":"_","UnderBrace":"⏟","UnderBracket":"⎵","UnderParenthesis":"⏝","Union":"⋃","UnionPlus":"⊎","Uogon":"Ų","uogon":"ų","Uopf":"𝕌","uopf":"𝕦","UpArrowBar":"⤒","uparrow":"↑","UpArrow":"↑","Uparrow":"⇑","UpArrowDownArrow":"⇅","updownarrow":"↕","UpDownArrow":"↕","Updownarrow":"⇕","UpEquilibrium":"⥮","upharpoonleft":"↿","upharpoonright":"↾","uplus":"⊎","UpperLeftArrow":"↖","UpperRightArrow":"↗","upsi":"υ","Upsi":"ϒ","upsih":"ϒ","Upsilon":"Υ","upsilon":"υ","UpTeeArrow":"↥","UpTee":"⊥","upuparrows":"⇈","urcorn":"⌝","urcorner":"⌝","urcrop":"⌎","Uring":"Ů","uring":"ů","urtri":"◹","Uscr":"𝒰","uscr":"𝓊","utdot":"⋰","Utilde":"Ũ","utilde":"ũ","utri":"▵","utrif":"▴","uuarr":"⇈","Uuml":"Ü","uuml":"ü","uwangle":"⦧","vangrt":"⦜","varepsilon":"ϵ","varkappa":"ϰ","varnothing":"∅","varphi":"ϕ","varpi":"ϖ","varpropto":"∝","varr":"↕","vArr":"⇕","varrho":"ϱ","varsigma":"ς","varsubsetneq":"⊊︀","varsubsetneqq":"⫋︀","varsupsetneq":"⊋︀","varsupsetneqq":"⫌︀","vartheta":"ϑ","vartriangleleft":"⊲","vartriangleright":"⊳","vBar":"⫨","Vbar":"⫫","vBarv":"⫩","Vcy":"В","vcy":"в","vdash":"⊢","vDash":"⊨","Vdash":"⊩","VDash":"⊫","Vdashl":"⫦","veebar":"⊻","vee":"∨","Vee":"⋁","veeeq":"≚","vellip":"⋮","verbar":"|","Verbar":"‖","vert":"|","Vert":"‖","VerticalBar":"∣","VerticalLine":"|","VerticalSeparator":"❘","VerticalTilde":"≀","VeryThinSpace":" ","Vfr":"𝔙","vfr":"𝔳","vltri":"⊲","vnsub":"⊂⃒","vnsup":"⊃⃒","Vopf":"𝕍","vopf":"𝕧","vprop":"∝","vrtri":"⊳","Vscr":"𝒱","vscr":"𝓋","vsubnE":"⫋︀","vsubne":"⊊︀","vsupnE":"⫌︀","vsupne":"⊋︀","Vvdash":"⊪","vzigzag":"⦚","Wcirc":"Ŵ","wcirc":"ŵ","wedbar":"⩟","wedge":"∧","Wedge":"⋀","wedgeq":"≙","weierp":"℘","Wfr":"𝔚","wfr":"𝔴","Wopf":"𝕎","wopf":"𝕨","wp":"℘","wr":"≀","wreath":"≀","Wscr":"𝒲","wscr":"𝓌","xcap":"⋂","xcirc":"◯","xcup":"⋃","xdtri":"▽","Xfr":"𝔛","xfr":"𝔵","xharr":"⟷","xhArr":"⟺","Xi":"Ξ","xi":"ξ","xlarr":"⟵","xlArr":"⟸","xmap":"⟼","xnis":"⋻","xodot":"⨀","Xopf":"𝕏","xopf":"𝕩","xoplus":"⨁","xotime":"⨂","xrarr":"⟶","xrArr":"⟹","Xscr":"𝒳","xscr":"𝓍","xsqcup":"⨆","xuplus":"⨄","xutri":"△","xvee":"⋁","xwedge":"⋀","Yacute":"Ý","yacute":"ý","YAcy":"Я","yacy":"я","Ycirc":"Ŷ","ycirc":"ŷ","Ycy":"Ы","ycy":"ы","yen":"¥","Yfr":"𝔜","yfr":"𝔶","YIcy":"Ї","yicy":"ї","Yopf":"𝕐","yopf":"𝕪","Yscr":"𝒴","yscr":"𝓎","YUcy":"Ю","yucy":"ю","yuml":"ÿ","Yuml":"Ÿ","Zacute":"Ź","zacute":"ź","Zcaron":"Ž","zcaron":"ž","Zcy":"З","zcy":"з","Zdot":"Ż","zdot":"ż","zeetrf":"ℨ","ZeroWidthSpace":"​","Zeta":"Ζ","zeta":"ζ","zfr":"𝔷","Zfr":"ℨ","ZHcy":"Ж","zhcy":"ж","zigrarr":"⇝","zopf":"𝕫","Zopf":"ℤ","Zscr":"𝒵","zscr":"𝓏","zwj":"‍","zwnj":"‌"}')},function(d,h,i){var e={};function t(n,r,l){var a,c,s,o,u,f="";for(typeof r!="string"&&(l=r,r=t.defaultChars),l===void 0&&(l=!0),u=function(p){var _,m,g=e[p];if(g)return g;for(g=e[p]=[],_=0;_<128;_++)m=String.fromCharCode(_),/^[0-9a-z]$/i.test(m)?g.push(m):g.push("%"+("0"+_.toString(16).toUpperCase()).slice(-2));for(_=0;_<p.length;_++)g[p.charCodeAt(_)]=p[_];return g}(r),a=0,c=n.length;a<c;a++)if(s=n.charCodeAt(a),l&&s===37&&a+2<c&&/^[0-9a-f]{2}$/i.test(n.slice(a+1,a+3)))f+=n.slice(a,a+3),a+=2;else if(s<128)f+=u[s];else if(s>=55296&&s<=57343){if(s>=55296&&s<=56319&&a+1<c&&(o=n.charCodeAt(a+1))>=56320&&o<=57343){f+=encodeURIComponent(n[a]+n[a+1]),a++;continue}f+="%EF%BF%BD"}else f+=encodeURIComponent(n[a]);return f}t.defaultChars=";/?:@&=+$,-_.!~*'()#",t.componentChars="-_.!~*'()",d.exports=t},function(d,h,i){var e={};function t(n,r){var l;return typeof r!="string"&&(r=t.defaultChars),l=function(a){var c,s,o=e[a];if(o)return o;for(o=e[a]=[],c=0;c<128;c++)s=String.fromCharCode(c),o.push(s);for(c=0;c<a.length;c++)o[s=a.charCodeAt(c)]="%"+("0"+s.toString(16).toUpperCase()).slice(-2);return o}(r),n.replace(/(%[a-f0-9]{2})+/gi,function(a){var c,s,o,u,f,p,_,m="";for(c=0,s=a.length;c<s;c+=3)(o=parseInt(a.slice(c+1,c+3),16))<128?m+=l[o]:(224&o)==192&&c+3<s&&(192&(u=parseInt(a.slice(c+4,c+6),16)))==128?(m+=(_=o<<6&1984|63&u)<128?"��":String.fromCharCode(_),c+=3):(240&o)==224&&c+6<s&&(u=parseInt(a.slice(c+4,c+6),16),f=parseInt(a.slice(c+7,c+9),16),(192&u)==128&&(192&f)==128)?(m+=(_=o<<12&61440|u<<6&4032|63&f)<2048||_>=55296&&_<=57343?"���":String.fromCharCode(_),c+=6):(248&o)==240&&c+9<s&&(u=parseInt(a.slice(c+4,c+6),16),f=parseInt(a.slice(c+7,c+9),16),p=parseInt(a.slice(c+10,c+12),16),(192&u)==128&&(192&f)==128&&(192&p)==128)?((_=o<<18&1835008|u<<12&258048|f<<6&4032|63&p)<65536||_>1114111?m+="����":(_-=65536,m+=String.fromCharCode(55296+(_>>10),56320+(1023&_))),c+=9):m+="�";return m})}t.defaultChars=";/?:@&=+$,#",t.componentChars="",d.exports=t},function(d,h,i){d.exports=function(e){var t="";return t+=e.protocol||"",t+=e.slashes?"//":"",t+=e.auth?e.auth+"@":"",e.hostname&&e.hostname.indexOf(":")!==-1?t+="["+e.hostname+"]":t+=e.hostname||"",t+=e.port?":"+e.port:"",t+=e.pathname||"",t+=e.search||"",t+=e.hash||""}},function(d,h,i){function e(){this.protocol=null,this.slashes=null,this.auth=null,this.port=null,this.hostname=null,this.hash=null,this.search=null,this.pathname=null}var t=/^([a-z0-9.+-]+:)/i,n=/:[0-9]*$/,r=/^(\/\/?(?!\/)[^\?\s]*)(\?[^\s]*)?$/,l=["{","}","|","\\","^","`"].concat(["<",">",'"',"`"," ","\r",`
`,"	"]),a=["'"].concat(l),c=["%","/","?",";","#"].concat(a),s=["/","?","#"],o=/^[+a-z0-9A-Z_-]{0,63}$/,u=/^([+a-z0-9A-Z_-]{0,63})(.*)$/,f={javascript:!0,"javascript:":!0},p={http:!0,https:!0,ftp:!0,gopher:!0,file:!0,"http:":!0,"https:":!0,"ftp:":!0,"gopher:":!0,"file:":!0};e.prototype.parse=function(_,m){var g,k,y,v,b,w=_;if(w=w.trim(),!m&&_.split("#").length===1){var T=r.exec(w);if(T)return this.pathname=T[1],T[2]&&(this.search=T[2]),this}var j=t.exec(w);if(j&&(y=(j=j[0]).toLowerCase(),this.protocol=j,w=w.substr(j.length)),(m||j||w.match(/^\/\/[^@\/]+@[^@\/]+/))&&(!(b=w.substr(0,2)==="//")||j&&f[j]||(w=w.substr(2),this.slashes=!0)),!f[j]&&(b||j&&!p[j])){var S,x,O=-1;for(g=0;g<s.length;g++)(v=w.indexOf(s[g]))!==-1&&(O===-1||v<O)&&(O=v);for((x=O===-1?w.lastIndexOf("@"):w.lastIndexOf("@",O))!==-1&&(S=w.slice(0,x),w=w.slice(x+1),this.auth=S),O=-1,g=0;g<c.length;g++)(v=w.indexOf(c[g]))!==-1&&(O===-1||v<O)&&(O=v);O===-1&&(O=w.length),w[O-1]===":"&&O--;var C=w.slice(0,O);w=w.slice(O),this.parseHost(C),this.hostname=this.hostname||"";var E=this.hostname[0]==="["&&this.hostname[this.hostname.length-1]==="]";if(!E){var A=this.hostname.split(/\./);for(g=0,k=A.length;g<k;g++){var $=A[g];if($&&!$.match(o)){for(var N="",F=0,V=$.length;F<V;F++)$.charCodeAt(F)>127?N+="x":N+=$[F];if(!N.match(o)){var W=A.slice(0,g),R=A.slice(g+1),P=$.match(u);P&&(W.push(P[1]),R.unshift(P[2])),R.length&&(w=R.join(".")+w),this.hostname=W.join(".");break}}}}this.hostname.length>255&&(this.hostname=""),E&&(this.hostname=this.hostname.substr(1,this.hostname.length-2))}var M=w.indexOf("#");M!==-1&&(this.hash=w.substr(M),w=w.slice(0,M));var L=w.indexOf("?");return L!==-1&&(this.search=w.substr(L),w=w.slice(0,L)),w&&(this.pathname=w),p[y]&&this.hostname&&!this.pathname&&(this.pathname=""),this},e.prototype.parseHost=function(_){var m=n.exec(_);m&&((m=m[0])!==":"&&(this.port=m.substr(1)),_=_.substr(0,_.length-m.length)),_&&(this.hostname=_)},d.exports=function(_,m){if(_&&_ instanceof e)return _;var g=new e;return g.parse(_,m),g}},function(d,h,i){h.Any=i(64),h.Cc=i(65),h.Cf=i(148),h.P=i(40),h.Z=i(66)},function(d,h){d.exports=/[\xAD\u0600-\u0605\u061C\u06DD\u070F\u08E2\u180E\u200B-\u200F\u202A-\u202E\u2060-\u2064\u2066-\u206F\uFEFF\uFFF9-\uFFFB]|\uD804[\uDCBD\uDCCD]|\uD82F[\uDCA0-\uDCA3]|\uD834[\uDD73-\uDD7A]|\uDB40[\uDC01\uDC20-\uDC7F]/},function(d,h,i){h.parseLinkLabel=i(150),h.parseLinkDestination=i(151),h.parseLinkTitle=i(152)},function(d,h,i){d.exports=function(e,t,n){var r,l,a,c,s=-1,o=e.posMax,u=e.pos;for(e.pos=t+1,r=1;e.pos<o;){if((a=e.src.charCodeAt(e.pos))===93&&--r===0){l=!0;break}if(c=e.pos,e.md.inline.skipToken(e),a===91){if(c===e.pos-1)r++;else if(n)return e.pos=u,-1}}return l&&(s=e.pos),e.pos=u,s}},function(d,h,i){var e=i(1).unescapeAll;d.exports=function(t,n,r){var l,a,c=n,s={ok:!1,pos:0,lines:0,str:""};if(t.charCodeAt(n)===60){for(n++;n<r;){if((l=t.charCodeAt(n))===10)return s;if(l===62)return s.pos=n+1,s.str=e(t.slice(c+1,n)),s.ok=!0,s;l===92&&n+1<r?n+=2:n++}return s}for(a=0;n<r&&(l=t.charCodeAt(n))!==32&&!(l<32||l===127);)if(l===92&&n+1<r)n+=2;else{if(l===40&&a++,l===41){if(a===0)break;a--}n++}return c===n||a!==0||(s.str=e(t.slice(c,n)),s.lines=0,s.pos=n,s.ok=!0),s}},function(d,h,i){var e=i(1).unescapeAll;d.exports=function(t,n,r){var l,a,c=0,s=n,o={ok:!1,pos:0,lines:0,str:""};if(n>=r||(a=t.charCodeAt(n))!==34&&a!==39&&a!==40)return o;for(n++,a===40&&(a=41);n<r;){if((l=t.charCodeAt(n))===a)return o.pos=n+1,o.lines=c,o.str=e(t.slice(s+1,n)),o.ok=!0,o;l===10?c++:l===92&&n+1<r&&(n++,t.charCodeAt(n)===10&&c++),n++}return o}},function(d,h,i){var e=i(1).assign,t=i(1).unescapeAll,n=i(1).escapeHtml,r={};function l(){this.rules=e({},r)}r.code_inline=function(a,c,s,o,u){var f=a[c];return"<code"+u.renderAttrs(f)+">"+n(a[c].content)+"</code>"},r.code_block=function(a,c,s,o,u){var f=a[c];return"<pre"+u.renderAttrs(f)+"><code>"+n(a[c].content)+`</code></pre>
`},r.fence=function(a,c,s,o,u){var f,p,_,m,g=a[c],k=g.info?t(g.info).trim():"",y="";return k&&(y=k.split(/\s+/g)[0]),(f=s.highlight&&s.highlight(g.content,y)||n(g.content)).indexOf("<pre")===0?f+`
`:k?(p=g.attrIndex("class"),_=g.attrs?g.attrs.slice():[],p<0?_.push(["class",s.langPrefix+y]):_[p][1]+=" "+s.langPrefix+y,m={attrs:_},"<pre><code"+u.renderAttrs(m)+">"+f+`</code></pre>
`):"<pre><code"+u.renderAttrs(g)+">"+f+`</code></pre>
`},r.image=function(a,c,s,o,u){var f=a[c];return f.attrs[f.attrIndex("alt")][1]=u.renderInlineAsText(f.children,s,o),u.renderToken(a,c,s)},r.hardbreak=function(a,c,s){return s.xhtmlOut?`<br />
`:`<br>
`},r.softbreak=function(a,c,s){return s.breaks?s.xhtmlOut?`<br />
`:`<br>
`:`
`},r.text=function(a,c){return n(a[c].content)},r.html_block=function(a,c){return a[c].content},r.html_inline=function(a,c){return a[c].content},l.prototype.renderAttrs=function(a){var c,s,o;if(!a.attrs)return"";for(o="",c=0,s=a.attrs.length;c<s;c++)o+=" "+n(a.attrs[c][0])+'="'+n(a.attrs[c][1])+'"';return o},l.prototype.renderToken=function(a,c,s){var o,u="",f=!1,p=a[c];return p.hidden?"":(p.block&&p.nesting!==-1&&c&&a[c-1].hidden&&(u+=`
`),u+=(p.nesting===-1?"</":"<")+p.tag,u+=this.renderAttrs(p),p.nesting===0&&s.xhtmlOut&&(u+=" /"),p.block&&(f=!0,p.nesting===1&&c+1<a.length&&((o=a[c+1]).type==="inline"||o.hidden||o.nesting===-1&&o.tag===p.tag)&&(f=!1)),u+=f?`>
`:">")},l.prototype.renderInline=function(a,c,s){for(var o,u="",f=this.rules,p=0,_=a.length;p<_;p++)f[o=a[p].type]!==void 0?u+=f[o](a,p,c,s,this):u+=this.renderToken(a,p,c);return u},l.prototype.renderInlineAsText=function(a,c,s){for(var o="",u=0,f=a.length;u<f;u++)a[u].type==="text"?o+=a[u].content:a[u].type==="image"&&(o+=this.renderInlineAsText(a[u].children,c,s));return o},l.prototype.render=function(a,c,s){var o,u,f,p="",_=this.rules;for(o=0,u=a.length;o<u;o++)(f=a[o].type)==="inline"?p+=this.renderInline(a[o].children,c,s):_[f]!==void 0?p+=_[a[o].type](a,o,c,s,this):p+=this.renderToken(a,o,c,s);return p},d.exports=l},function(d,h,i){var e=i(41),t=[["normalize",i(155)],["block",i(156)],["inline",i(157)],["linkify",i(158)],["replacements",i(159)],["smartquotes",i(160)]];function n(){this.ruler=new e;for(var r=0;r<t.length;r++)this.ruler.push(t[r][0],t[r][1])}n.prototype.process=function(r){var l,a,c;for(l=0,a=(c=this.ruler.getRules("")).length;l<a;l++)c[l](r)},n.prototype.State=i(161),d.exports=n},function(d,h,i){var e=/\r\n?|\n/g,t=/\0/g;d.exports=function(n){var r;r=(r=n.src.replace(e,`
`)).replace(t,"�"),n.src=r}},function(d,h,i){d.exports=function(e){var t;e.inlineMode?((t=new e.Token("inline","",0)).content=e.src,t.map=[0,1],t.children=[],e.tokens.push(t)):e.md.block.parse(e.src,e.md,e.env,e.tokens)}},function(d,h,i){d.exports=function(e){var t,n,r,l=e.tokens;for(n=0,r=l.length;n<r;n++)(t=l[n]).type==="inline"&&e.md.inline.parse(t.content,e.md,e.env,t.children)}},function(d,h,i){var e=i(1).arrayReplaceAt;function t(n){return/^<\/a\s*>/i.test(n)}d.exports=function(n){var r,l,a,c,s,o,u,f,p,_,m,g,k,y,v,b,w,T,j=n.tokens;if(n.md.options.linkify){for(l=0,a=j.length;l<a;l++)if(j[l].type==="inline"&&n.md.linkify.pretest(j[l].content))for(k=0,r=(c=j[l].children).length-1;r>=0;r--)if((o=c[r]).type!=="link_close"){if(o.type==="html_inline"&&(T=o.content,/^<a[>\s]/i.test(T)&&k>0&&k--,t(o.content)&&k++),!(k>0)&&o.type==="text"&&n.md.linkify.test(o.content)){for(p=o.content,w=n.md.linkify.match(p),u=[],g=o.level,m=0,f=0;f<w.length;f++)y=w[f].url,v=n.md.normalizeLink(y),n.md.validateLink(v)&&(b=w[f].text,b=w[f].schema?w[f].schema!=="mailto:"||/^mailto:/i.test(b)?n.md.normalizeLinkText(b):n.md.normalizeLinkText("mailto:"+b).replace(/^mailto:/,""):n.md.normalizeLinkText("http://"+b).replace(/^http:\/\//,""),(_=w[f].index)>m&&((s=new n.Token("text","",0)).content=p.slice(m,_),s.level=g,u.push(s)),(s=new n.Token("link_open","a",1)).attrs=[["href",v]],s.level=g++,s.markup="linkify",s.info="auto",u.push(s),(s=new n.Token("text","",0)).content=b,s.level=g,u.push(s),(s=new n.Token("link_close","a",-1)).level=--g,s.markup="linkify",s.info="auto",u.push(s),m=w[f].lastIndex);m<p.length&&((s=new n.Token("text","",0)).content=p.slice(m),s.level=g,u.push(s)),j[l].children=c=e(c,r,u)}}else for(r--;c[r].level!==o.level&&c[r].type!=="link_open";)r--}}},function(d,h,i){var e=/\+-|\.\.|\?\?\?\?|!!!!|,,|--/,t=/\((c|tm|r|p)\)/i,n=/\((c|tm|r|p)\)/gi,r={c:"©",r:"®",p:"§",tm:"™"};function l(s,o){return r[o.toLowerCase()]}function a(s){var o,u,f=0;for(o=s.length-1;o>=0;o--)(u=s[o]).type!=="text"||f||(u.content=u.content.replace(n,l)),u.type==="link_open"&&u.info==="auto"&&f--,u.type==="link_close"&&u.info==="auto"&&f++}function c(s){var o,u,f=0;for(o=s.length-1;o>=0;o--)(u=s[o]).type!=="text"||f||e.test(u.content)&&(u.content=u.content.replace(/\+-/g,"±").replace(/\.{2,}/g,"…").replace(/([?!])…/g,"$1..").replace(/([?!]){4,}/g,"$1$1$1").replace(/,{2,}/g,",").replace(/(^|[^-])---([^-]|$)/gm,"$1—$2").replace(/(^|\s)--(\s|$)/gm,"$1–$2").replace(/(^|[^-\s])--([^-\s]|$)/gm,"$1–$2")),u.type==="link_open"&&u.info==="auto"&&f--,u.type==="link_close"&&u.info==="auto"&&f++}d.exports=function(s){var o;if(s.md.options.typographer)for(o=s.tokens.length-1;o>=0;o--)s.tokens[o].type==="inline"&&(t.test(s.tokens[o].content)&&a(s.tokens[o].children),e.test(s.tokens[o].content)&&c(s.tokens[o].children))}},function(d,h,i){var e=i(1).isWhiteSpace,t=i(1).isPunctChar,n=i(1).isMdAsciiPunct,r=/['"]/,l=/['"]/g;function a(s,o,u){return s.substr(0,o)+u+s.substr(o+1)}function c(s,o){var u,f,p,_,m,g,k,y,v,b,w,T,j,S,x,O,C,E,A,$,N;for(A=[],u=0;u<s.length;u++){for(f=s[u],k=s[u].level,C=A.length-1;C>=0&&!(A[C].level<=k);C--);if(A.length=C+1,f.type==="text"){m=0,g=(p=f.content).length;e:for(;m<g&&(l.lastIndex=m,_=l.exec(p));){if(x=O=!0,m=_.index+1,E=_[0]==="'",v=32,_.index-1>=0)v=p.charCodeAt(_.index-1);else for(C=u-1;C>=0&&s[C].type!=="softbreak"&&s[C].type!=="hardbreak";C--)if(s[C].type==="text"){v=s[C].content.charCodeAt(s[C].content.length-1);break}if(b=32,m<g)b=p.charCodeAt(m);else for(C=u+1;C<s.length&&s[C].type!=="softbreak"&&s[C].type!=="hardbreak";C++)if(s[C].type==="text"){b=s[C].content.charCodeAt(0);break}if(w=n(v)||t(String.fromCharCode(v)),T=n(b)||t(String.fromCharCode(b)),j=e(v),(S=e(b))?x=!1:T&&(j||w||(x=!1)),j?O=!1:w&&(S||T||(O=!1)),b===34&&_[0]==='"'&&v>=48&&v<=57&&(O=x=!1),x&&O&&(x=!1,O=T),x||O){if(O){for(C=A.length-1;C>=0&&(y=A[C],!(A[C].level<k));C--)if(y.single===E&&A[C].level===k){y=A[C],E?($=o.md.options.quotes[2],N=o.md.options.quotes[3]):($=o.md.options.quotes[0],N=o.md.options.quotes[1]),f.content=a(f.content,_.index,N),s[y.token].content=a(s[y.token].content,y.pos,$),m+=N.length-1,y.token===u&&(m+=$.length-1),g=(p=f.content).length,A.length=C;continue e}}x?A.push({token:u,pos:_.index,single:E,level:k}):O&&E&&(f.content=a(f.content,_.index,"’"))}else E&&(f.content=a(f.content,_.index,"’"))}}}}d.exports=function(s){var o;if(s.md.options.typographer)for(o=s.tokens.length-1;o>=0;o--)s.tokens[o].type==="inline"&&r.test(s.tokens[o].content)&&c(s.tokens[o].children,s)}},function(d,h,i){var e=i(42);function t(n,r,l){this.src=n,this.env=l,this.tokens=[],this.inlineMode=!1,this.md=r}t.prototype.Token=e,d.exports=t},function(d,h,i){var e=i(41),t=[["table",i(163),["paragraph","reference"]],["code",i(164)],["fence",i(165),["paragraph","reference","blockquote","list"]],["blockquote",i(166),["paragraph","reference","blockquote","list"]],["hr",i(167),["paragraph","reference","blockquote","list"]],["list",i(168),["paragraph","reference","blockquote"]],["reference",i(169)],["heading",i(170),["paragraph","reference","blockquote"]],["lheading",i(171)],["html_block",i(172),["paragraph","reference","blockquote"]],["paragraph",i(174)]];function n(){this.ruler=new e;for(var r=0;r<t.length;r++)this.ruler.push(t[r][0],t[r][1],{alt:(t[r][2]||[]).slice()})}n.prototype.tokenize=function(r,l,a){for(var c,s=this.ruler.getRules(""),o=s.length,u=l,f=!1,p=r.md.options.maxNesting;u<a&&(r.line=u=r.skipEmptyLines(u),!(u>=a))&&!(r.sCount[u]<r.blkIndent);){if(r.level>=p){r.line=a;break}for(c=0;c<o&&!s[c](r,u,a,!1);c++);r.tight=!f,r.isEmpty(r.line-1)&&(f=!0),(u=r.line)<a&&r.isEmpty(u)&&(f=!0,u++,r.line=u)}},n.prototype.parse=function(r,l,a,c){var s;r&&(s=new this.State(r,l,a,c),this.tokenize(s,s.line,s.lineMax))},n.prototype.State=i(175),d.exports=n},function(d,h,i){var e=i(1).isSpace;function t(r,l){var a=r.bMarks[l]+r.blkIndent,c=r.eMarks[l];return r.src.substr(a,c-a)}function n(r){var l,a=[],c=0,s=r.length,o=0,u=0,f=!1,p=0;for(l=r.charCodeAt(c);c<s;)l===96?f?(f=!1,p=c):o%2==0&&(f=!0,p=c):l!==124||o%2!=0||f||(a.push(r.substring(u,c)),u=c+1),l===92?o++:o=0,++c===s&&f&&(f=!1,c=p+1),l=r.charCodeAt(c);return a.push(r.substring(u)),a}d.exports=function(r,l,a,c){var s,o,u,f,p,_,m,g,k,y,v,b;if(l+2>a||(p=l+1,r.sCount[p]<r.blkIndent)||r.sCount[p]-r.blkIndent>=4||(u=r.bMarks[p]+r.tShift[p])>=r.eMarks[p]||(s=r.src.charCodeAt(u++))!==124&&s!==45&&s!==58)return!1;for(;u<r.eMarks[p];){if((s=r.src.charCodeAt(u))!==124&&s!==45&&s!==58&&!e(s))return!1;u++}for(_=(o=t(r,l+1)).split("|"),k=[],f=0;f<_.length;f++){if(!(y=_[f].trim())){if(f===0||f===_.length-1)continue;return!1}if(!/^:?-+:?$/.test(y))return!1;y.charCodeAt(y.length-1)===58?k.push(y.charCodeAt(0)===58?"center":"right"):y.charCodeAt(0)===58?k.push("left"):k.push("")}if((o=t(r,l).trim()).indexOf("|")===-1||r.sCount[l]-r.blkIndent>=4||(m=(_=n(o.replace(/^\||\|$/g,""))).length)>k.length)return!1;if(c)return!0;for((g=r.push("table_open","table",1)).map=v=[l,0],(g=r.push("thead_open","thead",1)).map=[l,l+1],(g=r.push("tr_open","tr",1)).map=[l,l+1],f=0;f<_.length;f++)(g=r.push("th_open","th",1)).map=[l,l+1],k[f]&&(g.attrs=[["style","text-align:"+k[f]]]),(g=r.push("inline","",0)).content=_[f].trim(),g.map=[l,l+1],g.children=[],g=r.push("th_close","th",-1);for(g=r.push("tr_close","tr",-1),g=r.push("thead_close","thead",-1),(g=r.push("tbody_open","tbody",1)).map=b=[l+2,0],p=l+2;p<a&&!(r.sCount[p]<r.blkIndent)&&(o=t(r,p).trim()).indexOf("|")!==-1&&!(r.sCount[p]-r.blkIndent>=4);p++){for(_=n(o.replace(/^\||\|$/g,"")),g=r.push("tr_open","tr",1),f=0;f<m;f++)g=r.push("td_open","td",1),k[f]&&(g.attrs=[["style","text-align:"+k[f]]]),(g=r.push("inline","",0)).content=_[f]?_[f].trim():"",g.children=[],g=r.push("td_close","td",-1);g=r.push("tr_close","tr",-1)}return g=r.push("tbody_close","tbody",-1),g=r.push("table_close","table",-1),v[1]=b[1]=p,r.line=p,!0}},function(d,h,i){d.exports=function(e,t,n){var r,l,a;if(e.sCount[t]-e.blkIndent<4)return!1;for(l=r=t+1;r<n;)if(e.isEmpty(r))r++;else{if(!(e.sCount[r]-e.blkIndent>=4))break;l=++r}return e.line=l,(a=e.push("code_block","code",0)).content=e.getLines(t,l,4+e.blkIndent,!0),a.map=[t,e.line],!0}},function(d,h,i){d.exports=function(e,t,n,r){var l,a,c,s,o,u,f,p=!1,_=e.bMarks[t]+e.tShift[t],m=e.eMarks[t];if(e.sCount[t]-e.blkIndent>=4||_+3>m||(l=e.src.charCodeAt(_))!==126&&l!==96||(o=_,(a=(_=e.skipChars(_,l))-o)<3)||(f=e.src.slice(o,_),c=e.src.slice(_,m),l===96&&c.indexOf(String.fromCharCode(l))>=0))return!1;if(r)return!0;for(s=t;!(++s>=n)&&!((_=o=e.bMarks[s]+e.tShift[s])<(m=e.eMarks[s])&&e.sCount[s]<e.blkIndent);)if(e.src.charCodeAt(_)===l&&!(e.sCount[s]-e.blkIndent>=4||(_=e.skipChars(_,l))-o<a||(_=e.skipSpaces(_))<m)){p=!0;break}return a=e.sCount[t],e.line=s+(p?1:0),(u=e.push("fence","code",0)).info=c,u.content=e.getLines(t+1,s,a,!0),u.markup=f,u.map=[t,e.line],!0}},function(d,h,i){var e=i(1).isSpace;d.exports=function(t,n,r,l){var a,c,s,o,u,f,p,_,m,g,k,y,v,b,w,T,j,S,x,O,C=t.lineMax,E=t.bMarks[n]+t.tShift[n],A=t.eMarks[n];if(t.sCount[n]-t.blkIndent>=4||t.src.charCodeAt(E++)!==62)return!1;if(l)return!0;for(o=m=t.sCount[n]+E-(t.bMarks[n]+t.tShift[n]),t.src.charCodeAt(E)===32?(E++,o++,m++,a=!1,T=!0):t.src.charCodeAt(E)===9?(T=!0,(t.bsCount[n]+m)%4==3?(E++,o++,m++,a=!1):a=!0):T=!1,g=[t.bMarks[n]],t.bMarks[n]=E;E<A&&(c=t.src.charCodeAt(E),e(c));)c===9?m+=4-(m+t.bsCount[n]+(a?1:0))%4:m++,E++;for(k=[t.bsCount[n]],t.bsCount[n]=t.sCount[n]+1+(T?1:0),f=E>=A,b=[t.sCount[n]],t.sCount[n]=m-o,w=[t.tShift[n]],t.tShift[n]=E-t.bMarks[n],S=t.md.block.ruler.getRules("blockquote"),v=t.parentType,t.parentType="blockquote",O=!1,_=n+1;_<r&&(t.sCount[_]<t.blkIndent&&(O=!0),!((E=t.bMarks[_]+t.tShift[_])>=(A=t.eMarks[_])));_++)if(t.src.charCodeAt(E++)!==62||O){if(f)break;for(j=!1,s=0,u=S.length;s<u;s++)if(S[s](t,_,r,!0)){j=!0;break}if(j){t.lineMax=_,t.blkIndent!==0&&(g.push(t.bMarks[_]),k.push(t.bsCount[_]),w.push(t.tShift[_]),b.push(t.sCount[_]),t.sCount[_]-=t.blkIndent);break}g.push(t.bMarks[_]),k.push(t.bsCount[_]),w.push(t.tShift[_]),b.push(t.sCount[_]),t.sCount[_]=-1}else{for(o=m=t.sCount[_]+E-(t.bMarks[_]+t.tShift[_]),t.src.charCodeAt(E)===32?(E++,o++,m++,a=!1,T=!0):t.src.charCodeAt(E)===9?(T=!0,(t.bsCount[_]+m)%4==3?(E++,o++,m++,a=!1):a=!0):T=!1,g.push(t.bMarks[_]),t.bMarks[_]=E;E<A&&(c=t.src.charCodeAt(E),e(c));)c===9?m+=4-(m+t.bsCount[_]+(a?1:0))%4:m++,E++;f=E>=A,k.push(t.bsCount[_]),t.bsCount[_]=t.sCount[_]+1+(T?1:0),b.push(t.sCount[_]),t.sCount[_]=m-o,w.push(t.tShift[_]),t.tShift[_]=E-t.bMarks[_]}for(y=t.blkIndent,t.blkIndent=0,(x=t.push("blockquote_open","blockquote",1)).markup=">",x.map=p=[n,0],t.md.block.tokenize(t,n,_),(x=t.push("blockquote_close","blockquote",-1)).markup=">",t.lineMax=C,t.parentType=v,p[1]=t.line,s=0;s<w.length;s++)t.bMarks[s+n]=g[s],t.tShift[s+n]=w[s],t.sCount[s+n]=b[s],t.bsCount[s+n]=k[s];return t.blkIndent=y,!0}},function(d,h,i){var e=i(1).isSpace;d.exports=function(t,n,r,l){var a,c,s,o,u=t.bMarks[n]+t.tShift[n],f=t.eMarks[n];if(t.sCount[n]-t.blkIndent>=4||(a=t.src.charCodeAt(u++))!==42&&a!==45&&a!==95)return!1;for(c=1;u<f;){if((s=t.src.charCodeAt(u++))!==a&&!e(s))return!1;s===a&&c++}return!(c<3)&&(l||(t.line=n+1,(o=t.push("hr","hr",0)).map=[n,t.line],o.markup=Array(c+1).join(String.fromCharCode(a))),!0)}},function(d,h,i){var e=i(1).isSpace;function t(r,l){var a,c,s,o;return c=r.bMarks[l]+r.tShift[l],s=r.eMarks[l],(a=r.src.charCodeAt(c++))!==42&&a!==45&&a!==43||c<s&&(o=r.src.charCodeAt(c),!e(o))?-1:c}function n(r,l){var a,c=r.bMarks[l]+r.tShift[l],s=c,o=r.eMarks[l];if(s+1>=o||(a=r.src.charCodeAt(s++))<48||a>57)return-1;for(;;){if(s>=o)return-1;if(!((a=r.src.charCodeAt(s++))>=48&&a<=57)){if(a===41||a===46)break;return-1}if(s-c>=10)return-1}return s<o&&(a=r.src.charCodeAt(s),!e(a))?-1:s}d.exports=function(r,l,a,c){var s,o,u,f,p,_,m,g,k,y,v,b,w,T,j,S,x,O,C,E,A,$,N,F,V,W,R,P,M=!1,L=!0;if(r.sCount[l]-r.blkIndent>=4||r.listIndent>=0&&r.sCount[l]-r.listIndent>=4&&r.sCount[l]<r.blkIndent)return!1;if(c&&r.parentType==="paragraph"&&r.tShift[l]>=r.blkIndent&&(M=!0),(N=n(r,l))>=0){if(m=!0,V=r.bMarks[l]+r.tShift[l],w=Number(r.src.substr(V,N-V-1)),M&&w!==1)return!1}else{if(!((N=t(r,l))>=0))return!1;m=!1}if(M&&r.skipSpaces(N)>=r.eMarks[l])return!1;if(b=r.src.charCodeAt(N-1),c)return!0;for(v=r.tokens.length,m?(P=r.push("ordered_list_open","ol",1),w!==1&&(P.attrs=[["start",w]])):P=r.push("bullet_list_open","ul",1),P.map=y=[l,0],P.markup=String.fromCharCode(b),j=l,F=!1,R=r.md.block.ruler.getRules("list"),O=r.parentType,r.parentType="list";j<a;){for($=N,T=r.eMarks[j],_=S=r.sCount[j]+N-(r.bMarks[l]+r.tShift[l]);$<T;){if((s=r.src.charCodeAt($))===9)S+=4-(S+r.bsCount[j])%4;else{if(s!==32)break;S++}$++}if((p=(o=$)>=T?1:S-_)>4&&(p=1),f=_+p,(P=r.push("list_item_open","li",1)).markup=String.fromCharCode(b),P.map=g=[l,0],A=r.tight,E=r.tShift[l],C=r.sCount[l],x=r.listIndent,r.listIndent=r.blkIndent,r.blkIndent=f,r.tight=!0,r.tShift[l]=o-r.bMarks[l],r.sCount[l]=S,o>=T&&r.isEmpty(l+1)?r.line=Math.min(r.line+2,a):r.md.block.tokenize(r,l,a,!0),r.tight&&!F||(L=!1),F=r.line-l>1&&r.isEmpty(r.line-1),r.blkIndent=r.listIndent,r.listIndent=x,r.tShift[l]=E,r.sCount[l]=C,r.tight=A,(P=r.push("list_item_close","li",-1)).markup=String.fromCharCode(b),j=l=r.line,g[1]=j,o=r.bMarks[l],j>=a||r.sCount[j]<r.blkIndent||r.sCount[l]-r.blkIndent>=4)break;for(W=!1,u=0,k=R.length;u<k;u++)if(R[u](r,j,a,!0)){W=!0;break}if(W)break;if(m){if((N=n(r,j))<0)break}else if((N=t(r,j))<0)break;if(b!==r.src.charCodeAt(N-1))break}return(P=m?r.push("ordered_list_close","ol",-1):r.push("bullet_list_close","ul",-1)).markup=String.fromCharCode(b),y[1]=j,r.line=j,r.parentType=O,L&&function(K,Z){var G,Q,q=K.level+2;for(G=Z+2,Q=K.tokens.length-2;G<Q;G++)K.tokens[G].level===q&&K.tokens[G].type==="paragraph_open"&&(K.tokens[G+2].hidden=!0,K.tokens[G].hidden=!0,G+=2)}(r,v),!0}},function(d,h,i){var e=i(1).normalizeReference,t=i(1).isSpace;d.exports=function(n,r,l,a){var c,s,o,u,f,p,_,m,g,k,y,v,b,w,T,j,S=0,x=n.bMarks[r]+n.tShift[r],O=n.eMarks[r],C=r+1;if(n.sCount[r]-n.blkIndent>=4||n.src.charCodeAt(x)!==91)return!1;for(;++x<O;)if(n.src.charCodeAt(x)===93&&n.src.charCodeAt(x-1)!==92){if(x+1===O||n.src.charCodeAt(x+1)!==58)return!1;break}for(u=n.lineMax,T=n.md.block.ruler.getRules("reference"),k=n.parentType,n.parentType="reference";C<u&&!n.isEmpty(C);C++)if(!(n.sCount[C]-n.blkIndent>3||n.sCount[C]<0)){for(w=!1,p=0,_=T.length;p<_;p++)if(T[p](n,C,u,!0)){w=!0;break}if(w)break}for(O=(b=n.getLines(r,C,n.blkIndent,!1).trim()).length,x=1;x<O;x++){if((c=b.charCodeAt(x))===91)return!1;if(c===93){g=x;break}(c===10||c===92&&++x<O&&b.charCodeAt(x)===10)&&S++}if(g<0||b.charCodeAt(g+1)!==58)return!1;for(x=g+2;x<O;x++)if((c=b.charCodeAt(x))===10)S++;else if(!t(c))break;if(!(y=n.md.helpers.parseLinkDestination(b,x,O)).ok||(f=n.md.normalizeLink(y.str),!n.md.validateLink(f)))return!1;for(s=x=y.pos,o=S+=y.lines,v=x;x<O;x++)if((c=b.charCodeAt(x))===10)S++;else if(!t(c))break;for(y=n.md.helpers.parseLinkTitle(b,x,O),x<O&&v!==x&&y.ok?(j=y.str,x=y.pos,S+=y.lines):(j="",x=s,S=o);x<O&&(c=b.charCodeAt(x),t(c));)x++;if(x<O&&b.charCodeAt(x)!==10&&j)for(j="",x=s,S=o;x<O&&(c=b.charCodeAt(x),t(c));)x++;return!(x<O&&b.charCodeAt(x)!==10)&&!!(m=e(b.slice(1,g)))&&(a||(n.env.references===void 0&&(n.env.references={}),n.env.references[m]===void 0&&(n.env.references[m]={title:j,href:f}),n.parentType=k,n.line=r+S+1),!0)}},function(d,h,i){var e=i(1).isSpace;d.exports=function(t,n,r,l){var a,c,s,o,u=t.bMarks[n]+t.tShift[n],f=t.eMarks[n];if(t.sCount[n]-t.blkIndent>=4||(a=t.src.charCodeAt(u))!==35||u>=f)return!1;for(c=1,a=t.src.charCodeAt(++u);a===35&&u<f&&c<=6;)c++,a=t.src.charCodeAt(++u);return!(c>6||u<f&&!e(a))&&(l||(f=t.skipSpacesBack(f,u),(s=t.skipCharsBack(f,35,u))>u&&e(t.src.charCodeAt(s-1))&&(f=s),t.line=n+1,(o=t.push("heading_open","h"+String(c),1)).markup="########".slice(0,c),o.map=[n,t.line],(o=t.push("inline","",0)).content=t.src.slice(u,f).trim(),o.map=[n,t.line],o.children=[],(o=t.push("heading_close","h"+String(c),-1)).markup="########".slice(0,c)),!0)}},function(d,h,i){d.exports=function(e,t,n){var r,l,a,c,s,o,u,f,p,_,m=t+1,g=e.md.block.ruler.getRules("paragraph");if(e.sCount[t]-e.blkIndent>=4)return!1;for(_=e.parentType,e.parentType="paragraph";m<n&&!e.isEmpty(m);m++)if(!(e.sCount[m]-e.blkIndent>3)){if(e.sCount[m]>=e.blkIndent&&(o=e.bMarks[m]+e.tShift[m])<(u=e.eMarks[m])&&((p=e.src.charCodeAt(o))===45||p===61)&&(o=e.skipChars(o,p),(o=e.skipSpaces(o))>=u)){f=p===61?1:2;break}if(!(e.sCount[m]<0)){for(l=!1,a=0,c=g.length;a<c;a++)if(g[a](e,m,n,!0)){l=!0;break}if(l)break}}return!!f&&(r=e.getLines(t,m,e.blkIndent,!1).trim(),e.line=m+1,(s=e.push("heading_open","h"+String(f),1)).markup=String.fromCharCode(p),s.map=[t,e.line],(s=e.push("inline","",0)).content=r,s.map=[t,e.line-1],s.children=[],(s=e.push("heading_close","h"+String(f),-1)).markup=String.fromCharCode(p),e.parentType=_,!0)}},function(d,h,i){var e=i(173),t=i(67).HTML_OPEN_CLOSE_TAG_RE,n=[[/^<(script|pre|style)(?=(\s|>|$))/i,/<\/(script|pre|style)>/i,!0],[/^<!--/,/-->/,!0],[/^<\?/,/\?>/,!0],[/^<![A-Z]/,/>/,!0],[/^<!\[CDATA\[/,/\]\]>/,!0],[new RegExp("^</?("+e.join("|")+")(?=(\\s|/?>|$))","i"),/^$/,!0],[new RegExp(t.source+"\\s*$"),/^$/,!1]];d.exports=function(r,l,a,c){var s,o,u,f,p=r.bMarks[l]+r.tShift[l],_=r.eMarks[l];if(r.sCount[l]-r.blkIndent>=4||!r.md.options.html||r.src.charCodeAt(p)!==60)return!1;for(f=r.src.slice(p,_),s=0;s<n.length&&!n[s][0].test(f);s++);if(s===n.length)return!1;if(c)return n[s][2];if(o=l+1,!n[s][1].test(f)){for(;o<a&&!(r.sCount[o]<r.blkIndent);o++)if(p=r.bMarks[o]+r.tShift[o],_=r.eMarks[o],f=r.src.slice(p,_),n[s][1].test(f)){f.length!==0&&o++;break}}return r.line=o,(u=r.push("html_block","",0)).map=[l,o],u.content=r.getLines(l,o,r.blkIndent,!0),!0}},function(d,h,i){d.exports=["address","article","aside","base","basefont","blockquote","body","caption","center","col","colgroup","dd","details","dialog","dir","div","dl","dt","fieldset","figcaption","figure","footer","form","frame","frameset","h1","h2","h3","h4","h5","h6","head","header","hr","html","iframe","legend","li","link","main","menu","menuitem","meta","nav","noframes","ol","optgroup","option","p","param","section","source","summary","table","tbody","td","tfoot","th","thead","title","tr","track","ul"]},function(d,h,i){d.exports=function(e,t){var n,r,l,a,c,s,o=t+1,u=e.md.block.ruler.getRules("paragraph"),f=e.lineMax;for(s=e.parentType,e.parentType="paragraph";o<f&&!e.isEmpty(o);o++)if(!(e.sCount[o]-e.blkIndent>3||e.sCount[o]<0)){for(r=!1,l=0,a=u.length;l<a;l++)if(u[l](e,o,f,!0)){r=!0;break}if(r)break}return n=e.getLines(t,o,e.blkIndent,!1).trim(),e.line=o,(c=e.push("paragraph_open","p",1)).map=[t,e.line],(c=e.push("inline","",0)).content=n,c.map=[t,e.line],c.children=[],c=e.push("paragraph_close","p",-1),e.parentType=s,!0}},function(d,h,i){var e=i(42),t=i(1).isSpace;function n(r,l,a,c){var s,o,u,f,p,_,m,g;for(this.src=r,this.md=l,this.env=a,this.tokens=c,this.bMarks=[],this.eMarks=[],this.tShift=[],this.sCount=[],this.bsCount=[],this.blkIndent=0,this.line=0,this.lineMax=0,this.tight=!1,this.ddIndent=-1,this.listIndent=-1,this.parentType="root",this.level=0,this.result="",g=!1,u=f=_=m=0,p=(o=this.src).length;f<p;f++){if(s=o.charCodeAt(f),!g){if(t(s)){_++,s===9?m+=4-m%4:m++;continue}g=!0}s!==10&&f!==p-1||(s!==10&&f++,this.bMarks.push(u),this.eMarks.push(f),this.tShift.push(_),this.sCount.push(m),this.bsCount.push(0),g=!1,_=0,m=0,u=f+1)}this.bMarks.push(o.length),this.eMarks.push(o.length),this.tShift.push(0),this.sCount.push(0),this.bsCount.push(0),this.lineMax=this.bMarks.length-1}n.prototype.push=function(r,l,a){var c=new e(r,l,a);return c.block=!0,a<0&&this.level--,c.level=this.level,a>0&&this.level++,this.tokens.push(c),c},n.prototype.isEmpty=function(r){return this.bMarks[r]+this.tShift[r]>=this.eMarks[r]},n.prototype.skipEmptyLines=function(r){for(var l=this.lineMax;r<l&&!(this.bMarks[r]+this.tShift[r]<this.eMarks[r]);r++);return r},n.prototype.skipSpaces=function(r){for(var l,a=this.src.length;r<a&&(l=this.src.charCodeAt(r),t(l));r++);return r},n.prototype.skipSpacesBack=function(r,l){if(r<=l)return r;for(;r>l;)if(!t(this.src.charCodeAt(--r)))return r+1;return r},n.prototype.skipChars=function(r,l){for(var a=this.src.length;r<a&&this.src.charCodeAt(r)===l;r++);return r},n.prototype.skipCharsBack=function(r,l,a){if(r<=a)return r;for(;r>a;)if(l!==this.src.charCodeAt(--r))return r+1;return r},n.prototype.getLines=function(r,l,a,c){var s,o,u,f,p,_,m,g=r;if(r>=l)return"";for(_=new Array(l-r),s=0;g<l;g++,s++){for(o=0,m=f=this.bMarks[g],p=g+1<l||c?this.eMarks[g]+1:this.eMarks[g];f<p&&o<a;){if(u=this.src.charCodeAt(f),t(u))u===9?o+=4-(o+this.bsCount[g])%4:o++;else{if(!(f-m<this.tShift[g]))break;o++}f++}_[s]=o>a?new Array(o-a+1).join(" ")+this.src.slice(f,p):this.src.slice(f,p)}return _.join("")},n.prototype.Token=e,d.exports=n},function(d,h,i){var e=i(41),t=[["text",i(177)],["newline",i(178)],["escape",i(179)],["backticks",i(180)],["strikethrough",i(68).tokenize],["emphasis",i(69).tokenize],["link",i(181)],["image",i(182)],["autolink",i(183)],["html_inline",i(184)],["entity",i(185)]],n=[["balance_pairs",i(186)],["strikethrough",i(68).postProcess],["emphasis",i(69).postProcess],["text_collapse",i(187)]];function r(){var l;for(this.ruler=new e,l=0;l<t.length;l++)this.ruler.push(t[l][0],t[l][1]);for(this.ruler2=new e,l=0;l<n.length;l++)this.ruler2.push(n[l][0],n[l][1])}r.prototype.skipToken=function(l){var a,c,s=l.pos,o=this.ruler.getRules(""),u=o.length,f=l.md.options.maxNesting,p=l.cache;if(p[s]===void 0){if(l.level<f)for(c=0;c<u&&(l.level++,a=o[c](l,!0),l.level--,!a);c++);else l.pos=l.posMax;a||l.pos++,p[s]=l.pos}else l.pos=p[s]},r.prototype.tokenize=function(l){for(var a,c,s=this.ruler.getRules(""),o=s.length,u=l.posMax,f=l.md.options.maxNesting;l.pos<u;){if(l.level<f)for(c=0;c<o&&!(a=s[c](l,!1));c++);if(a){if(l.pos>=u)break}else l.pending+=l.src[l.pos++]}l.pending&&l.pushPending()},r.prototype.parse=function(l,a,c,s){var o,u,f,p=new this.State(l,a,c,s);for(this.tokenize(p),f=(u=this.ruler2.getRules("")).length,o=0;o<f;o++)u[o](p)},r.prototype.State=i(188),d.exports=r},function(d,h,i){function e(t){switch(t){case 10:case 33:case 35:case 36:case 37:case 38:case 42:case 43:case 45:case 58:case 60:case 61:case 62:case 64:case 91:case 92:case 93:case 94:case 95:case 96:case 123:case 125:case 126:return!0;default:return!1}}d.exports=function(t,n){for(var r=t.pos;r<t.posMax&&!e(t.src.charCodeAt(r));)r++;return r!==t.pos&&(n||(t.pending+=t.src.slice(t.pos,r)),t.pos=r,!0)}},function(d,h,i){var e=i(1).isSpace;d.exports=function(t,n){var r,l,a=t.pos;if(t.src.charCodeAt(a)!==10)return!1;for(r=t.pending.length-1,l=t.posMax,n||(r>=0&&t.pending.charCodeAt(r)===32?r>=1&&t.pending.charCodeAt(r-1)===32?(t.pending=t.pending.replace(/ +$/,""),t.push("hardbreak","br",0)):(t.pending=t.pending.slice(0,-1),t.push("softbreak","br",0)):t.push("softbreak","br",0)),a++;a<l&&e(t.src.charCodeAt(a));)a++;return t.pos=a,!0}},function(d,h,i){for(var e=i(1).isSpace,t=[],n=0;n<256;n++)t.push(0);"\\!\"#$%&'()*+,./:;<=>?@[]^_`{|}~-".split("").forEach(function(r){t[r.charCodeAt(0)]=1}),d.exports=function(r,l){var a,c=r.pos,s=r.posMax;if(r.src.charCodeAt(c)!==92)return!1;if(++c<s){if((a=r.src.charCodeAt(c))<256&&t[a]!==0)return l||(r.pending+=r.src[c]),r.pos+=2,!0;if(a===10){for(l||r.push("hardbreak","br",0),c++;c<s&&(a=r.src.charCodeAt(c),e(a));)c++;return r.pos=c,!0}}return l||(r.pending+="\\"),r.pos++,!0}},function(d,h,i){d.exports=function(e,t){var n,r,l,a,c,s,o=e.pos;if(e.src.charCodeAt(o)!==96)return!1;for(n=o,o++,r=e.posMax;o<r&&e.src.charCodeAt(o)===96;)o++;for(l=e.src.slice(n,o),a=c=o;(a=e.src.indexOf("`",c))!==-1;){for(c=a+1;c<r&&e.src.charCodeAt(c)===96;)c++;if(c-a===l.length)return t||((s=e.push("code_inline","code",0)).markup=l,s.content=e.src.slice(o,a).replace(/\n/g," ").replace(/^ (.+) $/,"$1")),e.pos=c,!0}return t||(e.pending+=l),e.pos+=l.length,!0}},function(d,h,i){var e=i(1).normalizeReference,t=i(1).isSpace;d.exports=function(n,r){var l,a,c,s,o,u,f,p,_,m="",g=n.pos,k=n.posMax,y=n.pos,v=!0;if(n.src.charCodeAt(n.pos)!==91||(o=n.pos+1,(s=n.md.helpers.parseLinkLabel(n,n.pos,!0))<0))return!1;if((u=s+1)<k&&n.src.charCodeAt(u)===40){for(v=!1,u++;u<k&&(a=n.src.charCodeAt(u),t(a)||a===10);u++);if(u>=k)return!1;for(y=u,(f=n.md.helpers.parseLinkDestination(n.src,u,n.posMax)).ok&&(m=n.md.normalizeLink(f.str),n.md.validateLink(m)?u=f.pos:m=""),y=u;u<k&&(a=n.src.charCodeAt(u),t(a)||a===10);u++);if(f=n.md.helpers.parseLinkTitle(n.src,u,n.posMax),u<k&&y!==u&&f.ok)for(_=f.str,u=f.pos;u<k&&(a=n.src.charCodeAt(u),t(a)||a===10);u++);else _="";(u>=k||n.src.charCodeAt(u)!==41)&&(v=!0),u++}if(v){if(n.env.references===void 0)return!1;if(u<k&&n.src.charCodeAt(u)===91?(y=u+1,(u=n.md.helpers.parseLinkLabel(n,u))>=0?c=n.src.slice(y,u++):u=s+1):u=s+1,c||(c=n.src.slice(o,s)),!(p=n.env.references[e(c)]))return n.pos=g,!1;m=p.href,_=p.title}return r||(n.pos=o,n.posMax=s,n.push("link_open","a",1).attrs=l=[["href",m]],_&&l.push(["title",_]),n.md.inline.tokenize(n),n.push("link_close","a",-1)),n.pos=u,n.posMax=k,!0}},function(d,h,i){var e=i(1).normalizeReference,t=i(1).isSpace;d.exports=function(n,r){var l,a,c,s,o,u,f,p,_,m,g,k,y,v="",b=n.pos,w=n.posMax;if(n.src.charCodeAt(n.pos)!==33||n.src.charCodeAt(n.pos+1)!==91||(u=n.pos+2,(o=n.md.helpers.parseLinkLabel(n,n.pos+1,!1))<0))return!1;if((f=o+1)<w&&n.src.charCodeAt(f)===40){for(f++;f<w&&(a=n.src.charCodeAt(f),t(a)||a===10);f++);if(f>=w)return!1;for(y=f,(_=n.md.helpers.parseLinkDestination(n.src,f,n.posMax)).ok&&(v=n.md.normalizeLink(_.str),n.md.validateLink(v)?f=_.pos:v=""),y=f;f<w&&(a=n.src.charCodeAt(f),t(a)||a===10);f++);if(_=n.md.helpers.parseLinkTitle(n.src,f,n.posMax),f<w&&y!==f&&_.ok)for(m=_.str,f=_.pos;f<w&&(a=n.src.charCodeAt(f),t(a)||a===10);f++);else m="";if(f>=w||n.src.charCodeAt(f)!==41)return n.pos=b,!1;f++}else{if(n.env.references===void 0)return!1;if(f<w&&n.src.charCodeAt(f)===91?(y=f+1,(f=n.md.helpers.parseLinkLabel(n,f))>=0?s=n.src.slice(y,f++):f=o+1):f=o+1,s||(s=n.src.slice(u,o)),!(p=n.env.references[e(s)]))return n.pos=b,!1;v=p.href,m=p.title}return r||(c=n.src.slice(u,o),n.md.inline.parse(c,n.md,n.env,k=[]),(g=n.push("image","img",0)).attrs=l=[["src",v],["alt",""]],g.children=k,g.content=c,m&&l.push(["title",m])),n.pos=f,n.posMax=w,!0}},function(d,h,i){var e=/^<([a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)>/,t=/^<([a-zA-Z][a-zA-Z0-9+.\-]{1,31}):([^<>\x00-\x20]*)>/;d.exports=function(n,r){var l,a,c,s,o,u,f=n.pos;return n.src.charCodeAt(f)===60&&!((l=n.src.slice(f)).indexOf(">")<0)&&(t.test(l)?(s=(a=l.match(t))[0].slice(1,-1),o=n.md.normalizeLink(s),!!n.md.validateLink(o)&&(r||((u=n.push("link_open","a",1)).attrs=[["href",o]],u.markup="autolink",u.info="auto",(u=n.push("text","",0)).content=n.md.normalizeLinkText(s),(u=n.push("link_close","a",-1)).markup="autolink",u.info="auto"),n.pos+=a[0].length,!0)):!!e.test(l)&&(s=(c=l.match(e))[0].slice(1,-1),o=n.md.normalizeLink("mailto:"+s),!!n.md.validateLink(o)&&(r||((u=n.push("link_open","a",1)).attrs=[["href",o]],u.markup="autolink",u.info="auto",(u=n.push("text","",0)).content=n.md.normalizeLinkText(s),(u=n.push("link_close","a",-1)).markup="autolink",u.info="auto"),n.pos+=c[0].length,!0)))}},function(d,h,i){var e=i(67).HTML_TAG_RE;d.exports=function(t,n){var r,l,a,c=t.pos;return!!t.md.options.html&&(a=t.posMax,!(t.src.charCodeAt(c)!==60||c+2>=a)&&!((r=t.src.charCodeAt(c+1))!==33&&r!==63&&r!==47&&!function(s){var o=32|s;return o>=97&&o<=122}(r))&&!!(l=t.src.slice(c).match(e))&&(n||(t.push("html_inline","",0).content=t.src.slice(c,c+l[0].length)),t.pos+=l[0].length,!0))}},function(d,h,i){var e=i(62),t=i(1).has,n=i(1).isValidEntityCode,r=i(1).fromCodePoint,l=/^&#((?:x[a-f0-9]{1,6}|[0-9]{1,7}));/i,a=/^&([a-z][a-z0-9]{1,31});/i;d.exports=function(c,s){var o,u,f=c.pos,p=c.posMax;if(c.src.charCodeAt(f)!==38)return!1;if(f+1<p){if(c.src.charCodeAt(f+1)===35){if(u=c.src.slice(f).match(l))return s||(o=u[1][0].toLowerCase()==="x"?parseInt(u[1].slice(1),16):parseInt(u[1],10),c.pending+=n(o)?r(o):r(65533)),c.pos+=u[0].length,!0}else if((u=c.src.slice(f).match(a))&&t(e,u[1]))return s||(c.pending+=e[u[1]]),c.pos+=u[0].length,!0}return s||(c.pending+="&"),c.pos++,!0}},function(d,h,i){function e(t,n){var r,l,a,c,s,o,u,f,p={},_=n.length;for(r=0;r<_;r++)if((a=n[r]).length=a.length||0,a.close){for(p.hasOwnProperty(a.marker)||(p[a.marker]=[-1,-1,-1]),s=p[a.marker][a.length%3],o=-1,l=r-a.jump-1;l>s;l-=c.jump+1)if((c=n[l]).marker===a.marker&&(o===-1&&(o=l),c.open&&c.end<0&&c.level===a.level&&(u=!1,(c.close||a.open)&&(c.length+a.length)%3==0&&(c.length%3==0&&a.length%3==0||(u=!0)),!u))){f=l>0&&!n[l-1].open?n[l-1].jump+1:0,a.jump=r-l+f,a.open=!1,c.end=r,c.jump=f,c.close=!1,o=-1;break}o!==-1&&(p[a.marker][(a.length||0)%3]=o)}}d.exports=function(t){var n,r=t.tokens_meta,l=t.tokens_meta.length;for(e(0,t.delimiters),n=0;n<l;n++)r[n]&&r[n].delimiters&&e(0,r[n].delimiters)}},function(d,h,i){d.exports=function(e){var t,n,r=0,l=e.tokens,a=e.tokens.length;for(t=n=0;t<a;t++)l[t].nesting<0&&r--,l[t].level=r,l[t].nesting>0&&r++,l[t].type==="text"&&t+1<a&&l[t+1].type==="text"?l[t+1].content=l[t].content+l[t+1].content:(t!==n&&(l[n]=l[t]),n++);t!==n&&(l.length=n)}},function(d,h,i){var e=i(42),t=i(1).isWhiteSpace,n=i(1).isPunctChar,r=i(1).isMdAsciiPunct;function l(a,c,s,o){this.src=a,this.env=s,this.md=c,this.tokens=o,this.tokens_meta=Array(o.length),this.pos=0,this.posMax=this.src.length,this.level=0,this.pending="",this.pendingLevel=0,this.cache={},this.delimiters=[],this._prev_delimiters=[]}l.prototype.pushPending=function(){var a=new e("text","",0);return a.content=this.pending,a.level=this.pendingLevel,this.tokens.push(a),this.pending="",a},l.prototype.push=function(a,c,s){this.pending&&this.pushPending();var o=new e(a,c,s),u=null;return s<0&&(this.level--,this.delimiters=this._prev_delimiters.pop()),o.level=this.level,s>0&&(this.level++,this._prev_delimiters.push(this.delimiters),this.delimiters=[],u={delimiters:this.delimiters}),this.pendingLevel=this.level,this.tokens.push(o),this.tokens_meta.push(u),o},l.prototype.scanDelims=function(a,c){var s,o,u,f,p,_,m,g,k,y=a,v=!0,b=!0,w=this.posMax,T=this.src.charCodeAt(a);for(s=a>0?this.src.charCodeAt(a-1):32;y<w&&this.src.charCodeAt(y)===T;)y++;return u=y-a,o=y<w?this.src.charCodeAt(y):32,m=r(s)||n(String.fromCharCode(s)),k=r(o)||n(String.fromCharCode(o)),_=t(s),(g=t(o))?v=!1:k&&(_||m||(v=!1)),_?b=!1:m&&(g||k||(b=!1)),c?(f=v,p=b):(f=v&&(!b||m),p=b&&(!v||k)),{can_open:f,can_close:p,length:u}},l.prototype.Token=e,d.exports=l},function(d,h,i){function e(p){var _=Array.prototype.slice.call(arguments,1);return _.forEach(function(m){m&&Object.keys(m).forEach(function(g){p[g]=m[g]})}),p}function t(p){return Object.prototype.toString.call(p)}function n(p){return t(p)==="[object Function]"}function r(p){return p.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}var l={fuzzyLink:!0,fuzzyEmail:!0,fuzzyIP:!1},a={"http:":{validate:function(p,_,m){var g=p.slice(_);return m.re.http||(m.re.http=new RegExp("^\\/\\/"+m.re.src_auth+m.re.src_host_port_strict+m.re.src_path,"i")),m.re.http.test(g)?g.match(m.re.http)[0].length:0}},"https:":"http:","ftp:":"http:","//":{validate:function(p,_,m){var g=p.slice(_);return m.re.no_http||(m.re.no_http=new RegExp("^"+m.re.src_auth+"(?:localhost|(?:(?:"+m.re.src_domain+")\\.)+"+m.re.src_domain_root+")"+m.re.src_port+m.re.src_host_terminator+m.re.src_path,"i")),m.re.no_http.test(g)?_>=3&&p[_-3]===":"||_>=3&&p[_-3]==="/"?0:g.match(m.re.no_http)[0].length:0}},"mailto:":{validate:function(p,_,m){var g=p.slice(_);return m.re.mailto||(m.re.mailto=new RegExp("^"+m.re.src_email_name+"@"+m.re.src_host_strict,"i")),m.re.mailto.test(g)?g.match(m.re.mailto)[0].length:0}}},c="biz|com|edu|gov|net|org|pro|web|xxx|aero|asia|coop|info|museum|name|shop|рф".split("|");function s(p){var _=p.re=i(190)(p.__opts__),m=p.__tlds__.slice();function g(b){return b.replace("%TLDS%",_.src_tlds)}p.onCompile(),p.__tlds_replaced__||m.push("a[cdefgilmnoqrstuwxz]|b[abdefghijmnorstvwyz]|c[acdfghiklmnoruvwxyz]|d[ejkmoz]|e[cegrstu]|f[ijkmor]|g[abdefghilmnpqrstuwy]|h[kmnrtu]|i[delmnoqrst]|j[emop]|k[eghimnprwyz]|l[abcikrstuvy]|m[acdeghklmnopqrstuvwxyz]|n[acefgilopruz]|om|p[aefghklmnrstwy]|qa|r[eosuw]|s[abcdeghijklmnortuvxyz]|t[cdfghjklmnortvwz]|u[agksyz]|v[aceginu]|w[fs]|y[et]|z[amw]"),m.push(_.src_xn),_.src_tlds=m.join("|"),_.email_fuzzy=RegExp(g(_.tpl_email_fuzzy),"i"),_.link_fuzzy=RegExp(g(_.tpl_link_fuzzy),"i"),_.link_no_ip_fuzzy=RegExp(g(_.tpl_link_no_ip_fuzzy),"i"),_.host_fuzzy_test=RegExp(g(_.tpl_host_fuzzy_test),"i");var k=[];function y(b,w){throw new Error('(LinkifyIt) Invalid schema "'+b+'": '+w)}p.__compiled__={},Object.keys(p.__schemas__).forEach(function(b){var w=p.__schemas__[b];if(w!==null){var T={validate:null,link:null};if(p.__compiled__[b]=T,t(w)==="[object Object]")return function(j){return t(j)==="[object RegExp]"}(w.validate)?T.validate=function(j){return function(S,x){var O=S.slice(x);return j.test(O)?O.match(j)[0].length:0}}(w.validate):n(w.validate)?T.validate=w.validate:y(b,w),void(n(w.normalize)?T.normalize=w.normalize:w.normalize?y(b,w):T.normalize=function(j,S){S.normalize(j)});(function(j){return t(j)==="[object String]"})(w)?k.push(b):y(b,w)}}),k.forEach(function(b){p.__compiled__[p.__schemas__[b]]&&(p.__compiled__[b].validate=p.__compiled__[p.__schemas__[b]].validate,p.__compiled__[b].normalize=p.__compiled__[p.__schemas__[b]].normalize)}),p.__compiled__[""]={validate:null,normalize:function(b,w){w.normalize(b)}};var v=Object.keys(p.__compiled__).filter(function(b){return b.length>0&&p.__compiled__[b]}).map(r).join("|");p.re.schema_test=RegExp("(^|(?!_)(?:[><｜]|"+_.src_ZPCc+"))("+v+")","i"),p.re.schema_search=RegExp("(^|(?!_)(?:[><｜]|"+_.src_ZPCc+"))("+v+")","ig"),p.re.pretest=RegExp("("+p.re.schema_test.source+")|("+p.re.host_fuzzy_test.source+")|@","i"),function(b){b.__index__=-1,b.__text_cache__=""}(p)}function o(p,_){var m=p.__index__,g=p.__last_index__,k=p.__text_cache__.slice(m,g);this.schema=p.__schema__.toLowerCase(),this.index=m+_,this.lastIndex=g+_,this.raw=k,this.text=k,this.url=k}function u(p,_){var m=new o(p,_);return p.__compiled__[m.schema].normalize(m,p),m}function f(p,_){if(!(this instanceof f))return new f(p,_);var m;_||(m=p,Object.keys(m||{}).reduce(function(g,k){return g||l.hasOwnProperty(k)},!1)&&(_=p,p={})),this.__opts__=e({},l,_),this.__index__=-1,this.__last_index__=-1,this.__schema__="",this.__text_cache__="",this.__schemas__=e({},a,p),this.__compiled__={},this.__tlds__=c,this.__tlds_replaced__=!1,this.re={},s(this)}f.prototype.add=function(p,_){return this.__schemas__[p]=_,s(this),this},f.prototype.set=function(p){return this.__opts__=e(this.__opts__,p),this},f.prototype.test=function(p){if(this.__text_cache__=p,this.__index__=-1,!p.length)return!1;var _,m,g,k,y,v,b,w;if(this.re.schema_test.test(p)){for((b=this.re.schema_search).lastIndex=0;(_=b.exec(p))!==null;)if(k=this.testSchemaAt(p,_[2],b.lastIndex)){this.__schema__=_[2],this.__index__=_.index+_[1].length,this.__last_index__=_.index+_[0].length+k;break}}return this.__opts__.fuzzyLink&&this.__compiled__["http:"]&&(w=p.search(this.re.host_fuzzy_test))>=0&&(this.__index__<0||w<this.__index__)&&(m=p.match(this.__opts__.fuzzyIP?this.re.link_fuzzy:this.re.link_no_ip_fuzzy))!==null&&(y=m.index+m[1].length,(this.__index__<0||y<this.__index__)&&(this.__schema__="",this.__index__=y,this.__last_index__=m.index+m[0].length)),this.__opts__.fuzzyEmail&&this.__compiled__["mailto:"]&&p.indexOf("@")>=0&&(g=p.match(this.re.email_fuzzy))!==null&&(y=g.index+g[1].length,v=g.index+g[0].length,(this.__index__<0||y<this.__index__||y===this.__index__&&v>this.__last_index__)&&(this.__schema__="mailto:",this.__index__=y,this.__last_index__=v)),this.__index__>=0},f.prototype.pretest=function(p){return this.re.pretest.test(p)},f.prototype.testSchemaAt=function(p,_,m){return this.__compiled__[_.toLowerCase()]?this.__compiled__[_.toLowerCase()].validate(p,m,this):0},f.prototype.match=function(p){var _=0,m=[];this.__index__>=0&&this.__text_cache__===p&&(m.push(u(this,_)),_=this.__last_index__);for(var g=_?p.slice(_):p;this.test(g);)m.push(u(this,_)),g=g.slice(this.__last_index__),_+=this.__last_index__;return m.length?m:null},f.prototype.tlds=function(p,_){return p=Array.isArray(p)?p:[p],_?(this.__tlds__=this.__tlds__.concat(p).sort().filter(function(m,g,k){return m!==k[g-1]}).reverse(),s(this),this):(this.__tlds__=p.slice(),this.__tlds_replaced__=!0,s(this),this)},f.prototype.normalize=function(p){p.schema||(p.url="http://"+p.url),p.schema!=="mailto:"||/^mailto:/i.test(p.url)||(p.url="mailto:"+p.url)},f.prototype.onCompile=function(){},d.exports=f},function(d,h,i){d.exports=function(e){var t={};return t.src_Any=i(64).source,t.src_Cc=i(65).source,t.src_Z=i(66).source,t.src_P=i(40).source,t.src_ZPCc=[t.src_Z,t.src_P,t.src_Cc].join("|"),t.src_ZCc=[t.src_Z,t.src_Cc].join("|"),t.src_pseudo_letter="(?:(?![><｜]|"+t.src_ZPCc+")"+t.src_Any+")",t.src_ip4="(?:(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)",t.src_auth="(?:(?:(?!"+t.src_ZCc+"|[@/\\[\\]()]).)+@)?",t.src_port="(?::(?:6(?:[0-4]\\d{3}|5(?:[0-4]\\d{2}|5(?:[0-2]\\d|3[0-5])))|[1-5]?\\d{1,4}))?",t.src_host_terminator="(?=$|[><｜]|"+t.src_ZPCc+")(?!-|_|:\\d|\\.-|\\.(?!$|"+t.src_ZPCc+"))",t.src_path="(?:[/?#](?:(?!"+t.src_ZCc+`|[><｜]|[()[\\]{}.,"'?!\\-]).|\\[(?:(?!`+t.src_ZCc+"|\\]).)*\\]|\\((?:(?!"+t.src_ZCc+"|[)]).)*\\)|\\{(?:(?!"+t.src_ZCc+'|[}]).)*\\}|\\"(?:(?!'+t.src_ZCc+`|["]).)+\\"|\\'(?:(?!`+t.src_ZCc+"|[']).)+\\'|\\'(?="+t.src_pseudo_letter+"|[-]).|\\.{2,4}[a-zA-Z0-9%/]|\\.(?!"+t.src_ZCc+"|[.]).|"+(e&&e["---"]?"\\-(?!--(?:[^-]|$))(?:-*)|":"\\-+|")+"\\,(?!"+t.src_ZCc+").|\\!(?!"+t.src_ZCc+"|[!]).|\\?(?!"+t.src_ZCc+"|[?]).)+|\\/)?",t.src_email_name='[\\-;:&=\\+\\$,\\.a-zA-Z0-9_][\\-;:&=\\+\\$,\\"\\.a-zA-Z0-9_]*',t.src_xn="xn--[a-z0-9\\-]{1,59}",t.src_domain_root="(?:"+t.src_xn+"|"+t.src_pseudo_letter+"{1,63})",t.src_domain="(?:"+t.src_xn+"|(?:"+t.src_pseudo_letter+")|(?:"+t.src_pseudo_letter+"(?:-|"+t.src_pseudo_letter+"){0,61}"+t.src_pseudo_letter+"))",t.src_host="(?:(?:(?:(?:"+t.src_domain+")\\.)*"+t.src_domain+"))",t.tpl_host_fuzzy="(?:"+t.src_ip4+"|(?:(?:(?:"+t.src_domain+")\\.)+(?:%TLDS%)))",t.tpl_host_no_ip_fuzzy="(?:(?:(?:"+t.src_domain+")\\.)+(?:%TLDS%))",t.src_host_strict=t.src_host+t.src_host_terminator,t.tpl_host_fuzzy_strict=t.tpl_host_fuzzy+t.src_host_terminator,t.src_host_port_strict=t.src_host+t.src_port+t.src_host_terminator,t.tpl_host_port_fuzzy_strict=t.tpl_host_fuzzy+t.src_port+t.src_host_terminator,t.tpl_host_port_no_ip_fuzzy_strict=t.tpl_host_no_ip_fuzzy+t.src_port+t.src_host_terminator,t.tpl_host_fuzzy_test="localhost|www\\.|\\.\\d{1,3}\\.|(?:\\.(?:%TLDS%)(?:"+t.src_ZPCc+"|>|$))",t.tpl_email_fuzzy='(^|[><｜]|"|\\(|'+t.src_ZCc+")("+t.src_email_name+"@"+t.tpl_host_fuzzy_strict+")",t.tpl_link_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+t.src_ZPCc+"))((?![$+<=>^`|｜])"+t.tpl_host_port_fuzzy_strict+t.src_path+")",t.tpl_link_no_ip_fuzzy="(^|(?![.:/\\-_@])(?:[$+<=>^`|｜]|"+t.src_ZPCc+"))((?![$+<=>^`|｜])"+t.tpl_host_port_no_ip_fuzzy_strict+t.src_path+")",t}},function(d,h,i){(function(e,t){var n;/*! https://mths.be/punycode v1.4.1 by @mathias */(function(r){h&&h.nodeType,e&&e.nodeType;var l=typeof t=="object"&&t;l.global!==l&&l.window!==l&&l.self;var a,c=2147483647,s=/^xn--/,o=/[^\x20-\x7E]/,u=/[\x2E\u3002\uFF0E\uFF61]/g,f={overflow:"Overflow: input needs wider integers to process","not-basic":"Illegal input >= 0x80 (not a basic code point)","invalid-input":"Invalid input"},p=Math.floor,_=String.fromCharCode;function m(S){throw new RangeError(f[S])}function g(S,x){for(var O=S.length,C=[];O--;)C[O]=x(S[O]);return C}function k(S,x){var O=S.split("@"),C="";return O.length>1&&(C=O[0]+"@",S=O[1]),C+g((S=S.replace(u,".")).split("."),x).join(".")}function y(S){for(var x,O,C=[],E=0,A=S.length;E<A;)(x=S.charCodeAt(E++))>=55296&&x<=56319&&E<A?(64512&(O=S.charCodeAt(E++)))==56320?C.push(((1023&x)<<10)+(1023&O)+65536):(C.push(x),E--):C.push(x);return C}function v(S){return g(S,function(x){var O="";return x>65535&&(O+=_((x-=65536)>>>10&1023|55296),x=56320|1023&x),O+=_(x)}).join("")}function b(S,x){return S+22+75*(S<26)-((x!=0)<<5)}function w(S,x,O){var C=0;for(S=O?p(S/700):S>>1,S+=p(S/x);S>455;C+=36)S=p(S/35);return p(C+36*S/(S+38))}function T(S){var x,O,C,E,A,$,N,F,V,W,R,P=[],M=S.length,L=0,K=128,Z=72;for((O=S.lastIndexOf("-"))<0&&(O=0),C=0;C<O;++C)S.charCodeAt(C)>=128&&m("not-basic"),P.push(S.charCodeAt(C));for(E=O>0?O+1:0;E<M;){for(A=L,$=1,N=36;E>=M&&m("invalid-input"),((F=(R=S.charCodeAt(E++))-48<10?R-22:R-65<26?R-65:R-97<26?R-97:36)>=36||F>p((c-L)/$))&&m("overflow"),L+=F*$,!(F<(V=N<=Z?1:N>=Z+26?26:N-Z));N+=36)$>p(c/(W=36-V))&&m("overflow"),$*=W;Z=w(L-A,x=P.length+1,A==0),p(L/x)>c-K&&m("overflow"),K+=p(L/x),L%=x,P.splice(L++,0,K)}return v(P)}function j(S){var x,O,C,E,A,$,N,F,V,W,R,P,M,L,K,Z=[];for(P=(S=y(S)).length,x=128,O=0,A=72,$=0;$<P;++$)(R=S[$])<128&&Z.push(_(R));for(C=E=Z.length,E&&Z.push("-");C<P;){for(N=c,$=0;$<P;++$)(R=S[$])>=x&&R<N&&(N=R);for(N-x>p((c-O)/(M=C+1))&&m("overflow"),O+=(N-x)*M,x=N,$=0;$<P;++$)if((R=S[$])<x&&++O>c&&m("overflow"),R==x){for(F=O,V=36;!(F<(W=V<=A?1:V>=A+26?26:V-A));V+=36)K=F-W,L=36-W,Z.push(_(b(W+K%L,0))),F=p(K/L);Z.push(_(b(F,0))),A=w(O,M,C==E),O=0,++C}++O,++x}return Z.join("")}a={version:"1.4.1",ucs2:{decode:y,encode:v},decode:T,encode:j,toASCII:function(S){return k(S,function(x){return o.test(x)?"xn--"+j(x):x})},toUnicode:function(S){return k(S,function(x){return s.test(x)?T(x.slice(4).toLowerCase()):x})}},(n=(function(){return a}).call(h,i,h,e))===void 0||(e.exports=n)})()}).call(this,i(192)(d),i(193))},function(d,h){d.exports=function(i){return i.webpackPolyfill||(i.deprecate=function(){},i.paths=[],i.children||(i.children=[]),Object.defineProperty(i,"loaded",{enumerable:!0,get:function(){return i.l}}),Object.defineProperty(i,"id",{enumerable:!0,get:function(){return i.i}}),i.webpackPolyfill=1),i}},function(d,h){var i;i=function(){return this}();try{i=i||new Function("return this")()}catch{typeof window=="object"&&(i=window)}d.exports=i},function(d,h,i){d.exports={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:100},components:{core:{},block:{},inline:{}}}},function(d,h,i){d.exports={options:{html:!1,xhtmlOut:!1,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline"]},block:{rules:["paragraph"]},inline:{rules:["text"],rules2:["balance_pairs","text_collapse"]}}}},function(d,h,i){d.exports={options:{html:!0,xhtmlOut:!0,breaks:!1,langPrefix:"language-",linkify:!1,typographer:!1,quotes:"“”‘’",highlight:null,maxNesting:20},components:{core:{rules:["normalize","block","inline"]},block:{rules:["blockquote","code","fence","heading","hr","html_block","lheading","list","reference","paragraph"]},inline:{rules:["autolink","backticks","emphasis","entity","escape","html_inline","image","link","newline","text"],rules2:["balance_pairs","emphasis","text_collapse"]}}}},function(d,h,i){var e=i(198),t=i(199),n=i(200),r=i(201),l=i(202);d.exports=function(a,c){var s={defs:e,shortcuts:t,enabled:[]},o=l(a.utils.assign({},s,c||{}));a.renderer.rules.emoji=n,a.core.ruler.push("emoji",r(a,o.defs,o.shortcuts,o.scanRE,o.replaceRE))}},function(d){d.exports=JSON.parse('{"100":"💯","1234":"🔢","grinning":"😀","smiley":"😃","smile":"😄","grin":"😁","laughing":"😆","satisfied":"😆","sweat_smile":"😅","joy":"😂","rofl":"🤣","relaxed":"☺️","blush":"😊","innocent":"😇","slightly_smiling_face":"🙂","upside_down_face":"🙃","wink":"😉","relieved":"😌","heart_eyes":"😍","kissing_heart":"😘","kissing":"😗","kissing_smiling_eyes":"😙","kissing_closed_eyes":"😚","yum":"😋","stuck_out_tongue_winking_eye":"😜","stuck_out_tongue_closed_eyes":"😝","stuck_out_tongue":"😛","money_mouth_face":"🤑","hugs":"🤗","nerd_face":"🤓","sunglasses":"😎","clown_face":"🤡","cowboy_hat_face":"🤠","smirk":"😏","unamused":"😒","disappointed":"😞","pensive":"😔","worried":"😟","confused":"😕","slightly_frowning_face":"🙁","frowning_face":"☹️","persevere":"😣","confounded":"😖","tired_face":"😫","weary":"😩","triumph":"😤","angry":"😠","rage":"😡","pout":"😡","no_mouth":"😶","neutral_face":"😐","expressionless":"😑","hushed":"😯","frowning":"😦","anguished":"😧","open_mouth":"😮","astonished":"😲","dizzy_face":"😵","flushed":"😳","scream":"😱","fearful":"😨","cold_sweat":"😰","cry":"😢","disappointed_relieved":"😥","drooling_face":"🤤","sob":"😭","sweat":"😓","sleepy":"😪","sleeping":"😴","roll_eyes":"🙄","thinking":"🤔","lying_face":"🤥","grimacing":"😬","zipper_mouth_face":"🤐","nauseated_face":"🤢","sneezing_face":"🤧","mask":"😷","face_with_thermometer":"🤒","face_with_head_bandage":"🤕","smiling_imp":"😈","imp":"👿","japanese_ogre":"👹","japanese_goblin":"👺","hankey":"💩","poop":"💩","shit":"💩","ghost":"👻","skull":"💀","skull_and_crossbones":"☠️","alien":"👽","space_invader":"👾","robot":"🤖","jack_o_lantern":"🎃","smiley_cat":"😺","smile_cat":"😸","joy_cat":"😹","heart_eyes_cat":"😻","smirk_cat":"😼","kissing_cat":"😽","scream_cat":"🙀","crying_cat_face":"😿","pouting_cat":"😾","open_hands":"👐","raised_hands":"🙌","clap":"👏","pray":"🙏","handshake":"🤝","+1":"👍","thumbsup":"👍","-1":"👎","thumbsdown":"👎","fist_oncoming":"👊","facepunch":"👊","punch":"👊","fist_raised":"✊","fist":"✊","fist_left":"🤛","fist_right":"🤜","crossed_fingers":"🤞","v":"✌️","metal":"🤘","ok_hand":"👌","point_left":"👈","point_right":"👉","point_up_2":"👆","point_down":"👇","point_up":"☝️","hand":"✋","raised_hand":"✋","raised_back_of_hand":"🤚","raised_hand_with_fingers_splayed":"🖐","vulcan_salute":"🖖","wave":"👋","call_me_hand":"🤙","muscle":"💪","middle_finger":"🖕","fu":"🖕","writing_hand":"✍️","selfie":"🤳","nail_care":"💅","ring":"💍","lipstick":"💄","kiss":"💋","lips":"👄","tongue":"👅","ear":"👂","nose":"👃","footprints":"👣","eye":"👁","eyes":"👀","speaking_head":"🗣","bust_in_silhouette":"👤","busts_in_silhouette":"👥","baby":"👶","boy":"👦","girl":"👧","man":"👨","woman":"👩","blonde_woman":"👱‍♀","blonde_man":"👱","person_with_blond_hair":"👱","older_man":"👴","older_woman":"👵","man_with_gua_pi_mao":"👲","woman_with_turban":"👳‍♀","man_with_turban":"👳","policewoman":"👮‍♀","policeman":"👮","cop":"👮","construction_worker_woman":"👷‍♀","construction_worker_man":"👷","construction_worker":"👷","guardswoman":"💂‍♀","guardsman":"💂","female_detective":"🕵️‍♀️","male_detective":"🕵","detective":"🕵","woman_health_worker":"👩‍⚕","man_health_worker":"👨‍⚕","woman_farmer":"👩‍🌾","man_farmer":"👨‍🌾","woman_cook":"👩‍🍳","man_cook":"👨‍🍳","woman_student":"👩‍🎓","man_student":"👨‍🎓","woman_singer":"👩‍🎤","man_singer":"👨‍🎤","woman_teacher":"👩‍🏫","man_teacher":"👨‍🏫","woman_factory_worker":"👩‍🏭","man_factory_worker":"👨‍🏭","woman_technologist":"👩‍💻","man_technologist":"👨‍💻","woman_office_worker":"👩‍💼","man_office_worker":"👨‍💼","woman_mechanic":"👩‍🔧","man_mechanic":"👨‍🔧","woman_scientist":"👩‍🔬","man_scientist":"👨‍🔬","woman_artist":"👩‍🎨","man_artist":"👨‍🎨","woman_firefighter":"👩‍🚒","man_firefighter":"👨‍🚒","woman_pilot":"👩‍✈","man_pilot":"👨‍✈","woman_astronaut":"👩‍🚀","man_astronaut":"👨‍🚀","woman_judge":"👩‍⚖","man_judge":"👨‍⚖","mrs_claus":"🤶","santa":"🎅","princess":"👸","prince":"🤴","bride_with_veil":"👰","man_in_tuxedo":"🤵","angel":"👼","pregnant_woman":"🤰","bowing_woman":"🙇‍♀","bowing_man":"🙇","bow":"🙇","tipping_hand_woman":"💁","information_desk_person":"💁","sassy_woman":"💁","tipping_hand_man":"💁‍♂","sassy_man":"💁‍♂","no_good_woman":"🙅","no_good":"🙅","ng_woman":"🙅","no_good_man":"🙅‍♂","ng_man":"🙅‍♂","ok_woman":"🙆","ok_man":"🙆‍♂","raising_hand_woman":"🙋","raising_hand":"🙋","raising_hand_man":"🙋‍♂","woman_facepalming":"🤦‍♀","man_facepalming":"🤦‍♂","woman_shrugging":"🤷‍♀","man_shrugging":"🤷‍♂","pouting_woman":"🙎","person_with_pouting_face":"🙎","pouting_man":"🙎‍♂","frowning_woman":"🙍","person_frowning":"🙍","frowning_man":"🙍‍♂","haircut_woman":"💇","haircut":"💇","haircut_man":"💇‍♂","massage_woman":"💆","massage":"💆","massage_man":"💆‍♂","business_suit_levitating":"🕴","dancer":"💃","man_dancing":"🕺","dancing_women":"👯","dancers":"👯","dancing_men":"👯‍♂","walking_woman":"🚶‍♀","walking_man":"🚶","walking":"🚶","running_woman":"🏃‍♀","running_man":"🏃","runner":"🏃","running":"🏃","couple":"👫","two_women_holding_hands":"👭","two_men_holding_hands":"👬","couple_with_heart_woman_man":"💑","couple_with_heart":"💑","couple_with_heart_woman_woman":"👩‍❤️‍👩","couple_with_heart_man_man":"👨‍❤️‍👨","couplekiss_man_woman":"💏","couplekiss_woman_woman":"👩‍❤️‍💋‍👩","couplekiss_man_man":"👨‍❤️‍💋‍👨","family_man_woman_boy":"👪","family":"👪","family_man_woman_girl":"👨‍👩‍👧","family_man_woman_girl_boy":"👨‍👩‍👧‍👦","family_man_woman_boy_boy":"👨‍👩‍👦‍👦","family_man_woman_girl_girl":"👨‍👩‍👧‍👧","family_woman_woman_boy":"👩‍👩‍👦","family_woman_woman_girl":"👩‍👩‍👧","family_woman_woman_girl_boy":"👩‍👩‍👧‍👦","family_woman_woman_boy_boy":"👩‍👩‍👦‍👦","family_woman_woman_girl_girl":"👩‍👩‍👧‍👧","family_man_man_boy":"👨‍👨‍👦","family_man_man_girl":"👨‍👨‍👧","family_man_man_girl_boy":"👨‍👨‍👧‍👦","family_man_man_boy_boy":"👨‍👨‍👦‍👦","family_man_man_girl_girl":"👨‍👨‍👧‍👧","family_woman_boy":"👩‍👦","family_woman_girl":"👩‍👧","family_woman_girl_boy":"👩‍👧‍👦","family_woman_boy_boy":"👩‍👦‍👦","family_woman_girl_girl":"👩‍👧‍👧","family_man_boy":"👨‍👦","family_man_girl":"👨‍👧","family_man_girl_boy":"👨‍👧‍👦","family_man_boy_boy":"👨‍👦‍👦","family_man_girl_girl":"👨‍👧‍👧","womans_clothes":"👚","shirt":"👕","tshirt":"👕","jeans":"👖","necktie":"👔","dress":"👗","bikini":"👙","kimono":"👘","high_heel":"👠","sandal":"👡","boot":"👢","mans_shoe":"👞","shoe":"👞","athletic_shoe":"👟","womans_hat":"👒","tophat":"🎩","mortar_board":"🎓","crown":"👑","rescue_worker_helmet":"⛑","school_satchel":"🎒","pouch":"👝","purse":"👛","handbag":"👜","briefcase":"💼","eyeglasses":"👓","dark_sunglasses":"🕶","closed_umbrella":"🌂","open_umbrella":"☂️","dog":"🐶","cat":"🐱","mouse":"🐭","hamster":"🐹","rabbit":"🐰","fox_face":"🦊","bear":"🐻","panda_face":"🐼","koala":"🐨","tiger":"🐯","lion":"🦁","cow":"🐮","pig":"🐷","pig_nose":"🐽","frog":"🐸","monkey_face":"🐵","see_no_evil":"🙈","hear_no_evil":"🙉","speak_no_evil":"🙊","monkey":"🐒","chicken":"🐔","penguin":"🐧","bird":"🐦","baby_chick":"🐤","hatching_chick":"🐣","hatched_chick":"🐥","duck":"🦆","eagle":"🦅","owl":"🦉","bat":"🦇","wolf":"🐺","boar":"🐗","horse":"🐴","unicorn":"🦄","bee":"🐝","honeybee":"🐝","bug":"🐛","butterfly":"🦋","snail":"🐌","shell":"🐚","beetle":"🐞","ant":"🐜","spider":"🕷","spider_web":"🕸","turtle":"🐢","snake":"🐍","lizard":"🦎","scorpion":"🦂","crab":"🦀","squid":"🦑","octopus":"🐙","shrimp":"🦐","tropical_fish":"🐠","fish":"🐟","blowfish":"🐡","dolphin":"🐬","flipper":"🐬","shark":"🦈","whale":"🐳","whale2":"🐋","crocodile":"🐊","leopard":"🐆","tiger2":"🐅","water_buffalo":"🐃","ox":"🐂","cow2":"🐄","deer":"🦌","dromedary_camel":"🐪","camel":"🐫","elephant":"🐘","rhinoceros":"🦏","gorilla":"🦍","racehorse":"🐎","pig2":"🐖","goat":"🐐","ram":"🐏","sheep":"🐑","dog2":"🐕","poodle":"🐩","cat2":"🐈","rooster":"🐓","turkey":"🦃","dove":"🕊","rabbit2":"🐇","mouse2":"🐁","rat":"🐀","chipmunk":"🐿","feet":"🐾","paw_prints":"🐾","dragon":"🐉","dragon_face":"🐲","cactus":"🌵","christmas_tree":"🎄","evergreen_tree":"🌲","deciduous_tree":"🌳","palm_tree":"🌴","seedling":"🌱","herb":"🌿","shamrock":"☘️","four_leaf_clover":"🍀","bamboo":"🎍","tanabata_tree":"🎋","leaves":"🍃","fallen_leaf":"🍂","maple_leaf":"🍁","mushroom":"🍄","ear_of_rice":"🌾","bouquet":"💐","tulip":"🌷","rose":"🌹","wilted_flower":"🥀","sunflower":"🌻","blossom":"🌼","cherry_blossom":"🌸","hibiscus":"🌺","earth_americas":"🌎","earth_africa":"🌍","earth_asia":"🌏","full_moon":"🌕","waning_gibbous_moon":"🌖","last_quarter_moon":"🌗","waning_crescent_moon":"🌘","new_moon":"🌑","waxing_crescent_moon":"🌒","first_quarter_moon":"🌓","moon":"🌔","waxing_gibbous_moon":"🌔","new_moon_with_face":"🌚","full_moon_with_face":"🌝","sun_with_face":"🌞","first_quarter_moon_with_face":"🌛","last_quarter_moon_with_face":"🌜","crescent_moon":"🌙","dizzy":"💫","star":"⭐️","star2":"🌟","sparkles":"✨","zap":"⚡️","fire":"🔥","boom":"💥","collision":"💥","comet":"☄","sunny":"☀️","sun_behind_small_cloud":"🌤","partly_sunny":"⛅️","sun_behind_large_cloud":"🌥","sun_behind_rain_cloud":"🌦","rainbow":"🌈","cloud":"☁️","cloud_with_rain":"🌧","cloud_with_lightning_and_rain":"⛈","cloud_with_lightning":"🌩","cloud_with_snow":"🌨","snowman_with_snow":"☃️","snowman":"⛄️","snowflake":"❄️","wind_face":"🌬","dash":"💨","tornado":"🌪","fog":"🌫","ocean":"🌊","droplet":"💧","sweat_drops":"💦","umbrella":"☔️","green_apple":"🍏","apple":"🍎","pear":"🍐","tangerine":"🍊","orange":"🍊","mandarin":"🍊","lemon":"🍋","banana":"🍌","watermelon":"🍉","grapes":"🍇","strawberry":"🍓","melon":"🍈","cherries":"🍒","peach":"🍑","pineapple":"🍍","kiwi_fruit":"🥝","avocado":"🥑","tomato":"🍅","eggplant":"🍆","cucumber":"🥒","carrot":"🥕","corn":"🌽","hot_pepper":"🌶","potato":"🥔","sweet_potato":"🍠","chestnut":"🌰","peanuts":"🥜","honey_pot":"🍯","croissant":"🥐","bread":"🍞","baguette_bread":"🥖","cheese":"🧀","egg":"🥚","fried_egg":"🍳","bacon":"🥓","pancakes":"🥞","fried_shrimp":"🍤","poultry_leg":"🍗","meat_on_bone":"🍖","pizza":"🍕","hotdog":"🌭","hamburger":"🍔","fries":"🍟","stuffed_flatbread":"🥙","taco":"🌮","burrito":"🌯","green_salad":"🥗","shallow_pan_of_food":"🥘","spaghetti":"🍝","ramen":"🍜","stew":"🍲","fish_cake":"🍥","sushi":"🍣","bento":"🍱","curry":"🍛","rice":"🍚","rice_ball":"🍙","rice_cracker":"🍘","oden":"🍢","dango":"🍡","shaved_ice":"🍧","ice_cream":"🍨","icecream":"🍦","cake":"🍰","birthday":"🎂","custard":"🍮","lollipop":"🍭","candy":"🍬","chocolate_bar":"🍫","popcorn":"🍿","doughnut":"🍩","cookie":"🍪","milk_glass":"🥛","baby_bottle":"🍼","coffee":"☕️","tea":"🍵","sake":"🍶","beer":"🍺","beers":"🍻","clinking_glasses":"🥂","wine_glass":"🍷","tumbler_glass":"🥃","cocktail":"🍸","tropical_drink":"🍹","champagne":"🍾","spoon":"🥄","fork_and_knife":"🍴","plate_with_cutlery":"🍽","soccer":"⚽️","basketball":"🏀","football":"🏈","baseball":"⚾️","tennis":"🎾","volleyball":"🏐","rugby_football":"🏉","8ball":"🎱","ping_pong":"🏓","badminton":"🏸","goal_net":"🥅","ice_hockey":"🏒","field_hockey":"🏑","cricket":"🏏","golf":"⛳️","bow_and_arrow":"🏹","fishing_pole_and_fish":"🎣","boxing_glove":"🥊","martial_arts_uniform":"🥋","ice_skate":"⛸","ski":"🎿","skier":"⛷","snowboarder":"🏂","weight_lifting_woman":"🏋️‍♀️","weight_lifting_man":"🏋","person_fencing":"🤺","women_wrestling":"🤼‍♀","men_wrestling":"🤼‍♂","woman_cartwheeling":"🤸‍♀","man_cartwheeling":"🤸‍♂","basketball_woman":"⛹️‍♀️","basketball_man":"⛹","woman_playing_handball":"🤾‍♀","man_playing_handball":"🤾‍♂","golfing_woman":"🏌️‍♀️","golfing_man":"🏌","surfing_woman":"🏄‍♀","surfing_man":"🏄","surfer":"🏄","swimming_woman":"🏊‍♀","swimming_man":"🏊","swimmer":"🏊","woman_playing_water_polo":"🤽‍♀","man_playing_water_polo":"🤽‍♂","rowing_woman":"🚣‍♀","rowing_man":"🚣","rowboat":"🚣","horse_racing":"🏇","biking_woman":"🚴‍♀","biking_man":"🚴","bicyclist":"🚴","mountain_biking_woman":"🚵‍♀","mountain_biking_man":"🚵","mountain_bicyclist":"🚵","running_shirt_with_sash":"🎽","medal_sports":"🏅","medal_military":"🎖","1st_place_medal":"🥇","2nd_place_medal":"🥈","3rd_place_medal":"🥉","trophy":"🏆","rosette":"🏵","reminder_ribbon":"🎗","ticket":"🎫","tickets":"🎟","circus_tent":"🎪","woman_juggling":"🤹‍♀","man_juggling":"🤹‍♂","performing_arts":"🎭","art":"🎨","clapper":"🎬","microphone":"🎤","headphones":"🎧","musical_score":"🎼","musical_keyboard":"🎹","drum":"🥁","saxophone":"🎷","trumpet":"🎺","guitar":"🎸","violin":"🎻","game_die":"🎲","dart":"🎯","bowling":"🎳","video_game":"🎮","slot_machine":"🎰","car":"🚗","red_car":"🚗","taxi":"🚕","blue_car":"🚙","bus":"🚌","trolleybus":"🚎","racing_car":"🏎","police_car":"🚓","ambulance":"🚑","fire_engine":"🚒","minibus":"🚐","truck":"🚚","articulated_lorry":"🚛","tractor":"🚜","kick_scooter":"🛴","bike":"🚲","motor_scooter":"🛵","motorcycle":"🏍","rotating_light":"🚨","oncoming_police_car":"🚔","oncoming_bus":"🚍","oncoming_automobile":"🚘","oncoming_taxi":"🚖","aerial_tramway":"🚡","mountain_cableway":"🚠","suspension_railway":"🚟","railway_car":"🚃","train":"🚋","mountain_railway":"🚞","monorail":"🚝","bullettrain_side":"🚄","bullettrain_front":"🚅","light_rail":"🚈","steam_locomotive":"🚂","train2":"🚆","metro":"🚇","tram":"🚊","station":"🚉","helicopter":"🚁","small_airplane":"🛩","airplane":"✈️","flight_departure":"🛫","flight_arrival":"🛬","rocket":"🚀","artificial_satellite":"🛰","seat":"💺","canoe":"🛶","boat":"⛵️","sailboat":"⛵️","motor_boat":"🛥","speedboat":"🚤","passenger_ship":"🛳","ferry":"⛴","ship":"🚢","anchor":"⚓️","construction":"🚧","fuelpump":"⛽️","busstop":"🚏","vertical_traffic_light":"🚦","traffic_light":"🚥","world_map":"🗺","moyai":"🗿","statue_of_liberty":"🗽","fountain":"⛲️","tokyo_tower":"🗼","european_castle":"🏰","japanese_castle":"🏯","stadium":"🏟","ferris_wheel":"🎡","roller_coaster":"🎢","carousel_horse":"🎠","parasol_on_ground":"⛱","beach_umbrella":"🏖","desert_island":"🏝","mountain":"⛰","mountain_snow":"🏔","mount_fuji":"🗻","volcano":"🌋","desert":"🏜","camping":"🏕","tent":"⛺️","railway_track":"🛤","motorway":"🛣","building_construction":"🏗","factory":"🏭","house":"🏠","house_with_garden":"🏡","houses":"🏘","derelict_house":"🏚","office":"🏢","department_store":"🏬","post_office":"🏣","european_post_office":"🏤","hospital":"🏥","bank":"🏦","hotel":"🏨","convenience_store":"🏪","school":"🏫","love_hotel":"🏩","wedding":"💒","classical_building":"🏛","church":"⛪️","mosque":"🕌","synagogue":"🕍","kaaba":"🕋","shinto_shrine":"⛩","japan":"🗾","rice_scene":"🎑","national_park":"🏞","sunrise":"🌅","sunrise_over_mountains":"🌄","stars":"🌠","sparkler":"🎇","fireworks":"🎆","city_sunrise":"🌇","city_sunset":"🌆","cityscape":"🏙","night_with_stars":"🌃","milky_way":"🌌","bridge_at_night":"🌉","foggy":"🌁","watch":"⌚️","iphone":"📱","calling":"📲","computer":"💻","keyboard":"⌨️","desktop_computer":"🖥","printer":"🖨","computer_mouse":"🖱","trackball":"🖲","joystick":"🕹","clamp":"🗜","minidisc":"💽","floppy_disk":"💾","cd":"💿","dvd":"📀","vhs":"📼","camera":"📷","camera_flash":"📸","video_camera":"📹","movie_camera":"🎥","film_projector":"📽","film_strip":"🎞","telephone_receiver":"📞","phone":"☎️","telephone":"☎️","pager":"📟","fax":"📠","tv":"📺","radio":"📻","studio_microphone":"🎙","level_slider":"🎚","control_knobs":"🎛","stopwatch":"⏱","timer_clock":"⏲","alarm_clock":"⏰","mantelpiece_clock":"🕰","hourglass":"⌛️","hourglass_flowing_sand":"⏳","satellite":"📡","battery":"🔋","electric_plug":"🔌","bulb":"💡","flashlight":"🔦","candle":"🕯","wastebasket":"🗑","oil_drum":"🛢","money_with_wings":"💸","dollar":"💵","yen":"💴","euro":"💶","pound":"💷","moneybag":"💰","credit_card":"💳","gem":"💎","balance_scale":"⚖️","wrench":"🔧","hammer":"🔨","hammer_and_pick":"⚒","hammer_and_wrench":"🛠","pick":"⛏","nut_and_bolt":"🔩","gear":"⚙️","chains":"⛓","gun":"🔫","bomb":"💣","hocho":"🔪","knife":"🔪","dagger":"🗡","crossed_swords":"⚔️","shield":"🛡","smoking":"🚬","coffin":"⚰️","funeral_urn":"⚱️","amphora":"🏺","crystal_ball":"🔮","prayer_beads":"📿","barber":"💈","alembic":"⚗️","telescope":"🔭","microscope":"🔬","hole":"🕳","pill":"💊","syringe":"💉","thermometer":"🌡","toilet":"🚽","potable_water":"🚰","shower":"🚿","bathtub":"🛁","bath":"🛀","bellhop_bell":"🛎","key":"🔑","old_key":"🗝","door":"🚪","couch_and_lamp":"🛋","bed":"🛏","sleeping_bed":"🛌","framed_picture":"🖼","shopping":"🛍","shopping_cart":"🛒","gift":"🎁","balloon":"🎈","flags":"🎏","ribbon":"🎀","confetti_ball":"🎊","tada":"🎉","dolls":"🎎","izakaya_lantern":"🏮","lantern":"🏮","wind_chime":"🎐","email":"✉️","envelope":"✉️","envelope_with_arrow":"📩","incoming_envelope":"📨","e-mail":"📧","love_letter":"💌","inbox_tray":"📥","outbox_tray":"📤","package":"📦","label":"🏷","mailbox_closed":"📪","mailbox":"📫","mailbox_with_mail":"📬","mailbox_with_no_mail":"📭","postbox":"📮","postal_horn":"📯","scroll":"📜","page_with_curl":"📃","page_facing_up":"📄","bookmark_tabs":"📑","bar_chart":"📊","chart_with_upwards_trend":"📈","chart_with_downwards_trend":"📉","spiral_notepad":"🗒","spiral_calendar":"🗓","calendar":"📆","date":"📅","card_index":"📇","card_file_box":"🗃","ballot_box":"🗳","file_cabinet":"🗄","clipboard":"📋","file_folder":"📁","open_file_folder":"📂","card_index_dividers":"🗂","newspaper_roll":"🗞","newspaper":"📰","notebook":"📓","notebook_with_decorative_cover":"📔","ledger":"📒","closed_book":"📕","green_book":"📗","blue_book":"📘","orange_book":"📙","books":"📚","book":"📖","open_book":"📖","bookmark":"🔖","link":"🔗","paperclip":"📎","paperclips":"🖇","triangular_ruler":"📐","straight_ruler":"📏","pushpin":"📌","round_pushpin":"📍","scissors":"✂️","pen":"🖊","fountain_pen":"🖋","black_nib":"✒️","paintbrush":"🖌","crayon":"🖍","memo":"📝","pencil":"📝","pencil2":"✏️","mag":"🔍","mag_right":"🔎","lock_with_ink_pen":"🔏","closed_lock_with_key":"🔐","lock":"🔒","unlock":"🔓","heart":"❤️","yellow_heart":"💛","green_heart":"💚","blue_heart":"💙","purple_heart":"💜","black_heart":"🖤","broken_heart":"💔","heavy_heart_exclamation":"❣️","two_hearts":"💕","revolving_hearts":"💞","heartbeat":"💓","heartpulse":"💗","sparkling_heart":"💖","cupid":"💘","gift_heart":"💝","heart_decoration":"💟","peace_symbol":"☮️","latin_cross":"✝️","star_and_crescent":"☪️","om":"🕉","wheel_of_dharma":"☸️","star_of_david":"✡️","six_pointed_star":"🔯","menorah":"🕎","yin_yang":"☯️","orthodox_cross":"☦️","place_of_worship":"🛐","ophiuchus":"⛎","aries":"♈️","taurus":"♉️","gemini":"♊️","cancer":"♋️","leo":"♌️","virgo":"♍️","libra":"♎️","scorpius":"♏️","sagittarius":"♐️","capricorn":"♑️","aquarius":"♒️","pisces":"♓️","id":"🆔","atom_symbol":"⚛️","accept":"🉑","radioactive":"☢️","biohazard":"☣️","mobile_phone_off":"📴","vibration_mode":"📳","eight_pointed_black_star":"✴️","vs":"🆚","white_flower":"💮","ideograph_advantage":"🉐","secret":"㊙️","congratulations":"㊗️","u6e80":"🈵","a":"🅰️","b":"🅱️","ab":"🆎","cl":"🆑","o2":"🅾️","sos":"🆘","x":"❌","o":"⭕️","stop_sign":"🛑","no_entry":"⛔️","name_badge":"📛","no_entry_sign":"🚫","anger":"💢","hotsprings":"♨️","no_pedestrians":"🚷","do_not_litter":"🚯","no_bicycles":"🚳","non-potable_water":"🚱","underage":"🔞","no_mobile_phones":"📵","no_smoking":"🚭","exclamation":"❗️","heavy_exclamation_mark":"❗️","grey_exclamation":"❕","question":"❓","grey_question":"❔","bangbang":"‼️","interrobang":"⁉️","low_brightness":"🔅","high_brightness":"🔆","part_alternation_mark":"〽️","warning":"⚠️","children_crossing":"🚸","trident":"🔱","fleur_de_lis":"⚜️","beginner":"🔰","recycle":"♻️","white_check_mark":"✅","chart":"💹","sparkle":"❇️","eight_spoked_asterisk":"✳️","negative_squared_cross_mark":"❎","globe_with_meridians":"🌐","diamond_shape_with_a_dot_inside":"💠","m":"Ⓜ️","cyclone":"🌀","zzz":"💤","atm":"🏧","wc":"🚾","wheelchair":"♿️","parking":"🅿️","sa":"🈂️","passport_control":"🛂","customs":"🛃","baggage_claim":"🛄","left_luggage":"🛅","mens":"🚹","womens":"🚺","baby_symbol":"🚼","restroom":"🚻","put_litter_in_its_place":"🚮","cinema":"🎦","signal_strength":"📶","koko":"🈁","symbols":"🔣","information_source":"ℹ️","abc":"🔤","abcd":"🔡","capital_abcd":"🔠","ng":"🆖","ok":"🆗","up":"🆙","cool":"🆒","new":"🆕","free":"🆓","zero":"0️⃣","one":"1️⃣","two":"2️⃣","three":"3️⃣","four":"4️⃣","five":"5️⃣","six":"6️⃣","seven":"7️⃣","eight":"8️⃣","nine":"9️⃣","keycap_ten":"🔟","hash":"#️⃣","asterisk":"*️⃣","arrow_forward":"▶️","pause_button":"⏸","play_or_pause_button":"⏯","stop_button":"⏹","record_button":"⏺","next_track_button":"⏭","previous_track_button":"⏮","fast_forward":"⏩","rewind":"⏪","arrow_double_up":"⏫","arrow_double_down":"⏬","arrow_backward":"◀️","arrow_up_small":"🔼","arrow_down_small":"🔽","arrow_right":"➡️","arrow_left":"⬅️","arrow_up":"⬆️","arrow_down":"⬇️","arrow_upper_right":"↗️","arrow_lower_right":"↘️","arrow_lower_left":"↙️","arrow_upper_left":"↖️","arrow_up_down":"↕️","left_right_arrow":"↔️","arrow_right_hook":"↪️","leftwards_arrow_with_hook":"↩️","arrow_heading_up":"⤴️","arrow_heading_down":"⤵️","twisted_rightwards_arrows":"🔀","repeat":"🔁","repeat_one":"🔂","arrows_counterclockwise":"🔄","arrows_clockwise":"🔃","musical_note":"🎵","notes":"🎶","heavy_plus_sign":"➕","heavy_minus_sign":"➖","heavy_division_sign":"➗","heavy_multiplication_x":"✖️","heavy_dollar_sign":"💲","currency_exchange":"💱","tm":"™️","copyright":"©️","registered":"®️","wavy_dash":"〰️","curly_loop":"➰","loop":"➿","end":"🔚","back":"🔙","on":"🔛","top":"🔝","soon":"🔜","heavy_check_mark":"✔️","ballot_box_with_check":"☑️","radio_button":"🔘","white_circle":"⚪️","black_circle":"⚫️","red_circle":"🔴","large_blue_circle":"🔵","small_red_triangle":"🔺","small_red_triangle_down":"🔻","small_orange_diamond":"🔸","small_blue_diamond":"🔹","large_orange_diamond":"🔶","large_blue_diamond":"🔷","white_square_button":"🔳","black_square_button":"🔲","black_small_square":"▪️","white_small_square":"▫️","black_medium_small_square":"◾️","white_medium_small_square":"◽️","black_medium_square":"◼️","white_medium_square":"◻️","black_large_square":"⬛️","white_large_square":"⬜️","speaker":"🔈","mute":"🔇","sound":"🔉","loud_sound":"🔊","bell":"🔔","no_bell":"🔕","mega":"📣","loudspeaker":"📢","eye_speech_bubble":"👁‍🗨","speech_balloon":"💬","thought_balloon":"💭","right_anger_bubble":"🗯","spades":"♠️","clubs":"♣️","hearts":"♥️","diamonds":"♦️","black_joker":"🃏","flower_playing_cards":"🎴","mahjong":"🀄️","clock1":"🕐","clock2":"🕑","clock3":"🕒","clock4":"🕓","clock5":"🕔","clock6":"🕕","clock7":"🕖","clock8":"🕗","clock9":"🕘","clock10":"🕙","clock11":"🕚","clock12":"🕛","clock130":"🕜","clock230":"🕝","clock330":"🕞","clock430":"🕟","clock530":"🕠","clock630":"🕡","clock730":"🕢","clock830":"🕣","clock930":"🕤","clock1030":"🕥","clock1130":"🕦","clock1230":"🕧","white_flag":"🏳️","black_flag":"🏴","checkered_flag":"🏁","triangular_flag_on_post":"🚩","rainbow_flag":"🏳️‍🌈","afghanistan":"🇦🇫","aland_islands":"🇦🇽","albania":"🇦🇱","algeria":"🇩🇿","american_samoa":"🇦🇸","andorra":"🇦🇩","angola":"🇦🇴","anguilla":"🇦🇮","antarctica":"🇦🇶","antigua_barbuda":"🇦🇬","argentina":"🇦🇷","armenia":"🇦🇲","aruba":"🇦🇼","australia":"🇦🇺","austria":"🇦🇹","azerbaijan":"🇦🇿","bahamas":"🇧🇸","bahrain":"🇧🇭","bangladesh":"🇧🇩","barbados":"🇧🇧","belarus":"🇧🇾","belgium":"🇧🇪","belize":"🇧🇿","benin":"🇧🇯","bermuda":"🇧🇲","bhutan":"🇧🇹","bolivia":"🇧🇴","caribbean_netherlands":"🇧🇶","bosnia_herzegovina":"🇧🇦","botswana":"🇧🇼","brazil":"🇧🇷","british_indian_ocean_territory":"🇮🇴","british_virgin_islands":"🇻🇬","brunei":"🇧🇳","bulgaria":"🇧🇬","burkina_faso":"🇧🇫","burundi":"🇧🇮","cape_verde":"🇨🇻","cambodia":"🇰🇭","cameroon":"🇨🇲","canada":"🇨🇦","canary_islands":"🇮🇨","cayman_islands":"🇰🇾","central_african_republic":"🇨🇫","chad":"🇹🇩","chile":"🇨🇱","cn":"🇨🇳","christmas_island":"🇨🇽","cocos_islands":"🇨🇨","colombia":"🇨🇴","comoros":"🇰🇲","congo_brazzaville":"🇨🇬","congo_kinshasa":"🇨🇩","cook_islands":"🇨🇰","costa_rica":"🇨🇷","cote_divoire":"🇨🇮","croatia":"🇭🇷","cuba":"🇨🇺","curacao":"🇨🇼","cyprus":"🇨🇾","czech_republic":"🇨🇿","denmark":"🇩🇰","djibouti":"🇩🇯","dominica":"🇩🇲","dominican_republic":"🇩🇴","ecuador":"🇪🇨","egypt":"🇪🇬","el_salvador":"🇸🇻","equatorial_guinea":"🇬🇶","eritrea":"🇪🇷","estonia":"🇪🇪","ethiopia":"🇪🇹","eu":"🇪🇺","european_union":"🇪🇺","falkland_islands":"🇫🇰","faroe_islands":"🇫🇴","fiji":"🇫🇯","finland":"🇫🇮","fr":"🇫🇷","french_guiana":"🇬🇫","french_polynesia":"🇵🇫","french_southern_territories":"🇹🇫","gabon":"🇬🇦","gambia":"🇬🇲","georgia":"🇬🇪","de":"🇩🇪","ghana":"🇬🇭","gibraltar":"🇬🇮","greece":"🇬🇷","greenland":"🇬🇱","grenada":"🇬🇩","guadeloupe":"🇬🇵","guam":"🇬🇺","guatemala":"🇬🇹","guernsey":"🇬🇬","guinea":"🇬🇳","guinea_bissau":"🇬🇼","guyana":"🇬🇾","haiti":"🇭🇹","honduras":"🇭🇳","hong_kong":"🇭🇰","hungary":"🇭🇺","iceland":"🇮🇸","india":"🇮🇳","indonesia":"🇮🇩","iran":"🇮🇷","iraq":"🇮🇶","ireland":"🇮🇪","isle_of_man":"🇮🇲","israel":"🇮🇱","it":"🇮🇹","jamaica":"🇯🇲","jp":"🇯🇵","crossed_flags":"🎌","jersey":"🇯🇪","jordan":"🇯🇴","kazakhstan":"🇰🇿","kenya":"🇰🇪","kiribati":"🇰🇮","kosovo":"🇽🇰","kuwait":"🇰🇼","kyrgyzstan":"🇰🇬","laos":"🇱🇦","latvia":"🇱🇻","lebanon":"🇱🇧","lesotho":"🇱🇸","liberia":"🇱🇷","libya":"🇱🇾","liechtenstein":"🇱🇮","lithuania":"🇱🇹","luxembourg":"🇱🇺","macau":"🇲🇴","macedonia":"🇲🇰","madagascar":"🇲🇬","malawi":"🇲🇼","malaysia":"🇲🇾","maldives":"🇲🇻","mali":"🇲🇱","malta":"🇲🇹","marshall_islands":"🇲🇭","martinique":"🇲🇶","mauritania":"🇲🇷","mauritius":"🇲🇺","mayotte":"🇾🇹","mexico":"🇲🇽","micronesia":"🇫🇲","moldova":"🇲🇩","monaco":"🇲🇨","mongolia":"🇲🇳","montenegro":"🇲🇪","montserrat":"🇲🇸","morocco":"🇲🇦","mozambique":"🇲🇿","myanmar":"🇲🇲","namibia":"🇳🇦","nauru":"🇳🇷","nepal":"🇳🇵","netherlands":"🇳🇱","new_caledonia":"🇳🇨","new_zealand":"🇳🇿","nicaragua":"🇳🇮","niger":"🇳🇪","nigeria":"🇳🇬","niue":"🇳🇺","norfolk_island":"🇳🇫","northern_mariana_islands":"🇲🇵","north_korea":"🇰🇵","norway":"🇳🇴","oman":"🇴🇲","pakistan":"🇵🇰","palau":"🇵🇼","palestinian_territories":"🇵🇸","panama":"🇵🇦","papua_new_guinea":"🇵🇬","paraguay":"🇵🇾","peru":"🇵🇪","philippines":"🇵🇭","pitcairn_islands":"🇵🇳","poland":"🇵🇱","portugal":"🇵🇹","puerto_rico":"🇵🇷","qatar":"🇶🇦","reunion":"🇷🇪","romania":"🇷🇴","ru":"🇷🇺","rwanda":"🇷🇼","st_barthelemy":"🇧🇱","st_helena":"🇸🇭","st_kitts_nevis":"🇰🇳","st_lucia":"🇱🇨","st_pierre_miquelon":"🇵🇲","st_vincent_grenadines":"🇻🇨","samoa":"🇼🇸","san_marino":"🇸🇲","sao_tome_principe":"🇸🇹","saudi_arabia":"🇸🇦","senegal":"🇸🇳","serbia":"🇷🇸","seychelles":"🇸🇨","sierra_leone":"🇸🇱","singapore":"🇸🇬","sint_maarten":"🇸🇽","slovakia":"🇸🇰","slovenia":"🇸🇮","solomon_islands":"🇸🇧","somalia":"🇸🇴","south_africa":"🇿🇦","south_georgia_south_sandwich_islands":"🇬🇸","kr":"🇰🇷","south_sudan":"🇸🇸","es":"🇪🇸","sri_lanka":"🇱🇰","sudan":"🇸🇩","suriname":"🇸🇷","swaziland":"🇸🇿","sweden":"🇸🇪","switzerland":"🇨🇭","syria":"🇸🇾","taiwan":"🇹🇼","tajikistan":"🇹🇯","tanzania":"🇹🇿","thailand":"🇹🇭","timor_leste":"🇹🇱","togo":"🇹🇬","tokelau":"🇹🇰","tonga":"🇹🇴","trinidad_tobago":"🇹🇹","tunisia":"🇹🇳","tr":"🇹🇷","turkmenistan":"🇹🇲","turks_caicos_islands":"🇹🇨","tuvalu":"🇹🇻","uganda":"🇺🇬","ukraine":"🇺🇦","united_arab_emirates":"🇦🇪","gb":"🇬🇧","uk":"🇬🇧","us":"🇺🇸","us_virgin_islands":"🇻🇮","uruguay":"🇺🇾","uzbekistan":"🇺🇿","vanuatu":"🇻🇺","vatican_city":"🇻🇦","venezuela":"🇻🇪","vietnam":"🇻🇳","wallis_futuna":"🇼🇫","western_sahara":"🇪🇭","yemen":"🇾🇪","zambia":"🇿🇲","zimbabwe":"🇿🇼"}')},function(d,h,i){d.exports={angry:[">:(",">:-("],blush:[':")',':-")'],broken_heart:["</3","<\\3"],confused:[":/",":-/"],cry:[":'(",":'-(",":,(",":,-("],frowning:[":(",":-("],heart:["<3"],imp:["]:(","]:-("],innocent:["o:)","O:)","o:-)","O:-)","0:)","0:-)"],joy:[":')",":'-)",":,)",":,-)",":'D",":'-D",":,D",":,-D"],kissing:[":*",":-*"],laughing:["x-)","X-)"],neutral_face:[":|",":-|"],open_mouth:[":o",":-o",":O",":-O"],rage:[":@",":-@"],smile:[":D",":-D"],smiley:[":)",":-)"],smiling_imp:["]:)","]:-)"],sob:[":,'(",":,'-(",";(",";-("],stuck_out_tongue:[":P",":-P"],sunglasses:["8-)","B-)"],sweat:[",:(",",:-("],sweat_smile:[",:)",",:-)"],unamused:[":s",":-S",":z",":-Z",":$",":-$"],wink:[";)",";-)"]}},function(d,h,i){d.exports=function(e,t){return e[t].content}},function(d,h,i){d.exports=function(e,t,n,r,l){var a=e.utils.arrayReplaceAt,c=e.utils.lib.ucmicro,s=new RegExp([c.Z.source,c.P.source,c.Cc.source].join("|"));function o(u,f,p){var _,m=0,g=[];return u.replace(l,function(k,y,v){var b;if(n.hasOwnProperty(k)){if(b=n[k],y>0&&!s.test(v[y-1])||y+k.length<v.length&&!s.test(v[y+k.length]))return}else b=k.slice(1,-1);y>m&&((_=new p("text","",0)).content=u.slice(m,y),g.push(_)),(_=new p("emoji","",0)).markup=b,_.content=t[b],g.push(_),m=y+k.length}),m<u.length&&((_=new p("text","",0)).content=u.slice(m),g.push(_)),g}return function(u){var f,p,_,m,g,k=u.tokens,y=0;for(p=0,_=k.length;p<_;p++)if(k[p].type==="inline")for(f=(m=k[p].children).length-1;f>=0;f--)(g=m[f]).type!=="link_open"&&g.type!=="link_close"||g.info==="auto"&&(y-=g.nesting),g.type==="text"&&y===0&&r.test(g.content)&&(k[p].children=m=a(m,f,o(g.content,g.level,u.Token)))}}},function(d,h,i){d.exports=function(e){var t,n=e.defs;e.enabled.length&&(n=Object.keys(n).reduce(function(c,s){return e.enabled.indexOf(s)>=0&&(c[s]=n[s]),c},{})),t=Object.keys(e.shortcuts).reduce(function(c,s){return n[s]?Array.isArray(e.shortcuts[s])?(e.shortcuts[s].forEach(function(o){c[o]=s}),c):(c[e.shortcuts[s]]=s,c):c},{});var r=Object.keys(n).map(function(c){return":"+c+":"}).concat(Object.keys(t)).sort().reverse().map(function(c){return c.replace(/[.?*+^$[\]\\(){}|-]/g,"\\$&")}).join("|"),l=RegExp(r),a=RegExp(r,"g");return{defs:n,shortcuts:t,scanRE:l,replaceRE:a}}},function(d,h,i){var e=/\\([ \\!"#$%&'()*+,.\/:;<=>?@[\]^_`{|}~-])/g;function t(n,r){var l,a,c=n.posMax,s=n.pos;if(n.src.charCodeAt(s)!==126||r||s+2>=c)return!1;for(n.pos=s+1;n.pos<c;){if(n.src.charCodeAt(n.pos)===126){l=!0;break}n.md.inline.skipToken(n)}return l&&s+1!==n.pos?(a=n.src.slice(s+1,n.pos)).match(/(^|[^\\])(\\\\)*\s/)?(n.pos=s,!1):(n.posMax=n.pos,n.pos=s+1,n.push("sub_open","sub",1).markup="~",n.push("text","",0).content=a.replace(e,"$1"),n.push("sub_close","sub",-1).markup="~",n.pos=n.posMax+1,n.posMax=c,!0):(n.pos=s,!1)}d.exports=function(n){n.inline.ruler.after("emphasis","sub",t)}},function(d,h,i){var e=/\\([ \\!"#$%&'()*+,.\/:;<=>?@[\]^_`{|}~-])/g;function t(n,r){var l,a,c=n.posMax,s=n.pos;if(n.src.charCodeAt(s)!==94||r||s+2>=c)return!1;for(n.pos=s+1;n.pos<c;){if(n.src.charCodeAt(n.pos)===94){l=!0;break}n.md.inline.skipToken(n)}return l&&s+1!==n.pos?(a=n.src.slice(s+1,n.pos)).match(/(^|[^\\])(\\\\)*\s/)?(n.pos=s,!1):(n.posMax=n.pos,n.pos=s+1,n.push("sup_open","sup",1).markup="^",n.push("text","",0).content=a.replace(e,"$1"),n.push("sup_close","sup",-1).markup="^",n.pos=n.posMax+1,n.posMax=c,!0):(n.pos=s,!1)}d.exports=function(n){n.inline.ruler.after("emphasis","sup",t)}},function(d,h,i){d.exports=function(e){var t=e.utils.isSpace;function n(r,l){var a,c,s=r.bMarks[l]+r.tShift[l],o=r.eMarks[l];return s>=o||(c=r.src.charCodeAt(s++))!==126&&c!==58||s===(a=r.skipSpaces(s))||a>=o?-1:s}e.block.ruler.before("paragraph","deflist",function(r,l,a,c){var s,o,u,f,p,_,m,g,k,y,v,b,w,T,j,S,x,O,C,E;if(c)return!(r.ddIndent<0)&&n(r,l)>=0;if((k=l+1)>=a||r.isEmpty(k)&&++k>=a||r.sCount[k]<r.blkIndent||(o=n(r,k))<0)return!1;m=r.tokens.length,C=!0,(E=r.push("dl_open","dl",1)).map=_=[l,0],f=l,u=k;e:for(;;){for(O=!1,(E=r.push("dt_open","dt",1)).map=[f,f],(E=r.push("inline","",0)).map=[f,f],E.content=r.getLines(f,f+1,r.blkIndent,!1).trim(),E.children=[],E=r.push("dt_close","dt",-1);;){for((E=r.push("dd_open","dd",1)).map=p=[k,0],x=o,g=r.eMarks[u],y=r.sCount[u]+o-(r.bMarks[u]+r.tShift[u]);x<g&&(s=r.src.charCodeAt(x),t(s));)s===9?y+=4-y%4:y++,x++;if(o=x,S=r.tight,v=r.ddIndent,b=r.blkIndent,j=r.tShift[u],T=r.sCount[u],w=r.parentType,r.blkIndent=r.ddIndent=r.sCount[u]+2,r.tShift[u]=o-r.bMarks[u],r.sCount[u]=y,r.tight=!0,r.parentType="deflist",r.md.block.tokenize(r,u,a,!0),r.tight&&!O||(C=!1),O=r.line-u>1&&r.isEmpty(r.line-1),r.tShift[u]=j,r.sCount[u]=T,r.tight=S,r.parentType=w,r.blkIndent=b,r.ddIndent=v,E=r.push("dd_close","dd",-1),p[1]=k=r.line,k>=a||r.sCount[k]<r.blkIndent)break e;if((o=n(r,k))<0)break;u=k}if(k>=a||(f=k,r.isEmpty(f))||r.sCount[f]<r.blkIndent||(u=f+1)>=a||(r.isEmpty(u)&&u++,u>=a)||r.sCount[u]<r.blkIndent||(o=n(r,u))<0)break}return E=r.push("dl_close","dl",-1),_[1]=k,r.line=k,C&&function(A,$){var N,F,V=A.level+2;for(N=$+2,F=A.tokens.length-2;N<F;N++)A.tokens[N].level===V&&A.tokens[N].type==="paragraph_open"&&(A.tokens[N+2].hidden=!0,A.tokens[N].hidden=!0,N+=2)}(r,m),!0},{alt:["paragraph","reference","blockquote"]})}},function(d,h,i){d.exports=function(e){var t=e.utils.escapeRE,n=e.utils.arrayReplaceAt,r=e.utils.lib.ucmicro.P.source,l=e.utils.lib.ucmicro.Z.source;e.block.ruler.before("reference","abbr_def",function(a,c,s,o){var u,f,p,_,m,g=a.bMarks[c]+a.tShift[c],k=a.eMarks[c];if(g+2>=k||a.src.charCodeAt(g++)!==42||a.src.charCodeAt(g++)!==91)return!1;for(_=g;g<k;g++){if((p=a.src.charCodeAt(g))===91)return!1;if(p===93){m=g;break}p===92&&g++}return!(m<0||a.src.charCodeAt(m+1)!==58)&&(!!o||(u=a.src.slice(_,m).replace(/\\(.)/g,"$1"),f=a.src.slice(m+2,k).trim(),u.length!==0&&f.length!==0&&(a.env.abbreviations||(a.env.abbreviations={}),a.env.abbreviations[":"+u]===void 0&&(a.env.abbreviations[":"+u]=f),a.line=c+1,!0)))},{alt:["paragraph","reference"]}),e.core.ruler.after("linkify","abbr_replace",function(a){var c,s,o,u,f,p,_,m,g,k,y,v,b,w=a.tokens;if(a.env.abbreviations){for(v=new RegExp("(?:"+Object.keys(a.env.abbreviations).map(function(T){return T.substr(1)}).sort(function(T,j){return j.length-T.length}).map(t).join("|")+")"),y="(^|"+r+"|"+l+"|["+" \r\n$+<=>^`|~".split("").map(t).join("")+"])("+Object.keys(a.env.abbreviations).map(function(T){return T.substr(1)}).sort(function(T,j){return j.length-T.length}).map(t).join("|")+")($|"+r+"|"+l+"|["+" \r\n$+<=>^`|~".split("").map(t).join("")+"])",g=new RegExp(y,"g"),s=0,o=w.length;s<o;s++)if(w[s].type==="inline"){for(c=(u=w[s].children).length-1;c>=0;c--)if((b=u[c]).type==="text"&&(m=0,p=b.content,g.lastIndex=0,_=[],v.test(p))){for(;k=g.exec(p);)(k.index>0||k[1].length>0)&&((f=new a.Token("text","",0)).content=p.slice(m,k.index+k[1].length),_.push(f)),(f=new a.Token("abbr_open","abbr",1)).attrs=[["title",a.env.abbreviations[":"+k[2]]]],_.push(f),(f=new a.Token("text","",0)).content=k[2],_.push(f),f=new a.Token("abbr_close","abbr",-1),_.push(f),g.lastIndex-=k[3].length,m=g.lastIndex;_.length&&(m<p.length&&((f=new a.Token("text","",0)).content=p.slice(m),_.push(f)),w[s].children=u=n(u,c,_))}}}})}},function(d,h,i){function e(o,u,f,p){var _=Number(o[u].meta.id+1).toString(),m="";return typeof p.docId=="string"&&(m="-"+p.docId+"-"),m+_}function t(o,u){var f=Number(o[u].meta.id+1).toString();return o[u].meta.subId>0&&(f+=":"+o[u].meta.subId),"["+f+"]"}function n(o,u,f,p,_){var m=_.rules.footnote_anchor_name(o,u,f,p,_),g=_.rules.footnote_caption(o,u,f,p,_),k=m;return o[u].meta.subId>0&&(k+=":"+o[u].meta.subId),'<sup class="footnote-ref"><a href="#fn'+m+'" id="fnref'+k+'">'+g+"</a></sup>"}function r(o,u,f){return(f.xhtmlOut?`<hr class="footnotes-sep" />
`:`<hr class="footnotes-sep">
`)+`<section class="footnotes">
<ol class="footnotes-list">
`}function l(){return`</ol>
</section>
`}function a(o,u,f,p,_){var m=_.rules.footnote_anchor_name(o,u,f,p,_);return o[u].meta.subId>0&&(m+=":"+o[u].meta.subId),'<li id="fn'+m+'" class="footnote-item">'}function c(){return`</li>
`}function s(o,u,f,p,_){var m=_.rules.footnote_anchor_name(o,u,f,p,_);return o[u].meta.subId>0&&(m+=":"+o[u].meta.subId),' <a href="#fnref'+m+'" class="footnote-backref">↩︎</a>'}d.exports=function(o){var u=o.helpers.parseLinkLabel,f=o.utils.isSpace;o.renderer.rules.footnote_ref=n,o.renderer.rules.footnote_block_open=r,o.renderer.rules.footnote_block_close=l,o.renderer.rules.footnote_open=a,o.renderer.rules.footnote_close=c,o.renderer.rules.footnote_anchor=s,o.renderer.rules.footnote_caption=t,o.renderer.rules.footnote_anchor_name=e,o.block.ruler.before("reference","footnote_def",function(p,_,m,g){var k,y,v,b,w,T,j,S,x,O,C,E=p.bMarks[_]+p.tShift[_],A=p.eMarks[_];if(E+4>A||p.src.charCodeAt(E)!==91||p.src.charCodeAt(E+1)!==94)return!1;for(w=E+2;w<A;w++){if(p.src.charCodeAt(w)===32)return!1;if(p.src.charCodeAt(w)===93)break}if(w===E+2||w+1>=A||p.src.charCodeAt(++w)!==58)return!1;if(g)return!0;for(w++,p.env.footnotes||(p.env.footnotes={}),p.env.footnotes.refs||(p.env.footnotes.refs={}),T=p.src.slice(E+2,w-2),p.env.footnotes.refs[":"+T]=-1,(j=new p.Token("footnote_reference_open","",1)).meta={label:T},j.level=p.level++,p.tokens.push(j),k=p.bMarks[_],y=p.tShift[_],v=p.sCount[_],b=p.parentType,C=w,S=x=p.sCount[_]+w-(p.bMarks[_]+p.tShift[_]);w<A&&(O=p.src.charCodeAt(w),f(O));)O===9?x+=4-x%4:x++,w++;return p.tShift[_]=w-C,p.sCount[_]=x-S,p.bMarks[_]=C,p.blkIndent+=4,p.parentType="footnote",p.sCount[_]<p.blkIndent&&(p.sCount[_]+=p.blkIndent),p.md.block.tokenize(p,_,m,!0),p.parentType=b,p.blkIndent-=4,p.tShift[_]=y,p.sCount[_]=v,p.bMarks[_]=k,(j=new p.Token("footnote_reference_close","",-1)).level=--p.level,p.tokens.push(j),!0},{alt:["paragraph","reference"]}),o.inline.ruler.after("image","footnote_inline",function(p,_){var m,g,k,y,v=p.posMax,b=p.pos;return!(b+2>=v)&&p.src.charCodeAt(b)===94&&p.src.charCodeAt(b+1)===91&&(m=b+2,!((g=u(p,b+1))<0)&&(_||(p.env.footnotes||(p.env.footnotes={}),p.env.footnotes.list||(p.env.footnotes.list=[]),k=p.env.footnotes.list.length,p.md.inline.parse(p.src.slice(m,g),p.md,p.env,y=[]),p.push("footnote_ref","",0).meta={id:k},p.env.footnotes.list[k]={content:p.src.slice(m,g),tokens:y}),p.pos=g+1,p.posMax=v,!0))}),o.inline.ruler.after("footnote_inline","footnote_ref",function(p,_){var m,g,k,y,v=p.posMax,b=p.pos;if(b+3>v||!p.env.footnotes||!p.env.footnotes.refs||p.src.charCodeAt(b)!==91||p.src.charCodeAt(b+1)!==94)return!1;for(g=b+2;g<v;g++){if(p.src.charCodeAt(g)===32||p.src.charCodeAt(g)===10)return!1;if(p.src.charCodeAt(g)===93)break}return g!==b+2&&!(g>=v)&&(g++,m=p.src.slice(b+2,g-1),p.env.footnotes.refs[":"+m]!==void 0&&(_||(p.env.footnotes.list||(p.env.footnotes.list=[]),p.env.footnotes.refs[":"+m]<0?(k=p.env.footnotes.list.length,p.env.footnotes.list[k]={label:m,count:0},p.env.footnotes.refs[":"+m]=k):k=p.env.footnotes.refs[":"+m],y=p.env.footnotes.list[k].count,p.env.footnotes.list[k].count++,p.push("footnote_ref","",0).meta={id:k,subId:y,label:m}),p.pos=g,p.posMax=v,!0))}),o.core.ruler.after("inline","footnote_tail",function(p){var _,m,g,k,y,v,b,w,T,j,S=!1,x={};if(p.env.footnotes&&(p.tokens=p.tokens.filter(function(O){return O.type==="footnote_reference_open"?(S=!0,T=[],j=O.meta.label,!1):O.type==="footnote_reference_close"?(S=!1,x[":"+j]=T,!1):(S&&T.push(O),!S)}),p.env.footnotes.list)){for(v=p.env.footnotes.list,b=new p.Token("footnote_block_open","",1),p.tokens.push(b),_=0,m=v.length;_<m;_++){for((b=new p.Token("footnote_open","",1)).meta={id:_,label:v[_].label},p.tokens.push(b),v[_].tokens?(w=[],(b=new p.Token("paragraph_open","p",1)).block=!0,w.push(b),(b=new p.Token("inline","",0)).children=v[_].tokens,b.content=v[_].content,w.push(b),(b=new p.Token("paragraph_close","p",-1)).block=!0,w.push(b)):v[_].label&&(w=x[":"+v[_].label]),w&&(p.tokens=p.tokens.concat(w)),y=p.tokens[p.tokens.length-1].type==="paragraph_close"?p.tokens.pop():null,k=v[_].count>0?v[_].count:1,g=0;g<k;g++)(b=new p.Token("footnote_anchor","",0)).meta={id:_,subId:g,label:v[_].label},p.tokens.push(b);y&&p.tokens.push(y),b=new p.Token("footnote_close","",-1),p.tokens.push(b)}b=new p.Token("footnote_block_close","",-1),p.tokens.push(b)}})}},function(d,h,i){d.exports=function(e){e.inline.ruler.before("emphasis","ins",function(t,n){var r,l,a,c,s=t.pos,o=t.src.charCodeAt(s);if(n||o!==43||(a=(l=t.scanDelims(t.pos,!0)).length,c=String.fromCharCode(o),a<2))return!1;for(a%2&&(t.push("text","",0).content=c,a--),r=0;r<a;r+=2)t.push("text","",0).content=c+c,t.delimiters.push({marker:o,jump:r,token:t.tokens.length-1,level:t.level,end:-1,open:l.can_open,close:l.can_close});return t.pos+=l.length,!0}),e.inline.ruler2.before("emphasis","ins",function(t){var n,r,l,a,c,s=[],o=t.delimiters,u=t.delimiters.length;for(n=0;n<u;n++)(l=o[n]).marker===43&&l.end!==-1&&(a=o[l.end],(c=t.tokens[l.token]).type="ins_open",c.tag="ins",c.nesting=1,c.markup="++",c.content="",(c=t.tokens[a.token]).type="ins_close",c.tag="ins",c.nesting=-1,c.markup="++",c.content="",t.tokens[a.token-1].type==="text"&&t.tokens[a.token-1].content==="+"&&s.push(a.token-1));for(;s.length;){for(r=(n=s.pop())+1;r<t.tokens.length&&t.tokens[r].type==="ins_close";)r++;n!==--r&&(c=t.tokens[r],t.tokens[r]=t.tokens[n],t.tokens[n]=c)}})}},function(d,h,i){d.exports=function(e){e.inline.ruler.before("emphasis","mark",function(t,n){var r,l,a,c,s=t.pos,o=t.src.charCodeAt(s);if(n||o!==61||(a=(l=t.scanDelims(t.pos,!0)).length,c=String.fromCharCode(o),a<2))return!1;for(a%2&&(t.push("text","",0).content=c,a--),r=0;r<a;r+=2)t.push("text","",0).content=c+c,t.delimiters.push({marker:o,jump:r,token:t.tokens.length-1,level:t.level,end:-1,open:l.can_open,close:l.can_close});return t.pos+=l.length,!0}),e.inline.ruler2.before("emphasis","mark",function(t){var n,r,l,a,c,s=[],o=t.delimiters,u=t.delimiters.length;for(n=0;n<u;n++)(l=o[n]).marker===61&&l.end!==-1&&(a=o[l.end],(c=t.tokens[l.token]).type="mark_open",c.tag="mark",c.nesting=1,c.markup="==",c.content="",(c=t.tokens[a.token]).type="mark_close",c.tag="mark",c.nesting=-1,c.markup="==",c.content="",t.tokens[a.token-1].type==="text"&&t.tokens[a.token-1].content==="="&&s.push(a.token-1));for(;s.length;){for(r=(n=s.pop())+1;r<t.tokens.length&&t.tokens[r].type==="mark_close";)r++;n!==--r&&(c=t.tokens[r],t.tokens[r]=t.tokens[n],t.tokens[n]=c)}})}},function(d,h){var i=!0,e=!1,t=!1;function n(c,s,o){var u=c.attrIndex(s),f=[s,o];u<0?c.attrPush(f):c.attrs[u]=f}function r(c,s){for(var o=c[s].level-1,u=s-1;u>=0;u--)if(c[u].level===o)return u;return-1}function l(c,s){return c[s].type==="inline"&&function(o){return o.type==="paragraph_open"}(c[s-1])&&function(o){return o.type==="list_item_open"}(c[s-2])&&function(o){return o.content.indexOf("[ ] ")===0||o.content.indexOf("[x] ")===0||o.content.indexOf("[X] ")===0}(c[s])}function a(c,s){if(c.children.unshift(function(u,f){var p=new f("html_inline","",0),_=i?' disabled="" ':"";return u.content.indexOf("[ ] ")===0?p.content='<input class="task-list-item-checkbox"'+_+'type="checkbox">':u.content.indexOf("[x] ")!==0&&u.content.indexOf("[X] ")!==0||(p.content='<input class="task-list-item-checkbox" checked=""'+_+'type="checkbox">'),p}(c,s)),c.children[1].content=c.children[1].content.slice(3),c.content=c.content.slice(3),e)if(t){c.children.pop();var o="task-item-"+Math.ceil(1e7*Math.random()-1e3);c.children[0].content=c.children[0].content.slice(0,-1)+' id="'+o+'">',c.children.push(function(u,f,p){var _=new p("html_inline","",0);return _.content='<label class="task-list-item-label" for="'+f+'">'+u+"</label>",_.attrs=[{for:f}],_}(c.content,o,s))}else c.children.unshift(function(u){var f=new u("html_inline","",0);return f.content="<label>",f}(s)),c.children.push(function(u){var f=new u("html_inline","",0);return f.content="</label>",f}(s))}d.exports=function(c,s){s&&(i=!s.enabled,e=!!s.label,t=!!s.labelAfter),c.core.ruler.after("inline","github-task-lists",function(o){for(var u=o.tokens,f=2;f<u.length;f++)l(u,f)&&(a(u[f],o.Token),n(u[f-2],"class","task-list-item"+(i?"":" enabled")),n(u[r(u,f-2)],"class","contains-task-list"))})}},function(d,h,i){d.exports=function(e,t,n){var r=(n=n||{}).marker||":",l=r.charCodeAt(0),a=r.length,c=n.validate||function(o){return o.trim().split(" ",2)[0]===t},s=n.render||function(o,u,f,p,_){return o[u].nesting===1&&o[u].attrPush(["class",t]),_.renderToken(o,u,f,p,_)};e.block.ruler.before("fence","container_"+t,function(o,u,f,p){var _,m,g,k,y,v,b,w,T=!1,j=o.bMarks[u]+o.tShift[u],S=o.eMarks[u];if(l!==o.src.charCodeAt(j))return!1;for(_=j+1;_<=S&&r[(_-j)%a]===o.src[_];_++);if((g=Math.floor((_-j)/a))<3||(_-=(_-j)%a,k=o.src.slice(j,_),y=o.src.slice(_,S),!c(y)))return!1;if(p)return!0;for(m=u;!(++m>=f)&&!((j=o.bMarks[m]+o.tShift[m])<(S=o.eMarks[m])&&o.sCount[m]<o.blkIndent);)if(l===o.src.charCodeAt(j)&&!(o.sCount[m]-o.blkIndent>=4)){for(_=j+1;_<=S&&r[(_-j)%a]===o.src[_];_++);if(!(Math.floor((_-j)/a)<g||(_-=(_-j)%a,(_=o.skipSpaces(_))<S))){T=!0;break}}return b=o.parentType,w=o.lineMax,o.parentType="container",o.lineMax=m,(v=o.push("container_"+t+"_open","div",1)).markup=k,v.block=!0,v.info=y,v.map=[u,m],o.md.block.tokenize(o,u+1,m),(v=o.push("container_"+t+"_close","div",-1)).markup=o.src.slice(j,_),v.block=!0,o.parentType=b,o.lineMax=w,o.line=m+(T?1:0),!0},{alt:["paragraph","reference","blockquote","list"]}),e.renderer.rules["container_"+t+"_open"]=s,e.renderer.rules["container_"+t+"_close"]=s}},function(d,h,i){d.exports=function(e){var t,n=/^@\[toc\](?:\((?:\s+)?([^\)]+)(?:\s+)?\)?)?(?:\s+?)?$/im,r=function(l){return l.replace(/[^\w\s]/gi,"").split(" ").join("_")};e.renderer.rules.heading_open=function(l,a){var c=l[a].tag,s=l[a+1];return s.type==="inline"?"<"+c+'><a id="'+(r(s.content)+"_"+s.map[0])+'"></a>':"</h1>"},e.renderer.rules.toc_open=function(l,a){return""},e.renderer.rules.toc_close=function(l,a){return""},e.renderer.rules.toc_body=function(l,a){for(var c=[],s=t.tokens,o=s.length,u=0;u<o;u++)if(s[u].type==="heading_close"){var f=s[u],p=s[u-1];p.type==="inline"&&c.push({level:+f.tag.substr(1,1),anchor:r(p.content)+"_"+p.map[0],content:p.content})}var _=0,m=c.map(function(g){var k=[];if(g.level>_)for(var y=g.level-_,v=0;v<y;v++)k.push("<ul>"),_++;else if(g.level<_)for(y=_-g.level,v=0;v<y;v++)k.push("</ul>"),_--;return(k=k.concat(['<li><a href="#',g.anchor,'">',g.content,"</a></li>"])).join("")});return"<h3>"+l[a].content+"</h3>"+m.join("")+new Array(_+1).join("</ul>")},e.core.ruler.push("grab_state",function(l){t=l}),e.inline.ruler.after("emphasis","toc",function(l,a){for(;l.src.indexOf(`
`)>=0&&l.src.indexOf(`
`)<l.src.indexOf("@[toc]");)l.tokens.slice(-1)[0].type==="softbreak"&&(l.src=l.src.split(`
`).slice(1).join(`
`),l.pos=0);var c;if(l.src.charCodeAt(l.pos)!==64||l.src.charCodeAt(l.pos+1)!==91)return!1;var s=n.exec(l.src);if(!s||(s=s.filter(function(p){return p})).length<1||a)return!1;(c=l.push("toc_open","toc",1)).markup="@[toc]",c=l.push("toc_body","",0);var o="Table of Contents";s.length>1&&(o=s.pop()),c.content=o,c=l.push("toc_close","toc",-1);var u=0,f=l.src.indexOf(`
`);return u=f!==-1?l.pos+f:l.pos+l.posMax+1,l.pos=u,!0})}},function(d,h){d.exports=function(i,e){(e=e||{}).highlighted===void 0&&(e.highlighted=!0),e.hljs===void 0&&(e.hljs="auto"),typeof e.langCheck!="function"&&(e.langCheck=function(){}),i.options.highlight=function(t,n){var r=e.hljs;if(e.hljs==="auto"&&(r=window.hljs),e.highlighted&&n&&r){if(r.getLanguage(n))return'<pre><div class="hljs"><code class="'+i.options.langPrefix+n+'">'+r.highlight(n,t,!0).value+"</code></div></pre>";typeof e.langCheck=="function"&&e.langCheck(n)}return'<pre><code class="'+i.options.langPrefix+n+'">'+i.utils.escapeHtml(t)+"</code></pre>"}}},function(d,h,i){var e=null;function t(l,a){var c,s,o=l.posMax,u=!0,f=!0;return c=a>0?l.src.charCodeAt(a-1):-1,s=a+1<=o?l.src.charCodeAt(a+1):-1,(c===32||c===9||s>=48&&s<=57)&&(f=!1),s!==32&&s!==9||(u=!1),{can_open:u,can_close:f}}function n(l,a){if(!e&&window.katex&&(e=window.katex),!e)return!1;var c,s,o,u;if(l.src[l.pos]!=="$")return!1;if(!t(l,l.pos).can_open)return a||(l.pending+="$"),l.pos+=1,!0;for(s=c=l.pos+1;(s=l.src.indexOf("$",s))!==-1;){for(u=s-1;l.src[u]==="\\";)u-=1;if((s-u)%2==1)break;s+=1}return s===-1?(a||(l.pending+="$"),l.pos=c,!0):s-c==0?(a||(l.pending+="$$"),l.pos=c+1,!0):t(l,s).can_close?(a||((o=l.push("math_inline","math",0)).markup="$",o.content=l.src.slice(c,s)),l.pos=s+1,!0):(a||(l.pending+="$"),l.pos=c,!0)}function r(l,a,c,s){if(!e&&window.katex&&(e=window.katex),!e)return!1;var o,u,f,p,_,m=!1,g=l.bMarks[a]+l.tShift[a],k=l.eMarks[a];if(g+2>k||l.src.slice(g,g+2)!=="$$")return!1;if(g+=2,o=l.src.slice(g,k),s)return!0;for(o.trim().slice(-2)==="$$"&&(o=o.trim().slice(0,-2),m=!0),f=a;!m&&!(++f>=c)&&!((g=l.bMarks[f]+l.tShift[f])<(k=l.eMarks[f])&&l.tShift[f]<l.blkIndent);)l.src.slice(g,k).trim().slice(-2)==="$$"&&(p=l.src.slice(0,k).lastIndexOf("$$"),u=l.src.slice(g,p),m=!0);return l.line=f+1,(_=l.push("math_block","math",0)).block=!0,_.content=(o&&o.trim()?o+`
`:"")+l.getLines(a+1,f,l.tShift[a],!0)+(u&&u.trim()?u:""),_.map=[a,l.line],_.markup="$$",!0}d.exports=function(l,a){a=a||{},l.inline.ruler.after("escape","math_inline",n),l.block.ruler.after("blockquote","math_block",r,{alt:["paragraph","reference","blockquote","list"]}),l.renderer.rules.math_inline=function(c,s){return function(o){!e&&window.katex&&(e=window.katex),a.displayMode=!1;try{return e.renderToString(o,a)}catch(u){return a.throwOnError&&console.log(u),o}}(c[s].content)},l.renderer.rules.math_block=function(c,s){return function(o){!e&&window.katex&&(e=window.katex),a.displayMode=!0;try{return"<p>"+e.renderToString(o,a)+"</p>"}catch(u){return a.throwOnError&&console.log(u),o}}(c[s].content)+`
`}}},function(d,h){d.exports=function(i,e){i.image_add=function(n,r){i.__image instanceof Object||(i.__image={}),i.__image[n]=r},i.image_del=function(n){i.__image instanceof Object||(i.__image={}),delete i.__image[n]};var t=i.renderer.rules.image;i.renderer.rules.image=function(n,r,l,a,c){var s=n[r].attrs;if(i.__image instanceof Object){for(var o=0;o<s.length;o++)if(s[o][0]=="src"&&i.__image.hasOwnProperty(n[r].attrs[o][1])){s.push(["rel",s[o][1]]),s[o][1]=i.__image[n[r].attrs[o][1]];break}}return t(n,r,l,a,c)}}},function(d,h,i){i(71)},function(d,h,i){(h=i(43)(!1)).push([d.i,".op-icon.dropdown-wrapper.dropdown[data-v-218640b4]{position:relative}.op-icon.dropdown-wrapper.dropdown[type=button][data-v-218640b4]{-webkit-appearance:unset}.op-icon.dropdown-wrapper.dropdown .popup-dropdown[data-v-218640b4]{position:absolute;display:block;background:#fff;top:32px;left:-45px;min-width:130px;z-index:1600;border:1px solid #ebeef5;border-radius:4px;box-shadow:0 2px 12px 0 rgba(0,0,0,0.1)}.op-icon.dropdown-wrapper.dropdown .popup-dropdown .dropdown-item[data-v-218640b4]:first-child{border-top-left-radius:3px;border-top-right-radius:3px}.op-icon.dropdown-wrapper.dropdown .popup-dropdown .dropdown-item[data-v-218640b4]:last-child{border-bottom-left-radius:3px;border-bottom-right-radius:3px}.op-icon.dropdown-wrapper.dropdown .popup-dropdown.op-header[data-v-218640b4]{left:-30px;min-width:90px}.op-icon.dropdown-wrapper.dropdown .popup-dropdown.fade-enter-active[data-v-218640b4],.op-icon.dropdown-wrapper.dropdown .popup-dropdown.fade-leave-active[data-v-218640b4]{opacity:1}.op-icon.dropdown-wrapper.dropdown .popup-dropdown.fade-enter[data-v-218640b4],.op-icon.dropdown-wrapper.dropdown .popup-dropdown.fade-leave-active[data-v-218640b4]{opacity:0}.op-icon.dropdown-wrapper.dropdown .popup-dropdown.transition[data-v-218640b4],.op-icon.dropdown-wrapper.dropdown .popup-dropdown.transition .dropdown-item[data-v-218640b4]{transition:all .2s linear 0s}.op-icon.dropdown-wrapper.dropdown .dropdown-item[data-v-218640b4]{height:40px;line-height:40px;font-size:14px;color:#606266;position:relative}.op-icon.dropdown-wrapper.dropdown .dropdown-item[data-v-218640b4]:hover{color:#303133;background-color:#e9e9eb}.op-icon.dropdown-wrapper.dropdown .dropdown-item input[data-v-218640b4]{position:absolute;font-size:100px;right:0;top:0;opacity:0;cursor:pointer}.op-icon.dropdown-wrapper.dropdown .dropdown-images[data-v-218640b4]{box-sizing:border-box}.op-icon.dropdown-wrapper.dropdown .dropdown-images button[data-v-218640b4]{position:absolute;top:-1px;right:5px;font-size:14px}.op-icon.dropdown-wrapper.dropdown .dropdown-images button[data-v-218640b4]:hover{color:#f56c6c;background-color:transparent}.op-icon.dropdown-wrapper.dropdown .dropdown-images span[data-v-218640b4]{display:inline-block;width:80px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.op-icon.dropdown-wrapper.dropdown .dropdown-images:hover .image-show[data-v-218640b4]{display:block !important}.op-icon.dropdown-wrapper.dropdown .dropdown-images .image-show[data-v-218640b4]{display:none;position:absolute;left:-128px;top:0;width:120px;height:90px;object-fit:contain;border:1px solid #f2f6fc}.op-icon.dropdown-wrapper.dropdown .dropdown-images .image-show.transition[data-v-218640b4]{transition:all .2s linear 0s}.op-icon.dropdown-wrapper.dropdown .dropdown-images.transition[data-v-218640b4]{transition:all .2s linear 0s}.add-image-link-wrapper[data-v-218640b4]{position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,0.7);z-index:1600;transition:all .1s linear 0s}.add-image-link-wrapper.fade-enter-active[data-v-218640b4],.add-image-link-wrapper.fade-leave-active[data-v-218640b4]{opacity:1}.add-image-link-wrapper.fade-enter[data-v-218640b4],.add-image-link-wrapper.fade-leave-active[data-v-218640b4]{opacity:0}.add-image-link-wrapper .add-image-link[data-v-218640b4]{position:fixed;box-sizing:border-box;text-align:center;width:24%;left:38%;height:auto;padding:40px;top:25%;transition:all .1s linear 0s;z-index:3;background:#fff;border-radius:2px}@media only screen and (max-width:1500px){.add-image-link-wrapper .add-image-link[data-v-218640b4]{width:34%;left:33%}}@media only screen and (max-width:1000px){.add-image-link-wrapper .add-image-link[data-v-218640b4]{width:50%;left:25%}}@media only screen and (max-width:600px){.add-image-link-wrapper .add-image-link[data-v-218640b4]{width:80%;left:10%}}.add-image-link-wrapper .add-image-link i[data-v-218640b4]{font-size:24px;position:absolute;right:8px;top:6px;color:rgba(0,0,0,0.7);cursor:pointer}.add-image-link-wrapper .add-image-link .title[data-v-218640b4]{font-size:20px;margin-bottom:30px;margin-top:10px;font-weight:500 !important}.add-image-link-wrapper .add-image-link .input-wrapper[data-v-218640b4]{margin-top:10px;width:80%;border:1px solid #eeece8;text-align:left;margin-left:10%;height:35px}.add-image-link-wrapper .add-image-link .input-wrapper input[data-v-218640b4]{height:32px;line-height:32px;font-size:15px;width:90%;margin-left:8px;border:none;outline:none}.add-image-link-wrapper .add-image-link .op-btn[data-v-218640b4]{width:100px;height:35px;display:inline-block;margin-top:30px;cursor:pointer;text-align:center;line-height:35px;opacity:.9;border-radius:2px;letter-spacing:1px;font-size:15px}.add-image-link-wrapper .add-image-link .op-btn.sure[data-v-218640b4]{background:#2185d0;color:#fff;margin-left:5%}.add-image-link-wrapper .add-image-link .op-btn.sure[data-v-218640b4]:hover{opacity:1}.add-image-link-wrapper .add-image-link .op-btn.cancel[data-v-218640b4]{border:1px solid #bcbcbc;color:#bcbcbc}.add-image-link-wrapper .add-image-link .op-btn.cancel[data-v-218640b4]:hover{color:#000}",""]),d.exports=h},function(d,h,i){i.r(h);var e=i(78),t=i(24);for(var n in t)["default"].indexOf(n)<0&&function(a){i.d(h,a,function(){return t[a]})}(n);i(219);var r=i(3);const l=i.n(r)()(t.default,[["render",e.a]]);h.default=l},function(d,h,i){i(73)},function(d,h,i){(h=i(43)(!1)).push([d.i,'.auto-textarea-wrapper{position:relative;width:100%;margin:0;padding:0;line-height:normal}.auto-textarea-wrapper .auto-textarea-block{display:block;white-space:pre-wrap;word-wrap:break-word !important;visibility:hidden;overflow:hidden;margin:0;padding:0;box-sizing:border-box;font-size:100%}.auto-textarea-wrapper .auto-textarea-input{font-family:Menlo,"Ubuntu Mono",Consolas,"Courier New","Microsoft Yahei","Hiragino Sans GB","WenQuanYi Micro Hei",sans-serif;position:absolute;width:100%;height:100%;top:0;left:0;margin:0;padding:0;overflow-y:hidden;color:#2c3e50}.auto-textarea-wrapper .auto-textarea-input.no-border{outline:0 none;border:none !important}.auto-textarea-wrapper .auto-textarea-input.no-resize{resize:none}',""]),d.exports=h},function(d,h,i){i(74)},function(d,h,i){(h=i(43)(!1)).push([d.i,"textarea:disabled{background-color:#fff}.v-note-wrapper{position:relative;min-width:300px;min-height:300px;display:flex;flex-direction:column;background-color:#fff;z-index:1500;text-align:left;border:1px solid #f2f6fc;border-radius:4px}.v-note-wrapper.fullscreen{position:fixed;left:0;right:0;bottom:0;top:0;margin:0;height:auto;z-index:1501}.v-note-wrapper .v-note-op{padding:1px;width:100%;display:flex;white-space:pre-line;flex:none;min-height:40px;user-select:none;border-bottom:1px solid #f2f6fc;border-radius:4px 4px 0 0;background-color:#fff;z-index:1}.v-note-wrapper .v-note-op .v-left-item,.v-note-wrapper .v-note-op .v-right-item{flex:1;min-height:40px;box-sizing:border-box}.v-note-wrapper .v-note-op .v-left-item .op-icon-divider,.v-note-wrapper .v-note-op .v-right-item .op-icon-divider{height:40px;border-left:1px solid #e5e5e5;margin:0 6px 0 4px}.v-note-wrapper .v-note-op .v-left-item .op-icon,.v-note-wrapper .v-note-op .v-right-item .op-icon{box-sizing:border-box;display:inline-block;cursor:pointer;height:28px;width:28px;margin:6px 0 5px 0;font-size:14px;padding:4.5px 6px 5px 3.5px;color:#757575;border-radius:5px;text-align:center;background:none;border:none;outline:none;line-height:1}.v-note-wrapper .v-note-op .v-left-item .op-icon.dropdown-wrapper,.v-note-wrapper .v-note-op .v-right-item .op-icon.dropdown-wrapper{line-height:18px}.v-note-wrapper .v-note-op .v-left-item .op-icon.selected,.v-note-wrapper .v-note-op .v-right-item .op-icon.selected{color:rgba(0,0,0,0.8);background:#eaeaea}.v-note-wrapper .v-note-op .v-left-item .op-icon:hover,.v-note-wrapper .v-note-op .v-right-item .op-icon:hover{color:rgba(0,0,0,0.8);background:#e9e9eb}.v-note-wrapper .v-note-op .v-left-item.transition .op-icon,.v-note-wrapper .v-note-op .v-right-item.transition .op-icon{transition:all .2s linear 0s}.v-note-wrapper .v-note-op .v-right-item{text-align:right;padding-right:6px;max-width:30%}.v-note-wrapper .v-note-op .v-left-item{text-align:left;padding-left:6px}.v-note-wrapper .v-note-panel{position:relative;border-top:none;display:flex;flex:1;width:100%;box-sizing:border-box;overflow:hidden}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper{flex:0 0 50%;width:50%;padding:0;overflow-y:scroll;overflow-x:hidden;box-sizing:border-box;cursor:text;border-bottom-left-radius:4px}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.scroll-style::-webkit-scrollbar{width:6px;background-color:#e5e5e5}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.scroll-style::-webkit-scrollbar-thumb{background-color:#b7b7b7;border-radius:4px}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.scroll-style::-webkit-scrollbar-thumb:hover{background-color:#a1a1a1}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.scroll-style::-webkit-scrollbar-thumb:active{background-color:#a1a1a1}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.scroll-style::-webkit-scrollbar-track{-webkit-box-shadow:0 0 0 #808080 inset}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.scroll-style-border-radius::-webkit-scrollbar{border-bottom-right-radius:4px}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.transition{transition:all .2s linear 0s}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.single-edit{width:100%;flex:0 0 100%;overflow-y:auto}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper.single-show{width:0;flex:0 0 0;display:none}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper .content-div{width:100%;padding:20px 25px;box-sizing:border-box;outline:0 none;border:none !important;color:#2c3e50;font-size:16px}.v-note-wrapper .v-note-panel .v-note-edit.divarea-wrapper .content-input-wrapper{width:100%;padding:8px 25px 15px 25px}.v-note-wrapper .v-note-panel .v-note-show{flex:0 0 50%;width:50%;overflow-y:auto;padding:0 0;transition:all .2s linear 0s}.v-note-wrapper .v-note-panel .v-note-show.single-show{flex:0 0 100%;width:100%}.v-note-wrapper .v-note-panel .v-note-show .v-show-content,.v-note-wrapper .v-note-panel .v-note-show .v-show-content-html{width:100%;height:100%;padding:8px 25px 15px 25px;overflow-y:auto;box-sizing:border-box;overflow-x:hidden}.v-note-wrapper .v-note-panel .v-note-show .v-show-content.scroll-style::-webkit-scrollbar,.v-note-wrapper .v-note-panel .v-note-show .v-show-content-html.scroll-style::-webkit-scrollbar{width:6px;background-color:#e5e5e5}.v-note-wrapper .v-note-panel .v-note-show .v-show-content.scroll-style::-webkit-scrollbar-thumb,.v-note-wrapper .v-note-panel .v-note-show .v-show-content-html.scroll-style::-webkit-scrollbar-thumb{background-color:#b7b7b7;border-radius:4px}.v-note-wrapper .v-note-panel .v-note-show .v-show-content.scroll-style::-webkit-scrollbar-thumb:hover,.v-note-wrapper .v-note-panel .v-note-show .v-show-content-html.scroll-style::-webkit-scrollbar-thumb:hover{background-color:#a1a1a1}.v-note-wrapper .v-note-panel .v-note-show .v-show-content.scroll-style::-webkit-scrollbar-thumb:active,.v-note-wrapper .v-note-panel .v-note-show .v-show-content-html.scroll-style::-webkit-scrollbar-thumb:active{background-color:#a1a1a1}.v-note-wrapper .v-note-panel .v-note-show .v-show-content.scroll-style::-webkit-scrollbar-track,.v-note-wrapper .v-note-panel .v-note-show .v-show-content-html.scroll-style::-webkit-scrollbar-track{-webkit-box-shadow:0 0 0 #808080 inset}.v-note-wrapper .v-note-panel .v-note-show .v-show-content.scroll-style-border-radius::-webkit-scrollbar,.v-note-wrapper .v-note-panel .v-note-show .v-show-content-html.scroll-style-border-radius::-webkit-scrollbar{border-bottom-right-radius:4px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper{display:flex;position:absolute;width:250px;right:0;top:0;bottom:0;height:100%;flex-direction:column;background-color:rgba(255,255,255,0.98);border-left:1px solid #f2f6fc;border-right:1px solid #f2f6fc}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper.transition{transition:all .1s linear 0s}@media only screen and (max-width:768px){.v-note-wrapper .v-note-panel .v-note-navigation-wrapper{width:50%}}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper.slideTop-enter-active,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper.slideTop-leave-active{height:100%}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper.slideTop-enter,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper.slideTop-leave-active{height:0}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-title{height:50px;width:100%;border-bottom:1px solid #f2f6fc;flex:none;line-height:50px;font-size:16px;box-sizing:border-box;padding:0 12px 0 18px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-title .v-note-navigation-close{float:right;color:#606266;font-size:18px;cursor:pointer}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-title .v-note-navigation-close:hover{color:#303133}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content{overflow-y:auto;flex:1;padding:8px 0}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content.scroll-style::-webkit-scrollbar{width:6px;background-color:#e5e5e5}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content.scroll-style::-webkit-scrollbar-thumb{background-color:#b7b7b7;border-radius:4px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content.scroll-style::-webkit-scrollbar-thumb:hover{background-color:#a1a1a1}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content.scroll-style::-webkit-scrollbar-thumb:active{background-color:#a1a1a1}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content.scroll-style::-webkit-scrollbar-track{-webkit-box-shadow:0 0 0 #808080 inset}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content.scroll-style-border-radius::-webkit-scrollbar{border-bottom-right-radius:4px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h1,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h2,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h3,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h4,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h5,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h6{margin:2px 0;font-weight:500;font-size:17px;color:#2185d0;cursor:pointer;line-height:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding:0 12px;border-bottom:none}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h1:hover,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h2:hover,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h3:hover,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h4:hover,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h5:hover,.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h6:hover{color:#483d8b;text-decoration-line:underline}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h2{padding-left:27px;font-size:17px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h3{padding-left:42px;font-size:17px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h4{padding-left:58px;font-size:15px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h5{padding-left:72px;font-size:15px}.v-note-wrapper .v-note-panel .v-note-navigation-wrapper .v-note-navigation-content h6{padding-left:87px;font-size:15px}.v-note-wrapper .v-note-read-model{position:relative;display:none;width:100%;height:100%;background:#fbfbfb;padding:30px 8% 50px 8%;overflow-y:auto;box-sizing:border-box}.v-note-wrapper .v-note-read-model.scroll-style::-webkit-scrollbar{width:6px;background-color:#e5e5e5}.v-note-wrapper .v-note-read-model.scroll-style::-webkit-scrollbar-thumb{background-color:#b7b7b7;border-radius:4px}.v-note-wrapper .v-note-read-model.scroll-style::-webkit-scrollbar-thumb:hover{background-color:#a1a1a1}.v-note-wrapper .v-note-read-model.scroll-style::-webkit-scrollbar-thumb:active{background-color:#a1a1a1}.v-note-wrapper .v-note-read-model.scroll-style::-webkit-scrollbar-track{-webkit-box-shadow:0 0 0 #808080 inset}.v-note-wrapper .v-note-read-model.scroll-style-border-radius::-webkit-scrollbar{border-bottom-right-radius:4px}.v-note-wrapper .v-note-read-model.show{display:block}.v-note-wrapper.shadow{border:none}.v-note-help-wrapper{position:fixed;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,0.7);z-index:1600;transition:all .1s linear 0s}.v-note-help-wrapper.fade-enter-active,.v-note-help-wrapper.fade-leave-active{opacity:1}.v-note-help-wrapper.fade-enter,.v-note-help-wrapper.fade-leave-active{opacity:0}.v-note-help-wrapper .v-note-help-content{position:relative;width:60%;max-width:800px;margin:30px auto;height:90%;min-width:320px;transition:all .1s linear 0s;z-index:3;border:1px solid #f2f6fc}.v-note-help-wrapper .v-note-help-content.shadow{border:none;box-shadow:0 0 5px rgba(0,0,0,0.157),0 0 5px rgba(0,0,0,0.227)}.v-note-help-wrapper .v-note-help-content i{font-size:28px;position:absolute;right:15px;top:8px;color:rgba(0,0,0,0.7);cursor:pointer}.v-note-help-wrapper .v-note-help-content i:hover{color:#000}.v-note-help-wrapper .v-note-help-content .v-note-help-show{width:100%;height:100%;font-size:18px;background:#fbfbfb;overflow-y:auto;padding:2% 6%}.v-note-help-wrapper .v-note-help-content .v-note-help-show.scroll-style::-webkit-scrollbar{width:6px;background-color:#e5e5e5}.v-note-help-wrapper .v-note-help-content .v-note-help-show.scroll-style::-webkit-scrollbar-thumb{background-color:#b7b7b7;border-radius:4px}.v-note-help-wrapper .v-note-help-content .v-note-help-show.scroll-style::-webkit-scrollbar-thumb:hover{background-color:#a1a1a1}.v-note-help-wrapper .v-note-help-content .v-note-help-show.scroll-style::-webkit-scrollbar-thumb:active{background-color:#a1a1a1}.v-note-help-wrapper .v-note-help-content .v-note-help-show.scroll-style::-webkit-scrollbar-track{-webkit-box-shadow:0 0 0 #808080 inset}.v-note-help-wrapper .v-note-help-content .v-note-help-show.scroll-style-border-radius::-webkit-scrollbar{border-bottom-right-radius:4px}.v-note-img-wrapper{position:fixed;display:flex;justify-content:center;align-items:center;left:0;right:0;top:0;bottom:0;background:rgba(0,0,0,0.7);z-index:1600;transition:all .1s linear 0s}.v-note-img-wrapper.fade-enter-active,.v-note-img-wrapper.fade-leave-active{opacity:1}.v-note-img-wrapper.fade-enter,.v-note-img-wrapper.fade-leave-active{opacity:0}.v-note-img-wrapper img{flex:0 0 auto;z-index:3}.v-note-img-wrapper i{font-size:28px;position:absolute;right:15px;top:8px;color:rgba(255,255,255,0.7);cursor:pointer}.v-note-img-wrapper i:hover{color:#fff}",""]),d.exports=h},function(d,h,i){i(235)},function(d,h){},,,,,,,,,function(d,h){},,function(d,h){}])})})(mavonEditor$1);var mavonEditorExports=mavonEditor$1.exports;const mavonEditor_default=getDefaultExportFromCjs(mavonEditorExports),mavonEditor=_mergeNamespaces({__proto__:null,default:mavonEditor_default},[mavonEditorExports]);export{mavonEditor as m};
