import { useTranslation } from 'react-i18next'
import tecportLogo from '../../assets/tecport-logo.png'
import villariLogo from '../../assets/villari-logo.webp'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

const tecportLogoClass =
  'h-20 w-auto max-w-[min(100%,260px)] object-contain transition-transform duration-300 ease-out group-hover:scale-110 sm:h-24 md:h-28'

const villariLogoClass =
  'h-24 w-auto max-w-[min(100%,290px)] object-contain transition-transform duration-300 ease-out group-hover:scale-110 sm:h-28 md:h-32'

export const PartnersSection = () => {
  const { t } = useTranslation()
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="socios"
      ref={ref}
      className={`reveal-on-scroll section-shell soft-surface ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container max-w-6xl">
        <h2 className="section-title text-center">
          {t('partners.title.partA')} <span className="section-title-emphasis">{t('partners.title.partB')}</span>
        </h2>
        <div className="section-panel primary-soft-panel mx-auto mt-7 max-w-md px-5 py-7 sm:max-w-xl sm:px-8 sm:py-9 md:max-w-2xl md:px-10 lg:max-w-3xl">
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-stretch sm:justify-center sm:gap-7 md:gap-9">
            <div className="group flex w-full justify-center border-b border-slate-200 pb-6 sm:w-auto sm:border-b-0 sm:pb-0 sm:pr-5 md:pr-7">
              <img src={tecportLogo} alt="Tecport" loading="lazy" decoding="async" className={tecportLogoClass} />
            </div>
            <div className="hidden w-px shrink-0 bg-slate-200 sm:block" aria-hidden={true} />
            <div className="group flex w-full justify-center pt-1 sm:w-auto sm:pt-0 sm:pl-5 md:pl-7">
              <img src={villariLogo} alt="Villari" loading="lazy" decoding="async" className={villariLogoClass} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
