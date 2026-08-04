import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { submitRegistration } from '../services/registrationService'
import { useCountdown } from '../hooks/useCountdown'
import { navigationSections } from '../constants/navigation'
import { formatWebinarEventDateLong, formatWebinarEventTimeShort } from '../utils/formatWebinarSchedule'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { HeroSection } from '../components/sections/HeroSection'
import { AboutSection } from '../components/sections/AboutSection'
import { AudienceSection } from '../components/sections/AudienceSection'
import { AgendaSection } from '../components/sections/AgendaSection'
import { SpeakersSection } from '../components/sections/SpeakersSection'
import { PartnersSection } from '../components/sections/PartnersSection'
import { ContactSection } from '../components/sections/ContactSection'
import { RegistrationModal } from '../components/features/RegistrationModal'
import { isValidRegistrationEmail } from '../validation/corporateEmail'
import { EMAIL_VALIDATION_POLICY } from '../constants/validationConfig'
import { useSeoMeta } from '../hooks/useSeoMeta'
import { formatInternationalPhoneDisplay } from '../utils/formatInternationalPhone'
import { getWebinarDisplayTimeZone, getWebinarHeroTitle } from '../data/webinars'

const endpointUrl =
  'https://script.google.com/macros/s/AKfycbx0XOjm8clT9rDyEQH8Ioo0EGjvK4sQ2tGGUUtWOJJWBrIyQg131XtgV-b-1bpQcXKd/exec'

const defaultForm = {
  nombre: '',
  apellido: '',
  email: '',
  empresa: '',
  cargo: '',
  pais: '',
  telefono: '',
}

/**
 * Landing de un webinar concreto (idioma y fechas definidos en `webinar`).
 * @param {{ webinar: { slug: string, locale: string, startsAt: string, endsAt: string, spreadsheetTab: string, heroTitle?: Record<string, string> } }} props
 */
export const LandingPage = ({ webinar }) => {
  const { t, i18n } = useTranslation()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [form, setForm] = useState(defaultForm)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [registrationSucceeded, setRegistrationSucceeded] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [emailFieldError, setEmailFieldError] = useState('')
  const targetDate = useMemo(() => new Date(webinar.startsAt), [webinar.startsAt])
  const countdown = useCountdown(targetDate)
  const displayTimeZone = getWebinarDisplayTimeZone(webinar)
  const heroEventDetails = useMemo(
    () => ({
      date: formatWebinarEventDateLong(webinar.startsAt, i18n.language, displayTimeZone),
      time: formatWebinarEventTimeShort(webinar.startsAt, i18n.language, displayTimeZone),
      timezoneNote: webinar.timezoneLabel,
    }),
    [displayTimeZone, i18n.language, webinar.startsAt, webinar.timezoneLabel],
  )

  const pageHeroTitle = useMemo(() => getWebinarHeroTitle(webinar, i18n.language), [webinar, i18n.language])

  useSeoMeta({
    language: i18n.language,
    title: pageHeroTitle ? `${pageHeroTitle} | Tecport` : t('seo.title'),
    description: t('seo.description'),
    keywords: t('seo.keywords'),
    eventStartDate: webinar.startsAt,
    eventEndDate: webinar.endsAt,
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitError('')
    setRegistrationSucceeded(false)
    setEmailFieldError('')

    // Use centralized validator with configurable policy (see src/constants/validationConfig.js)
    if (!isValidRegistrationEmail(form.email, EMAIL_VALIDATION_POLICY)) {
      setEmailFieldError(t('form.emailCorporate'))
      return
    }

    setIsSubmitting(true)

    try {
      const response = await submitRegistration(endpointUrl, {
        ...form,
        telefono: formatInternationalPhoneDisplay(form.telefono),
        webinarSlug: webinar.slug,
        webinarLocale: webinar.locale,
        webinarStartsAt: webinar.startsAt,
        webinarSheet: webinar.spreadsheetTab,
      })
      if (!response.success) {
        throw new Error(response.error || t('form.error'))
      }

      setRegistrationSucceeded(true)
      setForm(defaultForm)
    } catch (error) {
      setSubmitError(error.message || t('form.error'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen text-brand-primary">
      <a href="#main-content" className="skip-link">
        {t('a11y.skipToContent')}
      </a>
      <Header
        sections={navigationSections}
        showLanguageSwitcher
        backLinkTo="/"
        backLinkLabelKey="hub.backShort"
      />

      <main id="main-content" className="pt-[var(--hero-mobile-header-offset)]">
        <HeroSection
          countdown={countdown}
          onOpenRegistration={() => setIsModalOpen(true)}
          heroEventDetails={heroEventDetails}
          heroTitle={pageHeroTitle}
        />
        <AboutSection />
        <AudienceSection />
        <AgendaSection />
        <SpeakersSection />
        <PartnersSection />
        <ContactSection onOpenRegistration={() => setIsModalOpen(true)} />
      </main>
      <Footer sections={navigationSections} />
      <RegistrationModal
        isOpen={isModalOpen}
        form={form}
        isSubmitting={isSubmitting}
        registrationSucceeded={registrationSucceeded}
        submitError={submitError}
        emailFieldError={emailFieldError}
        onClose={() => {
          setIsModalOpen(false)
          setEmailFieldError('')
          setSubmitError('')
          setRegistrationSucceeded(false)
        }}
        onSubmit={handleSubmit}
        onChangeField={(field, value) => {
          setEmailFieldError('')
          setForm((previous) => ({
            ...previous,
            [field]: value,
          }))
        }}
      />
    </div>
  )
}
