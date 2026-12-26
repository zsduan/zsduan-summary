declare module '*.css' {}
declare module 'mammoth/mammoth.browser' {
  interface Image { contentType: string; read(encoding: 'base64'): Promise<string> }
  interface Mammoth {
    convertToHtml(input: { arrayBuffer: ArrayBuffer }, options?: { convertImage?: unknown }): Promise<{ value: string; messages: unknown[] }>
    images: { imgElement(convert: (image: Image) => Promise<{ src: string }>): unknown }
  }
  const mammoth: Mammoth
  export default mammoth
}
