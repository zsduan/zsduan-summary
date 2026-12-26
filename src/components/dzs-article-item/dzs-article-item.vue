<template>
  <component :is="href ? 'a' : 'article'" :href="href" class="dzs-article-item dzs-article-item-box" :class="['is-' + placement, { 'is-horizontal': horizontal, 'is-video': item.isVideo }]" :style="{ '--el-article-lines': String(lines) }" @click="emit('click', $event, item)">
    <div v-if="$slots.header" class="dzs-article-item__header"><slot name="header" :item="item" /></div>
    <div class="dzs-article-item__text">
      <div v-if="item.title" class="dzs-article-item__title">{{ item.title }}</div>
      <div v-if="item.desc" class="dzs-article-item__desc">{{ item.desc }}</div>
    </div>
    <div v-if="shownImages.length || $slots.image" class="dzs-article-item__media" :class="{ 'is-scroll': scroll && !horizontal && !item.isVideo }">
      <div class="dzs-article-item__images" :style="{ gridTemplateColumns: scroll && !horizontal && !item.isVideo ? undefined : `repeat(${Math.min(3, shownImages.length) || 1}, minmax(0, 1fr))` }">
        <div v-for="(src, index) in shownImages" :key="src + ':' + index + ':' + attempt" class="dzs-article-item__image" :class="{ 'is-error': failed.has(index) }">
          <img v-if="!failed.has(index)" :src="src" :alt="item.title || '文章配图'" loading="lazy" @error="imageError($event, src, index)" @load="emit('image-load', { event: $event, src, index })" />
          <div v-else class="dzs-article-item__image-error" role="img" aria-label="图片加载失败"><slot name="image-error" :src="src" :index="index" :retry="retryImages"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="9" width="34" height="30" rx="3" /><circle cx="17" cy="19" r="3" /><path d="m9 34 11-10 7 7 5-5 8 8M8 7l33 34" /></svg><span>图片加载失败</span></slot></div>
          <div v-if="more && index === shownImages.length - 1" class="dzs-article-item__more">+{{ more }}</div>
          <div v-if="item.isVideo && !failed.has(index)" class="dzs-article-item__play" aria-label="视频封面"><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="currentColor" /><path d="m20 15 14 9-14 9z" fill="#fff" /></svg></div>
        </div>
      </div>
      <slot name="image" :item="item" />
    </div>
    <div v-if="showFooter" class="dzs-article-item__meta"><div><span v-if="item.author" class="dzs-article-item__author">{{ item.author }}</span><time v-if="item.time">{{ item.time }}</time><span v-for="(tag, index) in tags" :key="index" class="dzs-article-item__tag">{{ tag }}</span></div><span class="dzs-article-item__star">Star {{ item.star ?? 0 }}</span></div>
    <div v-if="$slots.footer" class="dzs-article-item__footer"><slot name="footer" :item="item" /></div>
  </component>
</template>
<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import type { DzsArticleImageEvent, DzsArticleInfo, DzsArticleItemExpose, DzsArticleItemProps } from './types'
defineOptions({ name: 'DzsArticleItem' })
const props = withDefaults(defineProps<DzsArticleItemProps>(), { item: () => ({}), placement: 'bottom', num: 6, scroll: false, row: 3, showFooter: true })
const emit = defineEmits<{ (event: 'click', value: MouseEvent, item: DzsArticleInfo): void; (event: 'image-error' | 'image-load', value: DzsArticleImageEvent): void }>()
const horizontal = computed(() => ['left', 'right'].includes(props.placement))
const images = computed(() => (Array.isArray(props.item.img) ? props.item.img : props.item.img ? [props.item.img] : []).filter(Boolean))
const shownImages = computed(() => images.value.slice(0, props.item.isVideo || horizontal.value ? 1 : props.scroll ? images.value.length : Math.max(0, Math.floor(props.num))))
const more = computed(() => props.item.isVideo || (props.scroll && !horizontal.value) ? 0 : Math.max(0, images.value.length - shownImages.value.length))
const tags = computed(() => props.item.tag?.slice(0, 2) ?? [])
const lines = computed(() => Math.min(3, Math.max(1, Math.floor(props.row) || 3)))
const href = computed(() => { const value = props.item.href?.trim(); return value && !/^javascript\s*:/i.test(value) ? value : undefined })
const failed = ref(new Set<number>())
const attempt = ref(0)
function retryImages() { failed.value = new Set(); attempt.value++ }
watch(images, retryImages)
function imageError(event: Event, src: string, index: number) { failed.value = new Set([...failed.value, index]); emit('image-error', { event, src, index }) }
defineExpose<DzsArticleItemExpose>({ retryImages })
</script>
