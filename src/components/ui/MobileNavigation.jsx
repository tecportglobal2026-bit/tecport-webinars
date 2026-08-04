import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { LanguageSwitcher } from './LanguageSwitcher'

export const MobileNavigation = ({
  sections = [],
  isOpen,
  onClose,
  onRegister,
  showLanguageSwitcher = true,
  topClassName = 'top-14',
  maxHeightClassName = 'max-h-[calc(100dvh-3.5rem)]',
}) => {
  const { t } = useTranslation()

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleRegister = () => {
    onClose()
    onRegister?.()
  }

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] lg:hidden"
        aria-label={t('nav.closeMenu')}
        onClick={onClose}
      />
      <nav id="mobile-nav-panel" className="fixed inset-0 z-50 lg:hidden" aria-label={t('nav.menu')}>
        <button
          type="button"
          className="absolute right-6 top-20 text-2xl leading-none text-white/95"
          aria-label={t('nav.closeMenu')}
          onClick={onClose}
        >
          ×
        </button>
        <div className="flex min-h-full items-start justify-center px-4 pb-6 pt-24">
          <div className="w-full max-w-sm rounded-xl bg-white px-5 py-4 shadow-2xl">
            <ul className="space-y-1">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="block py-2.5 text-[13px] font-medium uppercase tracking-[0.08em] text-slate-600 transition-colors hover:text-brand-primary"
                    onClick={onClose}
                  >
                    {t(section.key)}
                  </a>
                </li>
              ))}
              {showLanguageSwitcher ? (
                <li className="border-t border-slate-100 pt-3">
                  <p className="mb-2 text-[11px] font-medium uppercase tracking-[0.12em] text-slate-500">
                    {t('language.select')}
                  </p>
                  <LanguageSwitcher />
                </li>
              ) : null}
              {onRegister ? (
                <li className="pt-2">
                  <button
                    type="button"
                    className="btn-primary w-full py-2.5 text-[13px] font-medium uppercase tracking-[0.08em]"
                    onClick={handleRegister}
                  >
                    {t('hero.cta')}
                  </button>
                </li>
              ) : null}
            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}
