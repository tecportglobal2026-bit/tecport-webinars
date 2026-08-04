const DEFAULT_DISPLAY_TIME_ZONE = 'America/Lima'

/**
 * Día y mes abreviado para la franja lateral de la tarjeta (p. ej. 3 / JUN).
 * @param {string} isoString
 * @param {string} uiLocale Código i18n (`es`, `en`, `pt`)
 * @param {string} [timeZone]
 */
export function formatWebinarCardDateParts(isoString, uiLocale, timeZone = DEFAULT_DISPLAY_TIME_ZONE) {
  const date = new Date(isoString)
  const day = new Intl.DateTimeFormat(uiLocale, { day: 'numeric', timeZone }).format(date)
  const monthRaw = new Intl.DateTimeFormat(uiLocale, { month: 'short', timeZone }).format(date)
  const month = monthRaw.replace(/\./g, '').trim().toUpperCase()
  return { day, month }
}
