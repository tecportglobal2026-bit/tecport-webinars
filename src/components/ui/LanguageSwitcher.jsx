import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { GlobeIcon } from './GlobeIcon'

const LANGUAGES = [
  { code: 'es', label: 'ES' },
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
]

export const LanguageSwitcher = ({ inverted = false }) => {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const current =
    LANGUAGES.find(
      (lang) => i18n.language === lang.code || i18n.language.startsWith(`${lang.code}-`),
    ) ?? LANGUAGES[0]

  const triggerClassName = inverted
    ? 'header-nav-text inline-flex touch-manipulation items-center gap-1 border-0 bg-transparent p-0 uppercase text-white shadow-none ring-0 ring-offset-0 hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/50'
    : 'header-nav-text inline-flex touch-manipulation items-center gap-1 border-0 bg-transparent p-0 uppercase text-slate-600 shadow-none ring-0 ring-offset-0 hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary/40'

  return (
    <div ref={rootRef} className="relative isolate">
      <button
        type="button"
        aria-label={t('language.select')}
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((value) => !value)}
        className={triggerClassName}
      >
        <GlobeIcon className="h-3.5 w-3.5 shrink-0 md:h-4 md:w-4" />
        <span>{current.label}</span>
        <span className="text-[10px] opacity-80" aria-hidden="true">
          ▾
        </span>
      </button>
      {open && (
        <ul
          role="listbox"
          className="absolute right-0 z-50 mt-2 min-w-[5.5rem] border border-slate-200 bg-white py-1 text-slate-600 shadow-lg"
        >
          {LANGUAGES.map((lang) => (
            <li
              key={lang.code}
              role="option"
              aria-selected={current.code === lang.code}
            >
              <button
                type="button"
                className="header-nav-text w-full px-3 py-2 text-left uppercase hover:bg-slate-100"
                onClick={() => {
                  void i18n.changeLanguage(lang.code)
                  setOpen(false)
                }}
              >
                {lang.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
