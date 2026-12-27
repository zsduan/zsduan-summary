import { expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { DzsMarkdown } from '../src/components/dzs-markdown'

it('按 Unicode 码点输出，跨分块后仅结束一次', () => {
  vi.useFakeTimers()
  const wrapper = mount(DzsMarkdown, {
    props: {
      aiStream: true,
      typingSpeed: 5,
      streamList: [{ message: '🙂a' }, { message: '字', end: true }],
    },
  })
  try {
    vi.advanceTimersByTime(50)
    expect(wrapper.emitted('update:modelValue')).toEqual([['🙂'], ['🙂a'], ['🙂a字']])
    expect(wrapper.emitted('stream-end')).toEqual([['🙂a字']])
  } finally {
    wrapper.unmount()
    vi.useRealTimers()
  }
})
