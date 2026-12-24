import { BRAND } from '../data/content'
import { useTheme } from '../lib/theme'

const lightLogo = (path: string) => path
/** /assets/solutions/aquaguard.webp → /assets/solutions/dark/aquaguard.webp */
const darkLogo = (path: string) => path.replace('/solutions/', '/solutions/dark/')

/** Logo variants for the theme in effect. */
export function useBrandAssets() {
  const dark = useTheme() === 'dark'
  return {
    wordmark: dark ? BRAND.wordmarkDark : BRAND.wordmark,
    symbol: dark ? BRAND.symbolDark : BRAND.symbol,
    solutionLogo: dark ? darkLogo : lightLogo,
  }
}
