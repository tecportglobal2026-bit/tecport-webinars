import { useEffect, useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import heroBg from '../../assets/hero_inicial.webp'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'
import { useCountdown } from '../../hooks/useCountdown'
import { HeroCountdown } from '../features/HeroCountdown'
import { getWebinarDisplayTimeZone } from '../../data/webinars'
import { formatWebinarSchedule } from '../../utils/formatWebinarSchedule'

gsap.registerPlugin(SplitText)

export function HubNextWebinarHero({ webinar }) {
  const { t, i18n } = useTranslation()
  const { ref, isVisible } = useRevealOnScroll()
  const headingRef = useRef(null)
  const splitRef = useRef(null)
  const webinarStartDate = useMemo(() => new Date(webinar.startsAt), [webinar.startsAt])
  const displayTimeZone = getWebinarDisplayTimeZone(webinar)
  const scheduleLabel = useMemo(
    () => formatWebinarSchedule(webinar.startsAt, i18n.language, displayTimeZone),
    [displayTimeZone, i18n.language, webinar.startsAt],
  )
  const countdown = useCountdown(webinarStartDate)

  useEffect(() => {
    if (!headingRef.current) return

    splitRef.current?.revert()

    const split = new SplitText(headingRef.current, {
      type: 'chars, words',
      charsClass: 'hub-hero-heading-char',
    })

    splitRef.current = split

    gsap.from(split.chars, {
      duration: 1,
      y: 24,
      opacity: 0,
      rotateX: -16,
      transformOrigin: 'center bottom',
      stagger: 0.03,
      ease: 'power3.out',
    })

    return () => {
      split.revert()
      splitRef.current = null
    }
  }, [t('hub.heroTitle.line1'), t('hub.heroTitle.line2')])

  return (
    <section
      id="proximo-webinar"
      ref={ref}
      className={`reveal-on-scroll relative isolate min-h-[52vh] overflow-hidden border-b border-white/10 sm:min-h-[58vh] md:min-h-[62vh] ${
        isVisible ? 'is-visible' : ''
      }`}
      aria-labelledby="hub-next-webinar-heading"
    >
      <img
        src={heroBg}
        alt=""
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
        decoding="async"
        fetchPriority="high"
        aria-hidden={true}
      />
      <div className="hero-visual-overlay" aria-hidden={true} />

      <div className="hub-next-webinar__inner relative z-[2] flex min-h-[52vh] w-full items-center px-3 py-12 sm:min-h-[58vh] sm:px-4 sm:py-14 md:min-h-[62vh] md:py-16 lg:px-5">
        <div className="mx-auto flex w-full max-w-none flex-col gap-3 text-white sm:gap-4 md:gap-5">
          <div className="mx-auto mt-2 w-full max-w-[26rem] sm:mt-3 sm:max-w-[30rem] md:mt-4 md:max-w-[34rem]">
            <HeroCountdown countdown={countdown} tCountdown={t} />
          </div>

          <h2
            ref={headingRef}
            id="hub-next-webinar-heading"
            className="hero-primary-headline text-center"
          >
            <span className="block">{t('hub.heroTitle.line1')}</span>
            <span className="block">{t('hub.heroTitle.line2')}</span>
          </h2>

          <p className="hub-next-webinar__schedule mx-auto max-w-[95%] text-pretty text-center text-xs font-medium leading-snug sm:text-sm md:text-[15px]">
            {scheduleLabel}
          </p>

          <div className="text-center">
            <Link
              to={`/webinar/${webinar.slug}`}
              className="hero-cta inline-flex max-w-full px-5 py-2.5 text-[11px] font-medium uppercase tracking-wide sm:px-7 sm:py-2.5 sm:text-xs md:px-8 md:py-3 md:text-sm"
            >
              {t('hub.heroCta')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
