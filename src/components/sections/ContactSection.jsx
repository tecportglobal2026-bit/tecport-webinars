import { useTranslation } from 'react-i18next'
import contactPhoto from '../../assets/sebastian.webp'
import { MailIcon } from '../ui/MailIcon'
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll'

/**
 * @param {{ onOpenRegistration?: () => void }} props
 */
export const ContactSection = ({ onOpenRegistration }) => {
  const { t } = useTranslation()
  const email = t('contact.email')
  const { ref, isVisible } = useRevealOnScroll()

  return (
    <section
      id="contacto"
      ref={ref}
      className={`reveal-on-scroll section-shell container max-w-6xl ${isVisible ? 'is-visible' : ''}`}
    >
      <h2 className="section-title text-center">
        {t('contact.title.partA')} <span className="section-title-emphasis">{t('contact.title.partB')}</span>
      </h2>
      <div className="section-panel primary-soft-panel mx-auto mt-8 max-w-xl px-6 py-7 sm:mt-9 sm:max-w-2xl sm:px-10 sm:py-9 md:max-w-3xl">
        <div className="flex flex-col items-center justify-center gap-5 text-center sm:flex-row sm:gap-8 sm:text-left">
          <img
            src={contactPhoto}
            alt=""
            loading="lazy"
            decoding="async"
            className="h-16 w-16 shrink-0 rounded-full object-cover sm:h-[4.5rem] sm:w-[4.5rem]"
            aria-hidden={true}
          />
          <div className="min-w-0 max-w-full">
            <p className="forfuture-name text-[2rem] leading-none text-brand-primary">{t('contact.person')}</p>
            <a
              href={`mailto:${email}`}
              className="group mt-3 inline-flex max-w-full items-center justify-center gap-2.5 break-all text-left text-description transition-colors hover:text-brand-primary sm:mt-4 sm:justify-start"
            >
              <MailIcon className="h-5 w-5 shrink-0 text-[#686a6b] transition-colors group-hover:text-brand-primary" />
              <span className="min-w-0">{email}</span>
            </a>
          </div>
        </div>
        {typeof onOpenRegistration === 'function' ? (
          <div className="mt-8 flex justify-center border-t border-[#003558]/10 pt-8 sm:mt-9 sm:pt-9">
            <button
              type="button"
              onClick={onOpenRegistration}
              className="btn-primary inline-flex min-h-[44px] w-full max-w-sm items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-wide sm:w-auto sm:px-10 sm:text-sm"
            >
              {t('contact.registerFree')}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
