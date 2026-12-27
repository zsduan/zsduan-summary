import SparkMD5 from 'spark-md5'

export async function digestChunks({ file, chunkSize }: { file: Blob; chunkSize: number }) {
  const whole = new SparkMD5.ArrayBuffer()
  const chunks: string[] = []
  for (let offset = 0; offset < file.size; offset += chunkSize) {
    const bytes = await file.slice(offset, offset + chunkSize).arrayBuffer()
    whole.append(bytes)
    chunks.push(SparkMD5.ArrayBuffer.hash(bytes))
  }
  return { chunks, md5: whole.end() }
}
