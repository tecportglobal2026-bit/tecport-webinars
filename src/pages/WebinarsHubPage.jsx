import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Header } from '../components/layout/Header'
import { Footer } from '../components/layout/Footer'
import { HubNextWebinarHero } from '../components/hub/HubNextWebinarHero'
import { WebinarHubCard } from '../components/hub/WebinarHubCard'
import { useEffect, useRef } from 'react'
import {
  getNextUpcomingWebinar,
  getWebinarDisplayTimeZone,
  getWebinarHeroTitle,
  listWebinars,
} from '../data/webinars'
import { formatWebinarSchedule } from '../utils/formatWebinarSchedule'
import { useSeoMeta } from '../hooks/useSeoMeta'
import CustomSelect from '../components/ui/CustomSelect'
import { gsap } from 'gsap'
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(SplitText)

export function WebinarsHubPage() {
  const { t, i18n } = useTranslation()
  const webinars = useMemo(() => listWebinars(), [])
  const nextWebinar = useMemo(() => getNextUpcomingWebinar(webinars), [webinars])
  const [selectedDate, setSelectedDate] = useState('all')
  const [selectedLocale, setSelectedLocale] = useState('all')
  const [selectedPresenter, setSelectedPresenter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')

  const dateOptions = useMemo(() => {
    const uniqueIsoDates = [...new Set(webinars.map((w) => w.startsAt))]
    return uniqueIsoDates
      .sort((a, b) => new Date(a) - new Date(b))
      .map((iso) => {
        const webinar = webinars.find((w) => w.startsAt === iso)
        const timeZone = getWebinarDisplayTimeZone(webinar)
        return {
          value: iso,
          label: new Intl.DateTimeFormat(i18n.language, {
            dateStyle: 'long',
            timeZone,
          }).format(new Date(iso)),
        }
      })
  }, [i18n.language, webinars])

  const presenterOptions = useMemo(() => {
    const uniquePresenters = [...new Set(webinars.map((w) => w.presenter).filter(Boolean))]
    return uniquePresenters.sort((a, b) => a.localeCompare(b))
  }, [webinars])

  const filteredWebinars = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()
    return webinars.filter((webinar) => {
      if (selectedDate !== 'all' && webinar.startsAt !== selectedDate) return false
      if (selectedLocale !== 'all' && webinar.locale !== selectedLocale) return false
      if (selectedPresenter !== 'all' && webinar.presenter !== selectedPresenter) return false
      if (!normalizedQuery) return true

      const titleSearch = webinar.heroTitle
        ? Object.values(webinar.heroTitle).join(' ').toLowerCase()
        : t('hero.subtitle').toLowerCase()
      const presenter = (webinar.presenter || '').toLowerCase()
      const schedule = formatWebinarSchedule(
        webinar.startsAt,
        i18n.language,
        getWebinarDisplayTimeZone(webinar),
      ).toLowerCase()
      return (
        titleSearch.includes(normalizedQuery) ||
        presenter.includes(normalizedQuery) ||
        schedule.includes(normalizedQuery)
      )
    })
  }, [i18n, i18n.language, searchQuery, selectedDate, selectedLocale, selectedPresenter, webinars])

  const clearFilters = () => {
    setSelectedDate('all')
    setSelectedLocale('all')
    setSelectedPresenter('all')
    setSearchQuery('')
  }

  const filterState = {
    selectedDate,
    selectedLocale,
    selectedPresenter,
    searchQuery,
    setSelectedDate,
    setSelectedLocale,
    setSelectedPresenter,
    setSearchQuery,
    clearFilters,
    dateOptions,
    presenterOptions,
  }

  useSeoMeta({
    language: i18n.language,
    title: t('hub.seo.title'),
    description: t('hub.seo.description'),
    keywords: t('hub.seo.keywords'),
    ogSiteName: 'Tecport Webinars',
  })

  const titleRef = useRef(null)

  useEffect(() => {
    if (!titleRef.current) return

    const split = new SplitText(titleRef.current, { type: 'words, chars', charsClass: 'hub-list-heading-char' })
    gsap.from(split.chars, {
      duration: 0.9,
      y: 20,
      opacity: 0,
      stagger: 0.03,
      ease: 'power3.out',
    })

    return () => split.revert()
  }, [t('hub.listHeading')])

  return (
    <div className="min-h-screen text-brand-primary">
      <a href="#webinars" className="skip-link">
        {t('a11y.skipToWebinars')}
      </a>
      <Header
        sections={[]}
        showLanguageSwitcher
        headerLabel={t('hub.headerLabel')}
        transparentUntilScroll
      />

      <main id="main-content">
        {nextWebinar ? <HubNextWebinarHero webinar={nextWebinar} /> : null}

        <section id="webinars" className="w-full px-3 py-8 sm:px-4 sm:py-10 md:py-12">
          <h1
            ref={titleRef}
            className="text-center font-heading text-xl font-semibold uppercase text-brand-primary sm:text-2xl"
          >
            {t('hub.listHeading')}
          </h1>

          <div className="md:hidden">
            <div className="mx-auto mt-5 w-full max-w-[22rem] rounded bg-muted px-3 py-3 sm:mt-6 sm:max-w-[28rem]">
              <FilterControls t={t} i18n={i18n} state={filterState} compact />
            </div>
          </div>

          <div className="hidden md:block">
            <div className="mx-auto mt-6 w-full max-w-5xl rounded bg-muted px-4 py-4">
              <FilterControls t={t} i18n={i18n} state={filterState} compact={false} />
            </div>
          </div>

          <ul className="mx-auto mt-5 grid w-full max-w-[min(100%,22rem)] list-none grid-cols-1 justify-items-center gap-4 p-0 sm:mt-6 sm:max-w-[50rem] sm:grid-cols-2 sm:items-start sm:justify-items-center sm:gap-6 lg:max-w-[76rem] lg:grid-cols-3">
            {filteredWebinars.map((webinar) => {
              const topicTitle = getWebinarHeroTitle(webinar, i18n.language) || t('hero.subtitle')
              const schedule = formatWebinarSchedule(
                webinar.startsAt,
                i18n.language,
                getWebinarDisplayTimeZone(webinar),
              )
              const badge = webinar.locale === 'es' ? t('hub.badgeEs') : t('hub.badgePt')

              return (
                <WebinarHubCard
                  key={webinar.slug}
                  webinar={webinar}
                  badge={badge}
                  title={topicTitle}
                  schedule={schedule}
                  dateStripLabel={t('hub.card.dateLabel')}
                  onlineLabel={t('hub.card.online')}
                  ctaLabel={webinar.comingSoon ? t('hub.card.comingSoon') : t('hub.card.cta')}
                  comingSoon={Boolean(webinar.comingSoon)}
                />
              )
            })}
          </ul>

          {!filteredWebinars.length ? (
            <p className="mx-auto mt-6 max-w-3xl text-center text-sm text-brand-secondaryText">
              {t('hub.filters.empty')}
            </p>
          ) : null}
        </section>
      </main>

      <Footer sections={[]} />
    </div>
  )
}

