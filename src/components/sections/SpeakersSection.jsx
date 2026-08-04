import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import alejandroImage from '../../assets/alejandro.webp'
import diederikImage from '../../assets/Diederik.webp'
import { LinkedInLogoIcon } from '../ui/LinkedInLogoIcon'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

const SPEAKERS = [
  { id: 0, photo: alejandroImage, linkedin: 'https://www.linkedin.com/in/sarriaalejandro/' },
  { id: 1, photo: diederikImage, linkedin: 'https://www.linkedin.com/in/diederikhusslage/' },
]

function SpeakerCard({ speaker }) {
  const { t } = useTranslation()
  const name = t(`speakers.list.${speaker.id}.name`)
  const role = t(`speakers.list.${speaker.id}.role`)
  const company = t(`speakers.list.${speaker.id}.company`)
  const bio = t(`speakers.list.${speaker.id}.bio`)
  const [overlayOpen, setOverlayOpen] = useState(false)
  const wrapRef = useRef(null)

  useEffect(() => {
    if (!overlayOpen) return
    const closeIfOutside = (event) => {
      if (wrapRef.current && !wrapRef.current.contains(event.target)) {
        setOverlayOpen(false)
      }
    }
    document.addEventListener('click', closeIfOutside)
    return () => document.removeEventListener('click', closeIfOutside)
  }, [overlayOpen])

  return (
    <article className="primary-soft-panel group p-6 text-center">
      <div className="flex flex-col items-center">
        <div ref={wrapRef} className="relative h-32 w-32 shrink-0 sm:h-36 sm:w-36">
        <img
          src={speaker.photo}
          alt={name}
          loading="lazy"
          decoding="async"
          className="pointer-events-none relative z-[1] h-32 w-32 rounded-full object-cover sm:h-36 sm:w-36"
        />

        {!overlayOpen ? (
          <button
            type="button"
            className="absolute inset-0 z-10 rounded-full md:hidden"
            aria-expanded={false}
            aria-label={t('speakers.showLinkedinHint', { name })}
            onClick={(event) => {
              event.stopPropagation()
              setOverlayOpen(true)
            }}
          />
        ) : null}

        <a
          href={speaker.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`LinkedIn ${name}`}
          className={`absolute inset-0 z-20 flex touch-manipulation items-center justify-center rounded-full bg-black/60 transition-opacity duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80 md:pointer-events-auto md:opacity-0 md:group-focus-within:opacity-100 md:group-hover:opacity-100 ${
            overlayOpen ? 'max-md:pointer-events-auto max-md:opacity-100' : 'max-md:pointer-events-none max-md:opacity-0'
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <LinkedInLogoIcon className="h-7 w-7 shrink-0 text-white sm:h-8 sm:w-8" />
        </a>
        </div>

        <h3 className="forfuture-name mt-4 text-[2rem] leading-none text-brand-primary">{name}</h3>
        <p className="mt-1 text-lg font-medium leading-tight text-brand-accent">{role}</p>
        <p className="mt-2 text-sm font-medium uppercase tracking-[0.16em] text-slate-500">{company}</p>
        <p className="mx-auto mt-3 max-w-sm text-description">{bio}</p>
      </div>
    </article>
  )
}

export const SpeakersSection = () => {
  const { t } = useTranslation()
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="ponentes"
      ref={ref}
      className={`reveal-on-scroll section-shell soft-surface ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="container max-w-6xl">
      <h2 className="section-title text-center">
        {t('speakers.title.partA')} <span className="section-title-emphasis">{t('speakers.title.partB')}</span>
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-center text-description">{t('speakers.description')}</p>
      <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-12">
        {SPEAKERS.map((speaker) => (
          <SpeakerCard key={speaker.id} speaker={speaker} />
        ))}
      </div>
      </div>
    </section>
  )
}
