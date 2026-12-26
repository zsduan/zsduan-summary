/**
 * 深拷贝对象图，保留循环引用、原型、符号键和属性描述符。
 * 函数、Promise、WeakMap、WeakSet、File/Blob 按引用保留；不复制 DOM 节点或类私有字段。
 * @param value 需要复制的值。
 * @returns 与原值类型一致的副本。
 * @example const copy = deepClone({ createdAt: new Date(), tags: new Set(['vue']) })
 */
export function deepClone<T>(value: T): T {
  const seen = new WeakMap<object, object>()
  function clone<V>(input: V): V {
    if (input === null || typeof input !== 'object') return input
    if (seen.has(input)) return seen.get(input) as V
    if (input instanceof WeakMap || input instanceof WeakSet || input instanceof Promise ||
      (typeof Blob !== 'undefined' && input instanceof Blob) ||
      (typeof Node !== 'undefined' && input instanceof Node)) return input

    let output: object
    if (input instanceof Date) output = new Date(input.getTime())
    else if (input instanceof RegExp) {
      const regex = new RegExp(input.source, input.flags)
      regex.lastIndex = input.lastIndex
      output = regex
    } else if (input instanceof Map) output = new Map<unknown, unknown>()
    else if (input instanceof Set) output = new Set<unknown>()
    else if (input instanceof ArrayBuffer) output = input.slice(0)
    else if (ArrayBuffer.isView(input)) {
      const buffer = clone(input.buffer)
      output = input instanceof DataView
        ? new DataView(buffer, input.byteOffset, input.byteLength)
        : new (input.constructor as new (buffer: ArrayBufferLike, offset: number, length: number) => object)(
          buffer, input.byteOffset, input.byteLength / (input as unknown as { BYTES_PER_ELEMENT: number }).BYTES_PER_ELEMENT,
        )
    } else if (Array.isArray(input)) output = []
    else output = Object.create(Object.getPrototypeOf(input)) as object

    seen.set(input, output)
    if (input instanceof Map && output instanceof Map) {
      for (const [key, item] of input) output.set(clone(key), clone(item))
    } else if (input instanceof Set && output instanceof Set) {
      for (const item of input) output.add(clone(item))
    }
    for (const key of Reflect.ownKeys(input)) {
      const descriptor = Object.getOwnPropertyDescriptor(input, key)!
      if ('value' in descriptor) descriptor.value = clone(descriptor.value)
      Object.defineProperty(output, key, descriptor)
    }
    return output as V
  }
  return clone(value)
}
