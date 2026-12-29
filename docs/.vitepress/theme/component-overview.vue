<script setup lang="ts">
import { computed, ref } from 'vue'
import { withBase } from 'vitepress'
import { groups } from '../catalog'
import ComponentPreview from './component-preview.vue'
import FeaturePreview from './feature-preview.vue'

const activeGroup = ref('全部')
const category = ref('全部分类')
const query = ref('')

function normalize(value: string) {
  return value.toLowerCase().replace(/[\s-]/g, '').replace(/\(\)$/, '')
}

const matches = computed(() => {
  const keyword = normalize(query.value)
  return groups.map(({ name, entries }) => ({
    name,
    entries: entries.filter((item) =>
      [item.title, item.api, item.text, item.slug, item.category, item.keywords].some(
        (value) => value && normalize(value).includes(keyword),
      ),
    ),
  }))
})

const tabs = computed(() => [
  { name: '全部', count: matches.value.reduce((total, group) => total + group.entries.length, 0) },
  ...matches.value.map(({ name, entries }) => ({ name, count: entries.length })),
])

const categories = computed(() => {
  const group = groups.find(({ name }) => name === activeGroup.value)
  const names = new Set(group?.entries.flatMap((item) => (item.category ? [item.category] : [])))
  return names.size ? ['全部分类', ...names] : []
})

const sections = computed(() =>
  matches.value
    .filter(({ name }) => activeGroup.value === '全部' || activeGroup.value === name)
    .map(({ name, entries }) => ({
      name,
      entries:
        category.value === '全部分类' ? entries : entries.filter((item) => item.category === category.value),
    }))
    .filter(({ entries }) => entries.length),
)

function selectGroup(name: string) {
  activeGroup.value = name
  category.value = '全部分类'
}

function reset() {
  query.value = ''
  selectGroup('全部')
}
</script>

<template>
  <div class="vp-raw overview">
    <div class="toolbar">
      <div class="filters" role="group" aria-label="功能类型">
        <button
          v-for="{ name, count } in tabs"
          :key="name"
          type="button"
          :aria-pressed="activeGroup === name"
          @click="selectGroup(name)"
        >
          {{ name }} <span>{{ count }}</span>
        </button>
      </div>
      <label class="search">
        <span class="vpi-search" aria-hidden="true" />
        <input
          v-model="query"
          type="search"
          aria-label="搜索组件、工具或指令"
          placeholder="搜索组件、工具或指令"
        />
      </label>
    </div>
    <div v-if="categories.length" class="filters categories" role="group" :aria-label="activeGroup + '分类'">
      <button
        v-for="name in categories"
        :key="name"
        type="button"
        :aria-pressed="category === name"
        @click="category = name"
      >
        {{ name }}
      </button>
    </div>
    <section v-for="group in sections" :key="group.name" :aria-label="group.name">
      <h2 v-if="activeGroup === '全部'" :id="group.name">{{ group.name }}</h2>
      <div class="cards">
        <a v-for="item in group.entries" :key="item.api" class="card" :href="withBase(item.link + '.html')">
          <div class="preview">
            <ComponentPreview v-if="group.name === '组件'" :slug="item.slug" />
            <FeaturePreview v-else :slug="item.slug" :directive="group.name === '指令'" />
          </div>
          <div class="caption">
            <span class="names">
              <strong>{{ item.title }}</strong>
              <span>{{ item.api }}</span>
            </span>
            <span class="vpi-chevron-right" aria-hidden="true" />
          </div>
        </a>
      </div>
    </section>
    <div v-if="!sections.length" class="empty" role="status">
      没有匹配的结果
      <button type="button" @click="reset">查看全部</button>
    </div>
  </div>
</template>

<style scoped>
.overview {
  margin-top: 24px;
  font-size: 14px;
}

.overview :is(input, button) {
  font: inherit;
}

.toolbar,
.filters,
.search,
.caption,
.names {
  display: flex;
  align-items: center;
}

.toolbar {
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
}

.filters {
  flex-shrink: 0;
  gap: 4px;
}

.categories {
  flex-wrap: wrap;
  margin: -8px 0 16px;
  font-size: 13px;
}

.overview section + section {
  margin-top: 36px;
}

.overview h2 {
  margin: 0 0 16px;
  font-size: 20px;
  font-weight: 600;
  line-height: 28px;
}

.filters button {
  padding: 6px 10px;
  border-radius: 6px;
  color: var(--vp-c-text-2);
  font-weight: 500;
}

.filters button span {
  margin-left: 2px;
  font-size: 12px;
}

.filters button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  font-weight: 600;
}

.filters button:hover,
.filters button[aria-pressed='true'],
.card:hover,
.empty button {
  color: var(--vp-c-brand-1);
}

.search {
  width: 244px;
  min-width: 0;
  gap: 8px;
  padding: 5px 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 6px;
  color: var(--vp-c-text-2);
}

.search input {
  flex: 1;
  width: 0;
  min-width: 0;
  color: var(--vp-c-text-1);
  outline: none;
}

.search:focus-within,
.card:hover {
  border-color: var(--vp-c-brand-1);
}

.overview :is(a, button):focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(216px, 1fr));
  gap: 16px;
}

.card {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  transition:
    border-color 0.2s,
    box-shadow 0.2s,
    color 0.2s;
}

.card:hover {
  box-shadow: var(--vp-shadow-2);
}

.preview {
  display: grid;
  place-items: center;
  height: 136px;
  background:
    radial-gradient(circle, var(--vp-c-divider) 0.7px, transparent 1px) center / 14px 14px,
    color-mix(in srgb, var(--vp-c-brand-1) 3%, var(--vp-c-bg));
  border-bottom: 1px solid var(--vp-c-divider);
  pointer-events: none;
}

.caption {
  min-height: 58px;
  justify-content: space-between;
  padding: 8px 16px;
}

.names {
  flex-wrap: wrap;
  align-items: baseline;
  gap: 0 8px;
  line-height: 20px;
}

.names strong {
  font-size: 15px;
}

.names span {
  color: var(--vp-c-text-2);
  font-size: 13px;
}

.vpi-chevron-right {
  flex: none;
  opacity: 0.65;
}

.empty {
  padding: 64px 0;
  text-align: center;
  color: var(--vp-c-text-2);
}

.empty button {
  display: block;
  margin: 8px auto;
}

@media (max-width: 767px) {
  .toolbar {
    flex-direction: column-reverse;
    align-items: stretch;
  }

  .search {
    width: 100%;
  }

  .filters button {
    padding-inline: 4px;
  }

  .cards {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 12px;
  }

  .preview {
    height: 108px;
  }

  .caption {
    padding-inline: 10px;
  }

  .names {
    flex-direction: column;
  }

  .names span {
    font-size: 12px;
    overflow-wrap: anywhere;
  }

  .vpi-chevron-right {
    display: none;
  }
}

@media (max-width: 480px) {
  .toolbar .filters {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
  }

  .toolbar .filters button {
    padding-inline: 0;
  }
}
</style>
