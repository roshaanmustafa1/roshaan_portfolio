// Prices are defined in USD (utils/services.ts) and shown in the visitor's currency.
// EDIT RATES HERE. `rate` = how many units of that currency equal 1 USD (approximate).
// `step` rounds the price to a clean number. `factor` lets you price a market
// differently (e.g. 0.6 for PKR to match local budgets). Leave at 1 for plain conversion.
export interface CurrencyConfig {
  code: string
  label: string
  locale: string
  rate: number
  step: number
  factor: number
}

export const currencies: Record<string, CurrencyConfig> = {
  USD: { code: 'USD', label: 'US Dollar', locale: 'en-US', rate: 1, step: 10, factor: 1 },
  PKR: { code: 'PKR', label: 'Pakistani Rupee', locale: 'en-PK', rate: 280, step: 1000, factor: 1 },
  AED: { code: 'AED', label: 'UAE Dirham', locale: 'en-AE', rate: 3.67, step: 50, factor: 1 },
  SAR: { code: 'SAR', label: 'Saudi Riyal', locale: 'en-SA', rate: 3.75, step: 50, factor: 1 },
  GBP: { code: 'GBP', label: 'British Pound', locale: 'en-GB', rate: 0.79, step: 10, factor: 1 },
  EUR: { code: 'EUR', label: 'Euro', locale: 'en-IE', rate: 0.92, step: 10, factor: 1 },
  CAD: { code: 'CAD', label: 'Canadian Dollar', locale: 'en-CA', rate: 1.37, step: 10, factor: 1 },
  AUD: { code: 'AUD', label: 'Australian Dollar', locale: 'en-AU', rate: 1.5, step: 10, factor: 1 },
}

const EUROZONE = ['AT', 'BE', 'CY', 'DE', 'EE', 'ES', 'FI', 'FR', 'GR', 'HR', 'IE', 'IT', 'LT', 'LU', 'LV', 'MT', 'NL', 'PT', 'SI', 'SK']

export const currencyForCountry = (country?: string | null): string => {
  const c = (country || '').toUpperCase()
  if (c === 'PK') return 'PKR'
  if (c === 'AE') return 'AED'
  if (c === 'SA') return 'SAR'
  if (c === 'GB') return 'GBP'
  if (c === 'CA') return 'CAD'
  if (c === 'AU') return 'AUD'
  if (EUROZONE.includes(c)) return 'EUR'
  return 'USD'
}

export const formatPrice = (usd: number, code: string): string => {
  const cfg = currencies[code] || currencies.USD
  const raw = usd * cfg.rate * cfg.factor
  const rounded = Math.max(cfg.step, Math.round(raw / cfg.step) * cfg.step)
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.code,
    maximumFractionDigits: 0,
  }).format(rounded)
}
