const DEFAULT_DISPLAY_TIME_ZONE = 'America/Lima'

/**
 * Fecha larga sin hora (hero, fichas).
 * @param {string} isoString
 * @param {string} uiLocale
 * @param {string} [timeZone]
 */
export function formatWebinarEventDateLong(isoString, uiLocale, timeZone = DEFAULT_DISPLAY_TIME_ZONE) {
  return new Intl.DateTimeFormat(uiLocale, {
    dateStyle: 'long',
    timeZone,
  }).format(new Date(isoString))
}

/**
 * Hora local corta en la zona anunciada del evento.
 * @param {string} isoString
 * @param {string} uiLocale
 * @param {string} [timeZone]
 */
export function formatWebinarEventTimeShort(isoString, uiLocale, timeZone = DEFAULT_DISPLAY_TIME_ZONE) {
  return new Intl.DateTimeFormat(uiLocale, {
    timeStyle: 'short',
    timeZone,
  }).format(new Date(isoString))
}

/**
 * Fecha/hora legible para hero y tarjetas (respeta el idioma de UI).
 * @param {string} isoString
 * @param {string} uiLocale Código i18n (`es`, `en`, `pt`)
 * @param {string} [timeZone]
 */
export function formatWebinarSchedule(isoString, uiLocale, timeZone = DEFAULT_DISPLAY_TIME_ZONE) {
  const date = new Date(isoString)
  return new Intl.DateTimeFormat(uiLocale, {
    dateStyle: 'long',
    timeStyle: 'short',
    timeZone,
  }).format(date)
}
