declare module 'spark-md5' {
  export class ArrayBuffer {
    static hash(data: globalThis.ArrayBuffer): string
    append(data: globalThis.ArrayBuffer): this
    end(): string
  }
  const SparkMD5: { ArrayBuffer: typeof ArrayBuffer }
  export default SparkMD5
}
