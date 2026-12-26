import { afterEach, describe, expect, it, vi } from 'vitest'
import { debounce, throttle, deepClone, generateTheme, setTheme, hexToRgb, rgbToHex, mix } from '../src/tools'

afterEach(() => { vi.useRealTimers(); document.documentElement.removeAttribute('style') })

describe('debounce / throttle', () => {
  it('合并参数，保留 this，支持 flush / cancel / pending', () => {
    vi.useFakeTimers()
    const fn = vi.fn(function (this: { base: number }, value: number) { return this.base + value })
    const run = debounce(fn, 100)
    run.call({ base: 2 }, 1)
    run.call({ base: 5 }, 3)
    expect(run.pending()).toBe(true)
    expect(run.flush()).toBe(8)
    vi.advanceTimersByTime(200)
    expect(fn).toHaveBeenCalledTimes(1)
    run.call({ base: 0 }, 9)
    run.cancel()
    vi.advanceTimersByTime(200)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(run.pending()).toBe(false)
  })
  it('leading 单次调用不会再 trailing；连续调用保留末次', () => {
    vi.useFakeTimers()
    const fn = vi.fn((value: number) => value)
    const run = debounce(fn, 100, { leading: true })
    expect(run(1)).toBe(1)
    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledTimes(1)
    run(2)
    vi.advanceTimersByTime(20)
    run(3)
    vi.advanceTimersByTime(100)
    expect(fn.mock.calls.map(args => args[0])).toEqual([1, 2, 3])
  })
  it('连续输入也会在 maxWait 执行', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const run = debounce(fn, 100, { maxWait: 250 })
    for (let i = 0; i < 4; i++) { run(); vi.advanceTimersByTime(60) }
    expect(fn).not.toHaveBeenCalled()
    vi.advanceTimersByTime(10)
    expect(fn).toHaveBeenCalledTimes(1)
  })
  it('禁用 trailing；节流默认首尾执行且使用最后参数', () => {
    vi.useFakeTimers()
    const onlyLead = vi.fn()
    const debounced = debounce(onlyLead, 100, { leading: true, trailing: false })
    debounced(); debounced()
    vi.advanceTimersByTime(100)
    expect(onlyLead).toHaveBeenCalledTimes(1)
    const fn = vi.fn((value: number) => value)
    const run = throttle(fn, 100)
    run(1)
    vi.advanceTimersByTime(30)
    run(2)
    vi.advanceTimersByTime(30)
    run(3)
    vi.advanceTimersByTime(40)
    expect(fn.mock.calls.map(args => args[0])).toEqual([1, 3])
    const off = vi.fn()
    throttle(off, 10, { leading: false, trailing: false })()
    vi.advanceTimersByTime(100)
    expect(off).not.toHaveBeenCalled()
  })
  it('节流支持只在尾部执行', () => {
    vi.useFakeTimers()
    const fn = vi.fn()
    const run = throttle(fn, 100, { leading: false })
    run('a'); run('b')
    expect(fn).not.toHaveBeenCalled()
    vi.advanceTimersByTime(100)
    expect(fn).toHaveBeenCalledTimes(1)
    expect(fn).toHaveBeenCalledWith('b')
  })
})

describe('deepClone', () => {
  it('循环引用、Map 键、Set、Date、RegExp 和共享引用保持对象图关系', () => {
    const key = { id: 1 }
    const source = { key, date: new Date(), regex: /vue/gi, map: new Map([[key, key]]), set: new Set([key]), self: null as unknown }
    source.self = source
    source.regex.lastIndex = 2
    const copy = deepClone(source)
    expect(copy).not.toBe(source)
    expect(copy.self).toBe(copy)
    expect(copy.map.get(copy.key)).toBe(copy.key)
    expect(copy.set.has(copy.key)).toBe(true)
    expect(copy.date.getTime()).toBe(source.date.getTime())
    expect(copy.date).not.toBe(source.date)
    expect(copy.regex.lastIndex).toBe(2)
  })
  it('保留符号键、不可枚举属性、稀疏数组及二进制视图', () => {
    const symbol = Symbol('key')
    const source = Object.defineProperty({ [symbol]: { nested: true } }, 'hidden', { value: { id: 2 }, enumerable: false })
    const copy = deepClone(source)
    expect(copy[symbol]).toEqual({ nested: true })
    expect(copy[symbol]).not.toBe(source[symbol])
    expect(Object.getOwnPropertyDescriptor(copy, 'hidden')?.enumerable).toBe(false)
    const sparse = new Array<number>(5); sparse[2] = 3
    expect(deepClone(sparse)).toEqual(sparse)
    const buffer = new ArrayBuffer(8)
    const views = { buffer, typed: new Uint8Array(buffer, 2, 3), view: new DataView(buffer, 1) }
    const cloned = deepClone(views)
    expect(cloned.typed.buffer).toBe(cloned.buffer)
    expect(cloned.view.buffer).toBe(cloned.buffer)
    expect(cloned.buffer).not.toBe(buffer)
  })
})

describe('color', () => {
  it('生成 Element Plus 的准确色阶', () => {
    expect(generateTheme('#409eff')).toEqual({
      '--el-color-primary': '#409eff', '--el-color-primary-light-3': '#79bbff',
      '--el-color-primary-light-5': '#a0cfff', '--el-color-primary-light-7': '#c6e2ff',
      '--el-color-primary-light-8': '#d9ecff', '--el-color-primary-light-9': '#ecf5ff',
      '--el-color-primary-dark-2': '#337ecc',
    })
    expect(hexToRgb('#abc')).toEqual({ r: 170, g: 187, b: 204 })
    expect(rgbToHex({ r: 256, g: -1, b: 127.5 })).toBe('#ff0080')
    expect(mix('#000', '#fff', 0.5)).toBe('#808080')
    expect(() => hexToRgb('red')).toThrow(TypeError)
    expect(() => mix('#000', '#fff', 2)).toThrow(RangeError)
  })
  it('更新全部变量，支持局部目标和前缀', () => {
    setTheme('#ff6b6b')
    expect(document.documentElement.style.getPropertyValue('--el-color-primary-light-9')).toBe('#fff0f0')
    const target = document.createElement('div')
    setTheme('#000', { target, prefix: '--custom-' })
    expect(target.style.getPropertyValue('--custom-color-primary')).toBe('#000000')
  })
})