function FilterControls({ t, i18n, state, compact }) {
  const {
    selectedDate,
    selectedLocale,
    selectedPresenter,
    searchQuery,
    setSelectedDate,
    setSelectedLocale,
    setSelectedPresenter,
    setSearchQuery,
    clearFilters,
    dateOptions,
    presenterOptions,
  } = state

  const containerClassName = compact
    ? 'grid w-full grid-cols-1 gap-3'
    : 'grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5'

  const controlClassName =
    'h-11 rounded border border-border bg-background px-3 text-sm text-brand-primary outline-none focus:border-brand-primary'

  return (
      <div className={containerClassName}>
      <label className="sr-only" htmlFor="filter-date">
        {t('hub.filters.dateLabel')}
      </label>
      <CustomSelect
        id="filter-date"
        value={selectedDate}
        onChange={(val) => setSelectedDate(val)}
        options={[{ value: 'all', label: t('hub.filters.allDates') }, ...dateOptions]}
        placeholder={t('hub.filters.allDates')}
      />

      <label className="sr-only" htmlFor="filter-locale">
        {t('hub.filters.languageLabel')}
      </label>
      <CustomSelect
        id="filter-locale"
        value={selectedLocale}
        onChange={(val) => setSelectedLocale(val)}
        options={[
          { value: 'all', label: t('hub.filters.allLanguages') },
          { value: 'es', label: t('hub.badgeEs') },
          { value: 'pt', label: t('hub.badgePt') },
        ]}
        placeholder={t('hub.filters.allLanguages')}
      />

      <label className="sr-only" htmlFor="filter-presenter">
        {t('hub.filters.presenterLabel')}
      </label>
      <CustomSelect
        id="filter-presenter"
        value={selectedPresenter}
        onChange={(val) => setSelectedPresenter(val)}
        options={[{ value: 'all', label: t('hub.filters.allPresenters') }, ...presenterOptions.map((p) => ({ value: p, label: p }))]}
        placeholder={t('hub.filters.allPresenters')}
      />

      <label className="sr-only" htmlFor="filter-search">
        {t('hub.filters.searchLabel')}
      </label>
      <input
        id="filter-search"
        type="search"
        value={searchQuery}
        onChange={(event) => setSearchQuery(event.target.value)}
        placeholder={t('hub.filters.searchPlaceholder')}
        className={`${controlClassName} placeholder:text-brand-secondaryText/70`}
      />

      <button
        type="button"
        onClick={clearFilters}
        className="btn-primary h-11 px-4 text-sm font-medium uppercase tracking-wide"
      >
        {t('hub.filters.clear')}
      </button>
    </div>
  )
}
