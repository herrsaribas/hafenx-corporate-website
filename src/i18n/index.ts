import { createI18n } from 'vue-i18n'
import de from './locales/de.json'
import en from './locales/en.json'
import tr from './locales/tr.json'

function getInitialLocale(): string {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const stored = window.localStorage.getItem('locale')
      if (stored === 'de' || stored === 'en' || stored === 'tr') return stored
    }
  } catch {
    // localStorage erişilemezse (SSR, güvenlik) varsayılan kullan
  }
  return 'de'
}

const i18n = createI18n({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: 'de',
  messages: {
    de,
    en,
    tr
  }
})

export default i18n

