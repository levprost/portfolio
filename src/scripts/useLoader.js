import { useState, useEffect } from 'react'

// Keep SWEEP_MS in sync with the animation-duration in Loader.scss
export const SWEEP_MS = 1500
export const FADE_MS = 400

export function useLoader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), SWEEP_MS + FADE_MS)
    return () => clearTimeout(timer)
  }, [])

  return { isLoading }
}
