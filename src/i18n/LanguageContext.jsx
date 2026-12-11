import { createContext, useContext, useEffect, useState } from 'react'
import { translations } from './translations'

const LanguageContext = createContext(null)

// Reads a nested key like "auth.email" and fills {placeholders}.
function lookup(dict, key, vars) {
  let value = key.split('.').reduce((obj, part) => obj?.[part], dict)
  if (typeof value === 'string' && vars) {
    Object.entries(vars).forEach(([k, v]) => {
      value = value.replaceAll(`{${k}}`, v)
    })
  }
  return value ?? key
}

export function LanguageProvider({ children }) {
  // Only the language choice is saved in localStorage (no passwords or tokens).
  const [lang, setLang] = useState(() => localStorage.getItem('lang') || 'en')

  useEffect(() => {
    localStorage.setItem('lang', lang)
    document.documentElement.lang = lang
  }, [lang])

  const toggleLang = () => setLang((l) => (l === 'en' ? 'bn' : 'en'))
  const t = (key, vars) => lookup(translations[lang], key, vars)

  return <LanguageContext.Provider value={{ lang, toggleLang, t }}>{children}</LanguageContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  return useContext(LanguageContext)
}
