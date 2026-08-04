import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import es from './locales/es.json'
import en from './locales/en.json'
import pt from './locales/pt.json'

const STORAGE_KEY = 'tecport-webinars-lng'
const SUPPORTED = new Set(['es', 'en', 'pt'])

function normalizeLanguage(code) {
  if (!code) return undefined
  const base = String(code).split('-')[0]
  return SUPPORTED.has(base) ? base : undefined
}

function readStoredLanguage() {
  if (typeof window === 'undefined') return undefined
  try {
    return normalizeLanguage(localStorage.getItem(STORAGE_KEY))
  } catch {
    return undefined
  }
}

function persistLanguage(lng) {
  if (typeof window === 'undefined') return
  const code = normalizeLanguage(lng)
  if (!code) return
  try {
    localStorage.setItem(STORAGE_KEY, code)
  } catch {
    // private mode / storage blocked
  }
}

const initialLng = readStoredLanguage() ?? 'es'

i18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
    pt: { translation: pt },
  },
  lng: initialLng,
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false,
  },
})

i18n.on('languageChanged', persistLanguage)

export default i18n
