import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import tecportLogo from '../../assets/tecport-logo.png'
import { HEADER_MOBILE_NAV_MAX_H, HEADER_MOBILE_NAV_TOP } from '../../constants/headerLayout'
import { LanguageSwitcher } from '../ui/LanguageSwitcher'
import { MobileNavigation } from '../ui/MobileNavigation'

const navLinkClass = 'text-slate-600 transition-colors hover:text-brand-primary'

/**
 * Cabecera global. Sin `onOpenRegistration` no se muestra REGÍSTRATE (p. ej. webinar con CTA en el hero).
 */
export const Header = ({
  sections = [],
  onOpenRegistration,
  showLanguageSwitcher = true,
  desktopNavAriaLabelKey = 'nav.menu',
  headerLabel,
  transparentUntilScroll = false,
  backLinkTo,
  backLinkLabelKey,
}) => {
  const { t } = useTranslation()
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  const hasSectionNav = sections.length > 0
  const showRegister = typeof onOpenRegistration === 'function'
  const showBackLink = Boolean(backLinkTo && backLinkLabelKey)
  const useOverlayHeader = transparentUntilScroll && !hasScrolled

  useEffect(() => {
    if (!transparentUntilScroll) return
    // Prevent automatic scroll restoration on page reloads which can
    // cause the header to switch to the light background immediately.
    const prevScrollRestoration = 'scrollRestoration' in history ? history.scrollRestoration : undefined
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

    const handleScroll = () => {
      setHasScrolled(window.scrollY > 12)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if ('scrollRestoration' in history && prevScrollRestoration !== undefined) {
        history.scrollRestoration = prevScrollRestoration
      }
    }
  }, [transparentUntilScroll])

  const headerSurfaceClass = transparentUntilScroll
    ? useOverlayHeader
      ? 'border-transparent bg-transparent'
      : 'border-slate-200 bg-white'
    : 'border-slate-200 bg-white'

  const textToneClass = useOverlayHeader ? 'text-white' : 'text-brand-primary'
  const desktopSideBorderClass =
    showLanguageSwitcher || showRegister
      ? useOverlayHeader
        ? 'lg:border-l lg:border-white/30 lg:pl-6 xl:gap-5 xl:pl-10'
        : 'lg:border-l lg:border-slate-200 lg:pl-6 xl:gap-5 xl:pl-10'
      : ''
  const mobileMenuToneClass = useOverlayHeader ? 'text-white' : 'text-brand-primary'

  return (
    <header className={`fixed left-0 right-0 top-0 z-30 border-b transition-colors duration-300 ${headerSurfaceClass}`}>
      <div className="container flex max-w-6xl items-center gap-3 py-3 sm:gap-4 md:py-4 lg:py-5">
        <div className="flex min-w-0 shrink-0 items-center gap-3 sm:gap-4 md:gap-6">
          <Link to="/" aria-label={t('hub.backToHub')}>
            <img
              src={tecportLogo}
              alt="Tecport"
              className="h-9 w-auto shrink-0 object-contain object-left sm:h-10 md:h-11 lg:h-10"
            />
          </Link>
          {showBackLink ? (
            <Link
              to={backLinkTo}
              className={`inline-flex min-h-10 min-w-10 shrink-0 items-center gap-1 whitespace-nowrap rounded-md px-1.5 font-heading text-[13px] font-medium transition-colors hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden ${
                useOverlayHeader
                  ? 'text-white focus-visible:outline-white/60'
                  : 'text-slate-700 focus-visible:outline-brand-primary/35'
              }`}
            >
              <span aria-hidden="true">←</span>
              <span>{t(backLinkLabelKey)}</span>
            </Link>
          ) : null}
          {headerLabel ? (
            <span className="hidden items-center gap-3 lg:inline-flex">
              <span className={`h-6 w-px ${useOverlayHeader ? 'bg-white/40' : 'bg-slate-300'}`} aria-hidden="true" />
              <span className={`header-nav-text uppercase tracking-[0.12em] ${textToneClass}`}>{headerLabel}</span>
            </span>
          ) : null}
          {showBackLink ? (
            <Link
              to={backLinkTo}
              className={`header-nav-text hidden items-center gap-1 whitespace-nowrap text-xs font-medium transition-colors hover:opacity-85 xl:inline-flex ${textToneClass}`}
            >
              <span aria-hidden="true">←</span>
              <span>{t(backLinkLabelKey)}</span>
            </Link>
          ) : null}
        </div>

        {hasSectionNav ? (
          <nav
            className="header-nav-text mx-2 hidden min-w-0 flex-1 flex-nowrap items-center justify-end gap-x-4 overflow-hidden uppercase text-slate-600 lg:flex xl:gap-x-7"
            aria-label={t(desktopNavAriaLabelKey)}
          >
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`} className={`whitespace-nowrap ${navLinkClass}`}>
                {t(section.key)}
              </a>
            ))}
          </nav>
        ) : (
          <div className="mx-2 hidden min-w-0 flex-1 lg:block" aria-hidden="true" />
        )}

        <div
          className={`ml-auto flex shrink-0 items-center gap-2 lg:ml-0 lg:gap-4 ${desktopSideBorderClass}`}
        >
          <div className="hidden items-center gap-3 lg:flex xl:gap-4">
            {showLanguageSwitcher ? <LanguageSwitcher inverted={useOverlayHeader} /> : null}
            {showRegister ? (
              <button
                type="button"
                onClick={onOpenRegistration}
                className={`header-nav-text h-10 shrink-0 px-4 uppercase md:h-11 md:px-6 ${
                  useOverlayHeader ? 'btn-header-outline' : 'btn-header-outline-on-light'
                }`}
              >
                {t('hero.cta')}
              </button>
            ) : null}
          </div>
          <button
            type="button"
            className={`inline-flex h-9 w-9 shrink-0 touch-manipulation items-center justify-center lg:hidden ${mobileMenuToneClass}`}
            aria-expanded={mobileNavOpen}
            aria-controls={mobileNavOpen ? 'mobile-nav-panel' : undefined}
            aria-label={mobileNavOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            onClick={() => setMobileNavOpen((open) => !open)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full bg-current transition-transform ${
                  mobileNavOpen ? 'translate-y-1.5 rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full bg-current transition-opacity ${
                  mobileNavOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-full bg-current transition-transform ${
                  mobileNavOpen ? '-translate-y-1.5 -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      <MobileNavigation
        sections={sections}
        isOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onRegister={showRegister ? onOpenRegistration : undefined}
        showLanguageSwitcher={showLanguageSwitcher}
        topClassName={HEADER_MOBILE_NAV_TOP}
        maxHeightClassName={HEADER_MOBILE_NAV_MAX_H}
      />
    </header>
  )
}
