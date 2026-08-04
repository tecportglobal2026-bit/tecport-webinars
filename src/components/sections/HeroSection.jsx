import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
import heroBg from '../../assets/hero-bg.webp'
import { HeroCountdown } from '../features/HeroCountdown'
import { HeroEventDetailCards } from '../features/HeroEventDetailCards'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

gsap.registerPlugin(SplitText)

export const HeroSection = ({ countdown, onOpenRegistration, heroEventDetails, heroTitle }) => {
  const { t } = useTranslation()
  const { ref, isVisible } = useRevealOnScroll()
  const headingRef = useRef(null)
  const splitRef = useRef(null)
  const heading = heroTitle?.trim() || t('hero.subtitle')

  useEffect(() => {
    if (!headingRef.current) return

    splitRef.current?.revert()

    const split = new SplitText(headingRef.current, {
      type: 'chars, words',
      charsClass: 'hero-heading-char',
    })

    splitRef.current = split

    gsap.from(split.chars, {
      duration: 1,
      y: 28,
      opacity: 0,
      rotationX: -16,
      transformOrigin: 'center bottom',
      stagger: 0.03,
      ease: 'power3.out',
    })

    return () => {
      split.revert()
      splitRef.current = null
    }
  }, [heading])

  return (
    <section
      id="inicio"
      ref={ref}
      className={`reveal-on-scroll relative isolate flex min-h-0 flex-col overflow-hidden sm:min-h-[40vh] md:min-h-[42vh] lg:min-h-[44vh] ${
        isVisible ? 'is-visible' : ''
      }`}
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

      <div className="relative z-[2] flex flex-1 flex-col justify-start px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 lg:px-10 lg:py-8">
        <div className="container mx-auto w-full max-w-6xl text-white">
          {/*
            Móvil: orden visual = panel → título → CTA (`order`); el <h1> sigue primero en el DOM.
            lg+: grid 2 columnas sin cambios (título+CTA | panel).
          */}
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-[minmax(0,1fr)_min(100%,21.5rem)] lg:grid-rows-[auto_auto] lg:items-start lg:justify-between lg:gap-x-10 lg:gap-y-4 xl:grid-cols-[minmax(0,1fr)_min(100%,23rem)] xl:gap-x-12">
            <h1
              ref={headingRef}
              className="order-2 hero-primary-headline hero-webinar-headline justify-self-center text-center lg:order-none lg:col-start-1 lg:row-start-1 lg:max-w-xl lg:justify-self-start lg:text-left xl:max-w-2xl"
            >
              {heading}
            </h1>

            <div className="order-1 flex w-full justify-center justify-self-center max-sm:max-w-[min(100%,22.5rem)] sm:max-w-md lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none lg:justify-self-end">
              <div className="w-full max-w-md rounded-xl border border-white/25 bg-white/[0.09] p-2.5 shadow-[0_10px_32px_rgba(0,0,0,0.18)] backdrop-blur-md sm:rounded-2xl sm:border-white/30 sm:bg-white/[0.12] sm:p-4 lg:sticky lg:top-[calc(var(--hero-mobile-header-offset)+0.75rem)]">
                <HeroCountdown countdown={countdown} tCountdown={t} layout="webinar" />
                {heroEventDetails ? (
                  <HeroEventDetailCards
                    date={heroEventDetails.date}
                    time={heroEventDetails.time}
                    timezoneNote={heroEventDetails.timezoneNote}
                  />
                ) : null}
              </div>
            </div>

            <div className="order-3 flex justify-center lg:order-none lg:col-start-1 lg:row-start-2 lg:justify-start">
              <button
                type="button"
                onClick={onOpenRegistration}
                className="hero-cta inline-flex min-h-[44px] w-auto max-w-[min(17.25rem,92vw)] items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-wide sm:max-w-[18rem] sm:px-7 sm:py-2.5 sm:text-[11px] lg:max-w-sm lg:min-h-0 lg:px-5 md:px-10 md:py-3 md:text-sm"
              >
                {t('hero.reserve')}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
