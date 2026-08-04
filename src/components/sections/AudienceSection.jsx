import { useTranslation } from 'react-i18next'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

export const AudienceSection = () => {
  const { t } = useTranslation()
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="dirigido"
      ref={ref}
      className={`reveal-on-scroll section-shell container max-w-6xl text-center ${isVisible ? 'is-visible' : ''}`}
    >
      <h2 className="section-title text-center">
        {t('audience.title.partA')} <span className="section-title-emphasis">{t('audience.title.partB')}</span>
      </h2>
      <p className="mx-auto mt-5 max-w-4xl text-description">{t('audience.description')}</p>
    </section>
  )
}
