import { useState, useEffect, useCallback } from 'react'
import { getCurrentLang, setLang as i18nSetLang, t as i18nT } from '../i18n'

export function useLang() {
  const [lang, setLangState] = useState(getCurrentLang)

  useEffect(() => {
    const handler = (e) => setLangState(e.detail)
    window.addEventListener('langchange', handler)
    return () => window.removeEventListener('langchange', handler)
  }, [])

  const setLang = useCallback((next) => i18nSetLang(next), [])

  // Recreated on every lang change so callers that use t() re-render with fresh strings
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const t = useCallback((key) => i18nT(key), [lang])

  return { lang, setLang, t }
}
