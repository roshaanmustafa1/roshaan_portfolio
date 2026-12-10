import { currencies, currencyForCountry } from '@/utils/currency'

const STORAGE_KEY = 'preferred-currency'

// Shared across components. Starts as USD so server and client HTML match,
// then switches to the visitor's currency after mount.
export const useCurrency = () => {
  const code = useState<string>('currency', () => 'USD')

  const detect = async () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved && currencies[saved]) {
        code.value = saved
        return
      }
    } catch {}

    let country: string | null = null
    try {
      const res = await $fetch<{ country: string | null }>('/api/geo')
      country = res?.country ?? null
    } catch {}

    // Fallback: region from the browser language (e.g. en-PK) 
    if (!country) {
      const lang = navigator.language || ''
      country = lang.split('-')[1] || null
    }
    code.value = currencyForCountry(country)
  }

  const setCurrency = (next: string) => {
    if (!currencies[next]) return
    code.value = next
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {}
  }

  return { code, detect, setCurrency }
}
