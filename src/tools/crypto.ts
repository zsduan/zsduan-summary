import * as CryptoJS from 'crypto-js'

const DEFAULT_KEY = 'JXU5NkM2JXU1NkUyJXU4RkQwJXU4NDI1JXU2NTcwJXU1QjU3JXU1MzE2JXU1MjA2JXU2NzkwJXU1RTczJXU1M0Yw'
type CryptoInput = string | { word: string | Record<string, unknown>; key?: string; success?: (result: string) => void; fail?: (error: Error) => void }
type DecryptInput = string | { word: string; key?: string; type?: 'string' | 'object'; success?: (result: unknown) => void; fail?: (error: Error) => void }

function fail(options: { fail?: (error: Error) => void }, message: string): never {
  const error = new Error(message)
  options.fail?.(error)
  throw error
}

/** 保持旧项目兼容的 AES-ECB/PKCS7 加密格式。 */
export function ACEencrypt(input: CryptoInput): string {
  const options = typeof input === 'string' ? { word: input } : input
  if (options.word === undefined || options.word === '') return fail(options, '需要加密的文字必填')
  const word = typeof options.word === 'string' ? options.word : JSON.stringify(options.word)
  const key = CryptoJS.enc.Utf8.parse(options.key || DEFAULT_KEY)
  const text = CryptoJS.enc.Utf8.parse(word)
  const encrypted = CryptoJS.AES.encrypt(text, key, { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 }).toString()
  options.success?.(encrypted)
  return encrypted
}

/** 解密 ACEencrypt 生成的 AES-ECB/PKCS7 字符串。 */
export function ACEdecrypt(input: DecryptInput): string | unknown {
  const options = typeof input === 'string' ? { word: input } : input
  if (!options.word) return fail(options, '需要解密的文字必填')
  try {
    const key = CryptoJS.enc.Utf8.parse(options.key || DEFAULT_KEY)
    const bytes = CryptoJS.AES.decrypt(options.word, key, { mode: CryptoJS.mode.ECB, padding: CryptoJS.pad.Pkcs7 })
    const plain = CryptoJS.enc.Utf8.stringify(bytes)
    const result = options.type === 'object' ? JSON.parse(plain) as unknown : plain
    options.success?.(result)
    return result
  } catch (error) { return fail(options, error instanceof Error ? error.message : '解密失败') }
}

/** 返回文本或 JSON 序列化对象的 MD5 十六进制摘要。 */
export function MD5(input: string | { word: string | Record<string, unknown>; success?: (result: string) => void; fail?: (error: Error) => void }): string {
  const options = typeof input === 'string' ? { word: input } : input
  if (options.word === undefined || options.word === '') return fail(options, '需要计算摘要的文字必填')
  const word = typeof options.word === 'string' ? options.word : JSON.stringify(options.word)
  const result = CryptoJS.MD5(word).toString()
  options.success?.(result)
  return result
}
