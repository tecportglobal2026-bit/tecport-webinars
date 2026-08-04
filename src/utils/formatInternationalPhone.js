/**
 * Códigos ITU de 3 dígitos (como prefijo tras "+"). Evita cortar mal números tipo +351…
 * Añade aquí códigos raros si ves un país mal partido.
 */
const CALLING_CODE_3 = new Set([
  '350',
  '351',
  '352',
  '353',
  '354',
  '355',
  '356',
  '357',
  '358',
  '359',
  '370',
  '371',
  '372',
  '373',
  '374',
  '375',
  '376',
  '377',
  '378',
  '379',
  '380',
  '381',
  '382',
  '383',
  '385',
  '386',
  '387',
  '389',
  '420',
  '421',
  '423',
  '502',
  '503',
  '504',
  '505',
  '506',
  '507',
  '508',
  '509',
  '590',
  '591',
  '592',
  '593',
  '594',
  '595',
  '596',
  '597',
  '598',
  '599',
  '852',
  '853',
  '855',
  '856',
  '880',
  '886',
  '960',
  '961',
  '962',
  '963',
  '964',
  '965',
  '966',
  '967',
  '968',
  '970',
  '971',
  '972',
  '973',
  '974',
  '975',
  '976',
  '977',
  '992',
  '993',
  '994',
  '995',
  '996',
  '998',
])

/**
 * Devuelve teléfono en forma legible `+CC NNN…` para hojas de cálculo (sin forzar comilla inicial;
 * Apps Script puede seguir anteponiendo ' para tipo texto).
 * Idempotente si ya viene bien espaciado.
 * @param {string | null | undefined} raw
 * @returns {string}
 */
export function formatInternationalPhoneDisplay(raw) {
  if (raw == null) return ''
  const trimmed = String(raw).trim()
  if (!trimmed) return ''

  const compact = trimmed.replace(/[\s().-]/g, '')
  if (!compact.startsWith('+')) return trimmed

  const body = compact.slice(1)
  if (!/^\d+$/.test(body)) return trimmed

  let cc = ''
  let national = ''

  const tri = body.slice(0, 3)
  if (body.length > 3 && CALLING_CODE_3.has(tri)) {
    cc = tri
    national = body.slice(3)
  }

  if (!cc && body.startsWith('1') && body.length === 11) {
    cc = '1'
    national = body.slice(1)
  }

  if (!cc && body.startsWith('7') && body.length === 11) {
    cc = '7'
    national = body.slice(1)
  }

  if (!cc && body.length >= 4) {
    cc = body.slice(0, 2)
    national = body.slice(2)
  }

  if (!cc) return trimmed

  return `+${cc} ${national}`.trim()
}
