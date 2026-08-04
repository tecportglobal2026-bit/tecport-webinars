import coverJune3Es from '../assets/webinars/webinar_villari_3_junio_2026.webp'
import coverJune4Pt from '../assets/webinars/webinar_villari_4_junio_2026.webp'
import coverJuly15Es from '../assets/webinars/tecport_execute_sessions.webp'

/**
 * Registro único de webinars. Añade entradas aquí para nuevas sesiones.
 * `locale` fija el idioma de toda la landing de ese webinar (i18n).
 * `coverImage` se muestra en la tarjeta del hub.
 * `spreadsheetTab` debe coincidir exactamente con el nombre de la pestaña en Google Sheets (Apps Script).
 * `comingSoon: true` muestra la tarjeta en el hub pero SIN página de detalle todavía (no navega y
 * la ruta `/webinar/:slug` redirige al inicio hasta que se publique el contenido).
 *
 * ## Registros en Google Sheets (escalable)
 * Cada pestaña de un webinar usa **el mismo esquema** de columnas (mismo orden). La “tabla” nombrada
 * en Sheets es solo presentación; lo crítico es la fila 1 y que `appendRow` en Apps Script siga este orden:
 * 1 FECHA INSCRIPCIÓN · 2 NOMBRE · 3 APELLIDO · 4 CORREO · 5 EMPRESA · 6 CARGO · 7 PAÍS · 8 TELÉFONO ·
 * 9 ID WEBINAR (slug) · 10 IDIOMA (código, p. ej. es/pt) · 11 FECHA DE INICIO (ISO del evento).
 * Convención de slug: `<campaña>-DD-MM-YYYY-<locale>` (ej. tecport-villari-02-06-2026-es).
 * Nuevo webinar: nueva fila aquí + nueva pestaña con **los mismos** encabezados (copiar plantilla).
 * Slugs antiguos → actuales: ver `WEBINAR_SLUG_REDIRECTS` (URLs ya compartidas).
 */
export const WEBINAR_SLUG_REDIRECTS = Object.freeze({
  'tecport-villari-junio-2026-es': 'tecport-villari-02-06-2026-es',
  'tecport-villari-junio-2026-pt': 'tecport-villari-11-06-2026-pt',
  'tecport-villari-2026-06-03-es': 'tecport-villari-02-06-2026-es',
  'tecport-villari-2026-06-04-pt': 'tecport-villari-11-06-2026-pt',
  'tecport-villari-04-06-2026-pt': 'tecport-villari-11-06-2026-pt',
  /** Sesión reprogramada del 3 al 2 de junio (misma hora). */
  'tecport-villari-03-06-2026-es': 'tecport-villari-02-06-2026-es',
})

export function resolveWebinarSlug(slug) {
  if (!slug) return slug
  return WEBINAR_SLUG_REDIRECTS[slug] ?? slug
}

/**
 * Título del evento para hero / SEO según idioma de UI.
 * @param {{ heroTitle?: Record<string, string>, locale: string }} webinar
 * @param {string} uiLanguage ej. `es`, `en-US`
 */
export function getWebinarHeroTitle(webinar, uiLanguage) {
  const lang = (uiLanguage || 'es').split('-')[0]
  const titles = webinar.heroTitle
  if (!titles || typeof titles !== 'object') return ''
  return titles[lang] ?? titles[webinar.locale] ?? titles.es ?? titles.en ?? titles.pt ?? ''
}

export const WEBINARS = [
  {
    /** Slug único por sesión: tema + día-mes-año + idioma. */
    slug: 'tecport-villari-02-06-2026-es',
    locale: 'es',
    /** Título único del webinar (H1); claves = idiomas de la UI. */
    heroTitle: {
      es: 'Monitoreo continuo de activos críticos en operaciones portuarias',
      en: 'Continuous monitoring of critical assets in port operations',
      pt: 'Monitoramento contínuo de ativos críticos em operações portuárias',
    },
    /** Nombre de la hoja en el spreadsheet de registros (mismo texto que la pestaña). */
    spreadsheetTab: 'Webinar ES 2 Junio 2026',
    presenter: 'Villari',
    displayTimeZone: 'America/Lima',
    timezoneLabel: '(GMT-5)',
    startsAt: '2026-06-02T09:00:00-05:00',
    endsAt: '2026-06-02T10:30:00-05:00',
    coverImage: coverJune3Es,
  },
  {
    slug: 'tecport-villari-11-06-2026-pt',
    locale: 'pt',
    heroTitle: {
      es: 'Monitoreo continuo de activos críticos en operaciones portuarias',
      en: 'Continuous monitoring of critical assets in port operations',
      pt: 'Monitoramento contínuo de ativos críticos em operações portuárias',
    },
    spreadsheetTab: 'Webinar PT 11 Junio 2026',
    presenter: 'Villari',
    displayTimeZone: 'America/Sao_Paulo',
    timezoneLabel: '(GMT-3)',
    startsAt: '2026-06-11T11:00:00-03:00',
    endsAt: '2026-06-11T12:30:00-03:00',
    coverImage: coverJune4Pt,
  },
  {
    slug: 'tecport-execute-sessions-15-07-2026-es',
    locale: 'es',
    /** TODO: reemplazar por el título/tema real cuando llegue el contenido. */
    heroTitle: {
      es: 'Tecport Execute Sessions',
      en: 'Tecport Execute Sessions',
      pt: 'Tecport Execute Sessions',
    },
    /** Sin publicar: solo tarjeta en el hub, la landing aún no tiene contenido. */
    comingSoon: true,
    spreadsheetTab: 'Webinar ES 15 Julio 2026',
    presenter: 'Tecport',
    displayTimeZone: 'America/Lima',
    timezoneLabel: '(GMT-5)',
    startsAt: '2026-07-15T09:00:00-05:00',
    endsAt: '2026-07-15T10:30:00-05:00',
    coverImage: coverJuly15Es,
  },
]

const bySlug = new Map(WEBINARS.map((w) => [w.slug, w]))

export function getWebinarBySlug(slug) {
  return bySlug.get(slug) ?? null
}

/** Zona usada al mostrar fecha/hora en la UI (por defecto Perú/Colombia). */
export function getWebinarDisplayTimeZone(webinar) {
  return webinar?.displayTimeZone ?? 'America/Lima'
}

export function listWebinars() {
  return [...WEBINARS]
}

/**
 * Próxima sesión futura por `startsAt`; si ya pasaron todas, devuelve la más temprana del calendario.
 * @param {typeof WEBINARS} webinars
 * @param {Date} [now]
 */
export function getNextUpcomingWebinar(webinars, now = new Date()) {
  const publishable = webinars.filter((w) => !w.comingSoon)
  if (!publishable.length) return null
  const nowMs = now.getTime()
  const sorted = [...publishable].sort((a, b) => new Date(a.startsAt) - new Date(b.startsAt))
  return sorted.find((w) => new Date(w.startsAt).getTime() > nowMs) ?? sorted[0]
}
