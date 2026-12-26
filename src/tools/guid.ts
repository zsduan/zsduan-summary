/** Generate a 32-digit GUID using the original date/time based algorithm. */
export function guid(): string {
  const now = new Date()
  const pad = (value: number): string => String(value).padStart(2, '0')
  const date = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}`
  const time = `${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}${pad(Math.floor(now.getMilliseconds() / 10))}`

  const toHex = (value: string): string => Number.parseInt(value, 10).toString(16)
  let value = Array.from({ length: 9 }, () => Math.floor(Math.random() * 16).toString(16)).join('')
  value += toHex(date) + toHex(time)

  while (value.length < 32) value += Math.floor(Math.random() * 16).toString(16)

  return `${value.slice(0, 8)}-${value.slice(8, 12)}-${value.slice(12, 16)}-${value.slice(16, 20)}-${value.slice(20, 32)}`
}

export default guid
