import { useTranslation } from 'react-i18next'
import { webinarContent } from '../../data/webinarContent'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

export const AgendaSection = () => {
  const { t } = useTranslation()
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="temas"
      ref={ref}
      className={`reveal-on-scroll section-shell container max-w-6xl ${isVisible ? 'is-visible' : ''}`}
    >
      <h2 className="section-title text-center">
        {t('agenda.title.partA')} <span className="section-title-emphasis">{t('agenda.title.partB')}</span>
      </h2>
      <p className="mx-auto mt-5 max-w-3xl px-1 text-center text-description">{t('agenda.description')}</p>
      <div className="section-panel mx-auto mt-8 max-w-4xl divide-y divide-slate-200">
        {webinarContent.map((item, index) => (
          <details key={item.id} open={index === 0} className="group bg-white">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 p-4 sm:items-center sm:gap-4 sm:p-5">
              <span className="flex min-w-0 flex-1 items-start gap-3 sm:items-center sm:gap-4">
                <span className="shrink-0 pt-0.5 text-base text-slate-400 sm:pt-0">{String(index + 1).padStart(2, '0')}</span>
                <span className="agenda-item-title min-w-0">{t(item.titleKey)}</span>
              </span>
              <span className="shrink-0 pt-1 text-brand-accent transition-transform group-open:rotate-180 sm:pt-0">⌃</span>
            </summary>
            <div className="px-4 pb-4 text-description sm:px-5 sm:pb-5">{t(item.descriptionKey)}</div>
          </details>
        ))}
      </div>
    </section>
  )
}
