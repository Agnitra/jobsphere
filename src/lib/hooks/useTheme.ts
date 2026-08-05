'use client'

import { useEffect, useState } from 'react'
import type { Theme } from '@/types/theme'

const STORAGE_KEY = 'theme'

const getStoredTheme = (): Theme => {
  if (typeof window === 'undefined') return 'system'

  const stored = localStorage.getItem(STORAGE_KEY) as Theme | null
  return stored || 'system'
}

const applyTheme = (theme: Theme) => {
  const root = document.documentElement
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches
  const resolved = theme === 'system' ? (systemDark ? 'dark' : 'light') : theme

  root.classList.remove('light', 'dark')
  root.classList.add(resolved)
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getStoredTheme)

  // Init theme
  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  // Watch system changes
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)')

    const handler = () => {
      if (theme === 'system') applyTheme('system')
    }

    media.addEventListener('change', handler)
    return () => media.removeEventListener('change', handler)
  }, [theme])

  const updateTheme = (newTheme: Theme) => {
    localStorage.setItem(STORAGE_KEY, newTheme)
    setTheme(newTheme)
  }

  return { theme, setTheme: updateTheme }
}
