import { useState, useCallback } from 'react'

const HTML = document.documentElement

export function useTheme() {
  const [theme, setThemeState] = useState(() => HTML.dataset.theme || 'dark')

  const toggle = useCallback(() => {
    const next = theme === 'dark' ? 'light' : 'dark'
    HTML.dataset.theme = next
    localStorage.setItem('theme', next)
    setThemeState(next)
  }, [theme])

  return { theme, toggle }
}
