import { useTranslation } from 'react-i18next'

function IconCalendar({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="4" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 2v4M8 2v4M3 10h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function IconClock({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconScreen({ className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3" y="4" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 20h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M12 16v4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

const ICONS = {
  date: IconCalendar,
  time: IconClock,
  format: IconScreen,
}

/**
 * Metadatos del evento para el hero de webinar.
 * Diseño compacto sobre panel de vidrio (sin tarjetas blancas).
 * @param {{ date: string, time: string, timezoneNote?: string, className?: string }} props
 */
export function HeroEventDetailCards({ date, time, timezoneNote, className = '' }) {
  const { t } = useTranslation()
  const timeWithZone = `${time} ${timezoneNote ?? t('hero.eventDetails.timezoneNote')}`.trim()

  const rows = [
    { id: 'date', label: t('hero.eventDetails.dateLabel'), value: date, Icon: ICONS.date },
    { id: 'time', label: t('hero.eventDetails.timeLabel'), value: timeWithZone, Icon: ICONS.time },
    { id: 'format', label: t('hero.eventDetails.formatLabel'), value: t('hero.eventDetails.formatOnline'), Icon: ICONS.format },
  ]

  return (
    <dl className={`hero-event-meta mt-3 border-t border-white/18 pt-2.5 sm:mt-5 sm:border-white/20 sm:pt-4 ${className}`.trim()}>
      {rows.map(({ id, label, value, Icon }) => (
        <div key={id} className="flex gap-2.5 py-1.5 first:pt-0 last:pb-0 sm:gap-3 sm:py-2.5">
          <Icon className="mt-0.5 h-4 w-4 shrink-0 text-white/60 sm:h-[1.125rem] sm:w-[1.125rem]" />
          <div className="min-w-0 flex-1">
            <dt className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-white/60 sm:text-[10px]">
              {label}
            </dt>
            <dd className="mt-0.5 font-heading text-[13px] font-medium leading-snug text-white/95 sm:text-sm">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  )
}
