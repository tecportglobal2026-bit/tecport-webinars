import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import aboutImagePrimary from '../../assets/personal-villari.webp'
import aboutImageSecondary from '../../assets/personal-villari2.webp'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

export const AboutSection = () => {
  const { t } = useTranslation()
  const [activeImage, setActiveImage] = useState(0)
  const { ref, isVisible } = useRevealOnScroll()

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveImage((previous) => (previous === 0 ? 1 : 0))
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const images = [aboutImagePrimary, aboutImageSecondary]

  return (
    <section
      id="acerca"
      ref={ref}
      className={`reveal-on-scroll section-shell container max-w-6xl ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="section-panel group relative order-2 h-64 min-h-[220px] w-full overflow-hidden rounded-2xl border border-slate-200 sm:h-72 lg:order-1">
          {images.map((image, index) => (
            <img
              key={image}
              src={image}
              alt="Monitoreo estructural"
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-[2000ms] ease-in-out group-hover:scale-105 ${
                activeImage === index ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
        </div>
        <div className="order-1 lg:order-2">
          <h2 className="section-title">
            {t('about.title.partA')} <span className="section-title-emphasis">{t('about.title.partB')}</span>
          </h2>
          <p className="mt-5 text-description">{t('about.description1')}</p>
          <p className="mt-4 text-description">{t('about.description2')}</p>
        </div>
      </div>
    </section>
  )
}
