// Internationalization utilities

export const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'es', name: 'Spanish', nativeName: 'Español' },
  { code: 'fr', name: 'French', nativeName: 'Français' },
  { code: 'de', name: 'German', nativeName: 'Deutsch' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語' },
  { code: 'zh', name: 'Chinese', nativeName: '中文' },
]

const STORAGE_KEY = 'app-language'

// Get stored language or default to English
export function getLanguage() {
  if (typeof window === 'undefined') return 'en'
  
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored && LANGUAGES.some(lang => lang.code === stored)) {
    return stored
  }
  
  // Try to detect browser language
  const browserLang = navigator.language?.split('-')[0]
  if (LANGUAGES.some(lang => lang.code === browserLang)) {
    return browserLang
  }
  
  return 'en'
}

// Set language in localStorage
export function setLanguage(languageCode) {
  if (typeof window === 'undefined') return
  
  if (LANGUAGES.some(lang => lang.code === languageCode)) {
    localStorage.setItem(STORAGE_KEY, languageCode)
    document.documentElement.lang = languageCode
  }
}

// Get language name by code
export function getLanguageName(code) {
  const language = LANGUAGES.find(lang => lang.code === code)
  return language ? language.name : code
}

// Get native language name by code
export function getLanguageNativeName(code) {
  const language = LANGUAGES.find(lang => lang.code === code)
  return language ? language.nativeName : code
}

// Format date according to locale
export function formatDate(date, locale = 'en') {
  return new Intl.DateTimeFormat(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

// Format time according to locale
export function formatTime(date, locale = 'en') {
  return new Intl.DateTimeFormat(locale, {
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

// Format number according to locale
export function formatNumber(number, locale = 'en') {
  return new Intl.NumberFormat(locale).format(number)
}

// Format currency according to locale
export function formatCurrency(amount, currency = 'USD', locale = 'en') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
  }).format(amount)
}

// Format relative time
export function formatRelativeTime(date, locale = 'en') {
  const now = new Date()
  const diffInSeconds = Math.floor((now - new Date(date)) / 1000)
  
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  
  if (diffInSeconds < 60) {
    return rtf.format(-diffInSeconds, 'second')
  } else if (diffInSeconds < 3600) {
    return rtf.format(-Math.floor(diffInSeconds / 60), 'minute')
  } else if (diffInSeconds < 86400) {
    return rtf.format(-Math.floor(diffInSeconds / 3600), 'hour')
  } else if (diffInSeconds < 2592000) {
    return rtf.format(-Math.floor(diffInSeconds / 86400), 'day')
  } else if (diffInSeconds < 31536000) {
    return rtf.format(-Math.floor(diffInSeconds / 2592000), 'month')
  } else {
    return rtf.format(-Math.floor(diffInSeconds / 31536000), 'year')
  }
}

// Pluralization helper
export function pluralize(count, singular, plural) {
  return count === 1 ? singular : plural
}

// Get text direction for language
export function getTextDirection(locale = 'en') {
  const rtlLanguages = ['ar', 'he', 'fa', 'ur']
  return rtlLanguages.includes(locale) ? 'rtl' : 'ltr'
}
