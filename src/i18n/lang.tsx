import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { L, Lang, Project, ProjectText } from '../content/types'
import { ui } from './ui'

const KEY = 'akbope-lang'

type Ctx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: (typeof ui)[Lang]
  /** Pick the current language from a two-language string (falls back to English). */
  tr: (s: L) => string
}

const LangContext = createContext<Ctx | null>(null)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(KEY)
    if (saved === 'en' || saved === 'kk') return saved
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('kk') ? 'kk' : 'en'
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      localStorage.setItem(KEY, l)
    } catch {
      /* ignore */
    }
  }, [])

  const value = useMemo<Ctx>(
    () => ({ lang, setLang, t: ui[lang], tr: (s: L) => (lang === 'kk' && s.kk ? s.kk : s.en) }),
    [lang, setLang],
  )
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const c = useContext(LangContext)
  if (!c) throw new Error('useLang outside LangProvider')
  return c
}

/** Project text in the current language, English filling any gaps. */
export function projectText(p: Project, lang: Lang): ProjectText & { translated: boolean } {
  if (lang === 'kk' && p.kk) return { ...p.en, ...p.kk, translated: true }
  return { ...p.en, translated: lang === 'en' }
}
