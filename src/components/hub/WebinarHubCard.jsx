import { useMemo, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { getWebinarDisplayTimeZone } from '../../data/webinars'
import { formatWebinarCardDateParts } from '../../utils/formatWebinarCardDateParts'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { gsap } from 'gsap'

/**
 * Tarjeta = franja naranja + imagen en su proporción natural (sin recorte ni caja cuadrada).
 * La ficha va debajo; en puntero fino solo se ve al hover/focus.
 */
export function WebinarHubCard({
  webinar,
  badge,
  title,
  schedule,
  dateStripLabel,
  onlineLabel,
  ctaLabel,
  comingSoon = false,
}) {
  const { ref, isVisible } = useRevealOnScroll()

  // Ensure the card starts hidden so GSAP reveal is noticeable on reload
  useEffect(() => {
    if (!ref.current) return
    const el = ref.current.querySelector('.webinar-hub-card')
    if (!el) return
    gsap.set(el, { opacity: 0, y: 14 })

    // If the element is already in the viewport on mount, animate immediately
    const rect = el.getBoundingClientRect()
    const inViewport = rect.top < window.innerHeight && rect.bottom > 0
    if (inViewport) {
      gsap.to(el, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' })
    }
  }, [ref])

  useEffect(() => {
    if (!isVisible || !ref.current) return

    const el = ref.current.querySelector('.webinar-hub-card')
    if (!el) return

    gsap.fromTo(
      el,
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }
    )
  }, [isVisible, ref])
  const to = `/webinar/${webinar.slug}`
  const imageSrc = webinar.coverImage
  const cardClassName =
    'webinar-hub-card flex w-full max-w-[min(100%,22rem)] flex-col overflow-hidden border border-border bg-background shadow-none sm:max-w-[24rem]'

  const cardBody = (
    <>
      <div className="webinar-hub-card__media aspect-[16/9] w-full shrink-0 overflow-hidden bg-[var(--hub-pastel-image-well)] leading-none">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt=""
            className="block h-full w-full max-w-full object-contain"
            loading="lazy"
            decoding="async"
          />
        ) : null}
      </div>

      <div className="webinar-hub-card__details flex min-h-0 w-full shrink-0 flex-row">
        <DateStrip
          label={dateStripLabel}
          startsAt={webinar.startsAt}
          timeZone={getWebinarDisplayTimeZone(webinar)}
        />

        <div className="webinar-hub-card__body flex min-w-0 flex-1 flex-col justify-between gap-2 p-2.5 sm:p-3">
          <div className="min-w-0 space-y-1">
            <p className="font-heading text-[8px] font-semibold uppercase tracking-[0.1em] text-brand-secondaryText sm:text-[9px]">
              {badge}
            </p>
            <h2 className="font-heading text-xs font-semibold uppercase leading-snug text-brand-primary sm:text-[13px]">
              {title}
            </h2>
            <p className="font-heading text-[9px] font-semibold uppercase tracking-[0.14em] text-brand-primary sm:text-[10px]">
              {onlineLabel}
            </p>
            <p className="font-body text-[11px] leading-snug text-brand-secondaryText sm:text-xs">{schedule}</p>
          </div>

          <CardCTA comingSoon={comingSoon} ctaLabel={ctaLabel} />
        </div>
      </div>
    </>
  )

  const cardWrapperClassName = `${cardClassName} ${comingSoon ? 'webinar-hub-card--coming-soon' : ''}`

  return (
    <li className="flex justify-center self-start" ref={ref}>
      {comingSoon ? (
        <div className={cardWrapperClassName} aria-disabled="true">
          {cardBody}
        </div>
      ) : (
        <Link to={to} className={cardWrapperClassName}>
          {cardBody}
        </Link>
      )}
    </li>
  )
}

function CardCTA({ comingSoon, ctaLabel }) {
  // Reusable CTA element for webinar cards — identical markup/classes for parity.
  // Render the arrow in all variants so the button content and width remain consistent.
  return (
    <span className="webinar-hub-card__cta inline-flex w-full items-center justify-center gap-1.5 px-2.5 py-1.5 text-center font-heading text-[9px] font-semibold uppercase tracking-[0.08em] sm:px-3 sm:py-2 sm:text-[10px]">
      {ctaLabel}
      <span aria-hidden className="text-sm leading-none sm:text-base">
        ›
      </span>
    </span>
  )
}

function DateStrip({ label, startsAt, timeZone }) {
  const { i18n } = useTranslation()
  const { day, month } = useMemo(
    () => formatWebinarCardDateParts(startsAt, i18n.language, timeZone),
    [i18n.language, startsAt, timeZone],
  )

  return (
    <div className="webinar-hub-card__sidebar flex w-10 shrink-0 flex-col items-center justify-center gap-0.5 px-1 py-2.5 text-center font-heading sm:w-11 sm:py-3">
      <span className="text-[7px] font-semibold uppercase leading-tight tracking-[0.08em] opacity-95 sm:text-[8px]">
        {label}
      </span>
      <span className="text-lg font-bold leading-none sm:text-xl">{day}</span>
      <span className="text-[9px] font-semibold uppercase tracking-[0.1em] sm:text-[10px]">{month}</span>
    </div>
  )
}
