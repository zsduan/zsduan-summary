declare module 'spark-md5' {
  export class ArrayBuffer {
    static hash(data: ArrayBuffer): string
  }
  const SparkMD5: { ArrayBuffer: typeof ArrayBuffer }
  export default SparkMD5
}
