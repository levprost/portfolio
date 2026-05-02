import en from './en.js'
import fr from './fr.js'
import ru from './ru.js'

const LOCALES = { en, fr, ru }
const SUPPORTED = Object.keys(LOCALES)
const HTML = document.documentElement

function detect() {
  const tag = (navigator.language || '').toLowerCase()
  if (tag.startsWith('fr')) return 'fr'
  if (tag.startsWith('ru')) return 'ru'
  if (tag.startsWith('en')) return 'en'
  return 'fr'
}

let current = detect()

function applyLang(lang) {
  current = lang
  HTML.lang = lang
  window.dispatchEvent(new CustomEvent('langchange', { detail: lang }))
}

applyLang(current)

export function getCurrentLang() {
  return current
}

export function setLang(lang) {
  if (!SUPPORTED.includes(lang)) return
  applyLang(lang)
}

// t('hero.greeting') → string, falls back to key if missing
export function t(key) {
  const parts = key.split('.')
  let value = LOCALES[current]
  for (const part of parts) {
    value = value?.[part]
    if (value === undefined) break
  }
  return value ?? key
}
