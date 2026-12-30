<script setup lang="ts">
import { withBase } from 'vitepress'

defineProps<{ slug: string }>()
</script>

<template>
  <svg viewBox="0 0 200 100" aria-hidden="true" focusable="false">
    <g v-if="slug === 'dzs-button'" text-anchor="middle">
      <rect x="9" y="34" width="68" height="32" rx="5" fill="currentColor" />
      <text x="43" y="55" fill="white">主要按钮</text>
      <rect class="panel" x="85" y="34" width="68" height="32" rx="5" />
      <text x="119" y="55">默认按钮</text>
      <circle cx="177" cy="50" r="16" class="tint" stroke="currentColor" />
      <path class="icon" d="M171 50h12m-6-6v12" />
    </g>

    <g v-else-if="slug === 'dzs-markdown'">
      <rect class="panel" x="15" y="9" width="170" height="82" rx="6" />
      <text x="29" y="34" font-size="16" font-weight="600"><tspan fill="currentColor"># </tspan>Markdown</text>
      <path class="lines" d="M31 46h135M31 57h92" />
      <rect class="tint" x="29" y="67" width="140" height="14" rx="3" />
      <path class="icon" d="m39 71-3 3 3 3m10-6 3 3-3 3m-4-7-2 8" />
      <path class="lines" d="M62 74h72" />
    </g>

    <g v-else-if="slug === 'dzs-editor'">
      <rect class="panel" x="15" y="9" width="170" height="82" rx="6" />
      <path class="divider" d="M15 37h170M94 15v16" />
      <rect class="tint" x="23" y="13" width="20" height="20" rx="3" />
      <text x="28" y="28" font-size="14" fill="currentColor" font-weight="bold">B</text>
      <text x="53" y="28" font-size="14" font-style="italic">I</text>
      <text x="72" y="28" text-decoration="underline">U</text>
      <path class="icon" stroke="var(--vp-c-text-2)" d="M106 19h13m-13 4h8m-8 4h13m10-8h13m-10 4h7m-10 4h13" />
      <text x="157" y="26">···</text>
      <text x="27" y="60" font-size="14" font-weight="600">编辑正文</text>
      <path class="icon" d="M87 47v15" />
      <path class="lines" d="M29 74h126" />
    </g>

    <g v-else-if="slug === 'dzs-upload-img'">
      <image :href="withBase('/demo/tool-image.svg')" x="20" y="13" width="74" height="74" preserveAspectRatio="xMidYMid slice" />
      <rect x="106" y="13" width="74" height="74" rx="6" class="tint" stroke="currentColor" stroke-dasharray="4 3" />
      <path class="icon" d="M132 50h22m-11-11v22" />
    </g>

    <g v-else-if="slug === 'dzs-upload-file'">
      <rect class="panel" x="14" y="10" width="172" height="80" rx="6" stroke-dasharray="4 3" />
      <path fill="currentColor" d="M94 54h-7a10 10 0 0 1-1-20 14 14 0 0 1 27-1 11 11 0 0 1 0 21h-7V44h5l-11-11-11 11h5z" />
      <text x="100" y="74" text-anchor="middle">点击或拖拽文件至此</text>
    </g>

    <g v-else-if="slug === 'dzs-header-button'">
      <rect class="panel" x="5" y="24" width="190" height="52" rx="6" />
      <rect x="14" y="36" width="55" height="28" rx="4" fill="currentColor" />
      <path class="icon" stroke="white" d="M22 50h10m-5-5v10" />
      <text x="37" y="54" fill="white">新增</text>
      <rect class="panel" x="76" y="36" width="46" height="28" rx="4" />
      <text x="87" y="54">导入</text>
      <rect class="panel" x="129" y="36" width="57" height="28" rx="4" />
      <text x="138" y="54">导出</text>
      <path class="icon" stroke="var(--vp-c-text-2)" d="m168 48 4 4 4-4" />
    </g>

    <g v-else-if="slug === 'dzs-dialog'">
      <rect class="panel" x="19" y="6" width="162" height="88" rx="6" />
      <text x="31" y="27" font-weight="600">操作确认</text>
      <path class="icon" stroke="var(--vp-c-text-2)" d="m161 18 8 8m0-8-8 8" />
      <text x="31" y="49" class="muted">确定保存当前更改吗？</text>
      <rect class="panel" x="81" y="62" width="40" height="22" rx="3" />
      <text x="89" y="77">取消</text>
      <rect x="128" y="62" width="40" height="22" rx="3" fill="currentColor" />
      <text x="136" y="77" fill="white">确定</text>
    </g>

    <g v-else-if="slug === 'dzs-form'">
      <text x="15" y="35">姓名</text>
      <text x="15" y="74">角色</text>
      <rect class="panel" x="50" y="16" width="136" height="29" rx="4" />
      <rect class="panel" x="50" y="55" width="136" height="29" rx="4" />
      <text x="61" y="35" class="muted">请输入姓名</text>
      <text x="61" y="74" class="muted">请选择角色</text>
      <path class="icon" d="m164 67 5 5 5-5" />
    </g>

    <g v-else-if="slug === 'dzs-table'" text-anchor="middle">
      <rect class="panel" x="10" y="8" width="180" height="84" rx="5" />
      <path class="tint" d="M11 14q0-5 5-5h168q5 0 5 5v21H11z" />
      <path class="divider" d="M10 36h180M10 64h180M70 8v84M130 8v84" />
      <text x="40" y="26">姓名</text><text x="100" y="26">部门</text><text x="160" y="26">状态</text>
      <text x="40" y="54">林夏</text><text x="100" y="54">研发部</text>
      <text x="40" y="82">陈晨</text><text x="100" y="82">设计部</text>
      <rect x="141" y="40" width="38" height="20" rx="4" fill="var(--el-color-success-light-9)" />
      <text x="160" y="54" fill="var(--el-color-success)">在职</text>
      <rect x="141" y="68" width="38" height="20" rx="4" fill="var(--el-color-warning-light-9)" />
      <text x="160" y="82" fill="var(--el-color-warning)">休假</text>
    </g>

    <g v-else-if="slug === 'dzs-article-item'">
      <rect class="panel" x="7" y="12" width="186" height="76" rx="6" />
      <image :href="withBase('/demo/tool-image.svg')" x="17" y="22" width="69" height="56" preserveAspectRatio="xMidYMid slice" />
      <text x="97" y="37" font-weight="600">组件设计手记</text>
      <path class="lines" d="M99 50h80m-80 11h62" />
      <path class="icon" d="M99 73h26" />
    </g>

    <g v-else-if="slug === 'dzs-backtop'">
      <rect class="panel" x="28" y="11" width="137" height="78" rx="6" />
      <path class="lines" d="M44 27h56M44 40h101M44 53h83M44 66h68" />
      <circle class="panel" cx="154" cy="66" r="22" />
      <path fill="currentColor" d="m154 57 10 15h-20z" />
    </g>

    <g v-else-if="slug === 'dzs-identifying-code-canvans'">
      <rect class="tint" x="30" y="24" width="140" height="52" rx="4" />
      <g font-size="30" font-family="monospace" font-weight="bold">
        <text transform="translate(50 64) rotate(-12)" fill="currentColor">7</text>
        <text transform="translate(76 59) rotate(9)" fill="var(--el-color-success)">K</text>
        <text transform="translate(103 63) rotate(-8)" fill="var(--el-color-warning)">3</text>
        <text transform="translate(130 59) rotate(14)" fill="currentColor">P</text>
      </g>
      <path class="icon" opacity=".45" d="M35 42q54 44 130-4M44 67l107-37m-94 2 88 32" />
    </g>

    <g v-else-if="slug === 'dzs-ip-input'" text-anchor="middle">
      <rect class="panel" x="8" y="32" width="184" height="36" rx="5" />
      <text x="100" y="55" font-size="14" font-family="monospace" xml:space="preserve">192 . 168 . 0 . 1</text>
      <path class="icon" d="M177 41v18" />
    </g>

    <g v-else-if="slug === 'dzs-verification-code-input'" text-anchor="middle">
      <g v-for="(digit, i) in ['0', '8', '6', '']" :key="i" :transform="`translate(${19 + i * 42} 29)`">
        <rect width="34" height="42" rx="7" :class="digit ? 'panel' : 'tint'" stroke="currentColor" />
        <text v-if="digit" x="17" y="27" font-size="18" font-weight="500">{{ digit }}</text>
        <path v-else class="icon" d="M17 12v18" />
      </g>
    </g>

    <g v-else-if="slug === 'dzs-notice-bar'">
      <rect x="4" y="32" width="192" height="36" rx="5" fill="var(--el-color-warning-light-9)" />
      <g color="var(--el-color-warning)">
        <path class="icon" d="M15 47h4l6-5v16l-6-5h-4zM29 46q4 4 0 8M177 46l8 8m-8 0 8-8" />
        <text x="44" y="54" fill="currentColor">新版本已发布</text>
      </g>
    </g>

    <g v-else-if="slug === 'dzs-pull-to-refresh'">
      <path class="icon" d="M75 28a8 8 0 1 1-2-6m-6 0h6v-6" />
      <text x="85" y="31" class="muted">下拉刷新</text>
      <rect class="panel" x="22" y="43" width="156" height="42" rx="6" />
      <circle class="tint" cx="45" cy="64" r="12" />
      <path class="lines" d="M70 59h58M70 70h92" />
    </g>

    <g v-else-if="slug === 'dzs-license-plate-keyboard'" text-anchor="middle">
      <g v-for="(char, i) in '渝AD2305'" :key="i" :transform="`translate(${9 + 26 * i + (i > 1 ? 6 : 0)} 32)`">
        <rect width="21" height="36" rx="3" class="panel" />
        <text x="10.5" y="23" font-size="14" font-weight="600" fill="currentColor">{{ char }}</text>
      </g>
      <circle cx="61" cy="50" r="2" fill="currentColor" />
    </g>

    <g v-else-if="slug === 'dzs-qr-code'">
      <rect class="panel" x="55" y="5" width="90" height="90" rx="6" />
      <g v-for="pos in ['65 15', '107 15', '65 57']" :key="pos" :transform="`translate(${pos})`">
        <rect x="2" y="2" width="24" height="24" rx="2" fill="none" stroke="currentColor" stroke-width="4" />
        <rect x="9" y="9" width="10" height="10" rx="1" fill="currentColor" />
      </g>
      <path fill="none" stroke="var(--vp-c-text-1)" stroke-width="6" d="M100 15v14m0 5v18H84m-7-2H65m35 8v14m0 6v7m7-35h12v13h-9v12h12v7h13m-7-32h7m-4 7v13" />
    </g>

    <g v-else-if="slug === 'dzs-slide-verification'">
      <rect x="12" y="33" width="176" height="34" rx="5" class="tint" />
      <rect x="12" y="33" width="38" height="34" rx="5" fill="currentColor" />
      <path class="icon" stroke="white" d="m25 45 5 5-5 5m7-10 5 5-5 5" />
      <text x="119" y="54" text-anchor="middle" class="muted">向右滑动验证</text>
    </g>

    <g v-else-if="slug === 'dzs-multimodal-input'">
      <rect class="panel" x="10" y="10" width="180" height="80" rx="14" />
      <text x="24" y="34" class="muted">输入消息，@ 选择功能</text>
      <circle class="panel" cx="32" cy="67" r="12" />
      <path class="icon" d="M26 67h12m-6-6v12" />
      <rect class="panel" x="50" y="55" width="54" height="24" rx="12" />
      <text x="59" y="71">通用</text>
      <path class="icon" d="m88 65 4 4 4-4" />
      <rect class="panel" x="110" y="55" width="36" height="24" rx="12" />
      <path class="icon" d="M122 72v-3m4 3v-6m4 6v-9" />
      <path class="icon" stroke="var(--vp-c-gray-1)" d="M134 72V60" />
      <circle cx="164" cy="67" r="13" fill="currentColor" />
      <path class="icon" stroke="white" d="M164 73V61m-5 5 5-5 5 5" />
    </g>

    <g v-else-if="slug === 'dzs-progress'">
      <g fill="none" stroke-width="7" stroke-linecap="round">
        <path d="M12 38h96M12 62h96" stroke="var(--vp-c-divider)" />
        <path d="M12 38h60" stroke="currentColor" />
        <path d="M12 62h82" stroke="var(--el-color-success)" />
        <circle cx="158" cy="50" r="27" stroke="var(--vp-c-divider)" />
        <path d="M158 23a27 27 0 1 1-27 27" stroke="currentColor" />
      </g>
      <text x="158" y="54" text-anchor="middle">75%</text>
    </g>

    <text v-else x="100" y="55" text-anchor="middle" fill="currentColor">&lt;{{ slug }} /&gt;</text>
  </svg>
</template>

<style scoped>
svg {
  width: min(90%, 210px);
  font-size: 12px;
  color: var(--vp-c-brand-1);
  fill: var(--vp-c-text-1);
  user-select: none;
}

.panel {
  fill: var(--vp-c-bg-elv);
  stroke: var(--vp-c-gray-1);
}

.tint { fill: var(--vp-c-brand-soft); }
.muted { fill: var(--vp-c-text-2); }
.divider { stroke: var(--vp-c-divider); }
.lines { stroke: var(--vp-c-gray-1); stroke-width: 4; stroke-linecap: round; }
.icon { fill: none; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.icon:not([stroke]) { stroke: currentColor; }
</style>
