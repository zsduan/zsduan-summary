/** Public demo files follow both the root domain and GitHub Pages base path. */
export function demoAsset(file: string): string {
  return `${import.meta.env.BASE_URL}demo/${file}`
}
