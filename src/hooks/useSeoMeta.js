import { useEffect } from 'react'

const upsertMeta = (selector, attributes) => {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('meta')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

const upsertLink = (selector, attributes) => {
  let element = document.head.querySelector(selector)
  if (!element) {
    element = document.createElement('link')
    document.head.appendChild(element)
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value)
  })
}

const upsertJsonLd = (id, payload) => {
  let script = document.head.querySelector(`#${id}`)
  if (!script) {
    script = document.createElement('script')
    script.id = id
    script.type = 'application/ld+json'
    document.head.appendChild(script)
  }

  script.textContent = JSON.stringify(payload)
}

export const useSeoMeta = ({
  language,
  title,
  description,
  keywords,
  eventStartDate,
  eventEndDate,
  ogSiteName = 'Tecport Webinar',
}) => {
  useEffect(() => {
    const origin = window.location.origin
    const canonicalUrl = window.location.href
    const ogImage = `${origin}/favicon.png`
    const localeMap = { es: 'es_ES', en: 'en_US', pt: 'pt_BR' }
    const ogLocale = localeMap[language] || 'es_ES'
    const hasEventSchema = Boolean(eventStartDate && eventEndDate)

    document.title = title
    document.documentElement.lang = language

    upsertMeta('meta[name="description"]', { name: 'description', content: description })
    upsertMeta('meta[name="keywords"]', { name: 'keywords', content: keywords })
    upsertMeta('meta[name="robots"]', { name: 'robots', content: 'index, follow, max-image-preview:large' })

    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' })
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale', content: ogLocale })
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name', content: ogSiteName })
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: title })
    upsertMeta('meta[property="og:description"]', { property: 'og:description', content: description })
    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl })
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: ogImage })

    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card', content: 'summary_large_image' })
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title })
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description', content: description })
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: ogImage })
    upsertMeta('meta[name="twitter:site"]', { name: 'twitter:site', content: '@tecportglobal' })

    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: canonicalUrl })

    upsertJsonLd('ld-organization', {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Tecport',
      url: origin,
      logo: `${origin}/favicon.png`,
      sameAs: ['https://www.linkedin.com/company/tecport/'],
    })

    const existingEvent = document.head.querySelector('#ld-webinar-event')
    if (hasEventSchema) {
      upsertJsonLd('ld-webinar-event', {
        '@context': 'https://schema.org',
        '@type': 'Event',
        eventAttendanceMode: 'https://schema.org/OnlineEventAttendanceMode',
        eventStatus: 'https://schema.org/EventScheduled',
        name: title,
        description,
        startDate: eventStartDate,
        endDate: eventEndDate,
        organizer: {
          '@type': 'Organization',
          name: 'Tecport',
          url: origin,
        },
        location: {
          '@type': 'VirtualLocation',
          url: canonicalUrl,
        },
      })
    } else if (existingEvent) {
      existingEvent.remove()
    }
  }, [description, eventEndDate, eventStartDate, keywords, language, ogSiteName, title])
}
