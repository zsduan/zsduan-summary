import { computed, nextTick, shallowRef, ref, watch } from 'vue'
import type { Ref } from 'vue'
import type { DzsMentionContext, DzsMentionOption, DzsMultimodalInputProps } from './types'

interface MentionEvents {
  (event: 'mention', context: DzsMentionContext): void
  (event: 'mention-close'): void
  (event: 'mention-select', option: DzsMentionOption): void
}

export function useMentions(
  props: DzsMultimodalInputProps,
  textarea: Ref<HTMLTextAreaElement | undefined>,
  text: Ref<string>,
  update: (value: string) => void,
  emit: MentionEvents,
) {
  const mention = shallowRef<DzsMentionContext>()
  const activeIndex = ref(0)
  const menu = ref<HTMLElement>()
  const options = computed(() => {
    if (!mention.value) return []
    const query = mention.value.keyword.toLowerCase()
    return (props.mentions ?? []).filter(
      (item) => item.label.toLowerCase().includes(query) || item.value.toLowerCase().includes(query),
    )
  })
  watch(options, () => {
    activeIndex.value = 0
  })
  watch(
    () => props.disabled,
    (disabled) => {
      if (disabled) close()
    },
  )

  function close() {
    if (!mention.value) return
    mention.value = undefined
    emit('mention-close')
  }

  function select(context: DzsMentionContext, option: DzsMentionOption) {
    if (mention.value !== context || props.disabled || !textarea.value) return
    const before = text.value.slice(0, context.start)
    const after = text.value.slice(context.end)
    const label = '@' + option.label
    const remaining = (props.maxLength ?? Infinity) - before.length - after.length
    if (label.length > remaining) return
    const insert = label + (label.length < remaining && !/^\s/.test(after) ? ' ' : '')
    close()
    update(before + insert + after)
    emit('mention-select', option)
    void nextTick(() => {
      const caret = before.length + insert.length
      textarea.value?.focus()
      textarea.value?.setSelectionRange(caret, caret)
    })
  }

  function detect(previous: string) {
    const end = textarea.value?.selectionStart ?? text.value.length
    const match = /@([^@\s]*)$/.exec(text.value.slice(0, end))
    if (!match) return close()
    const start = match.index
    // 取消后继续键入同一段普通文本时，不重新打开列表。
    if (mention.value?.start !== start && previous[start] === '@' && match[1]) return close()
    const context: DzsMentionContext = {
      start,
      end,
      keyword: match[1],
      select: (option) => select(context, option),
      close: () => {
        if (mention.value === context) close()
      },
    }
    mention.value = context
    emit('mention', context)
  }

  function keydown(event: KeyboardEvent) {
    if (!mention.value) return false
    const { key } = event
    if (key === 'Escape') {
      event.preventDefault()
      event.stopPropagation()
      close()
      return true
    }
    if (['ArrowLeft', 'ArrowRight', 'Home', 'End', 'Tab'].includes(key) || (key === 'Enter' && event.shiftKey)) {
      close()
      return false
    }
    if (!options.value.length || !menu.value) return false
    if (key === 'Enter') {
      event.preventDefault()
      mention.value.select(options.value[activeIndex.value])
      return true
    }
    if (key !== 'ArrowDown' && key !== 'ArrowUp') return false
    event.preventDefault()
    const count = options.value.length
    activeIndex.value = (activeIndex.value + (key === 'ArrowDown' ? 1 : -1) + count) % count
    menu.value.children[activeIndex.value]?.scrollIntoView?.({ block: 'nearest' })
    return true
  }

  return { mention, options, menu, activeIndex, detect, close, keydown }
}
