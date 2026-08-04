/**
 * Email validation utilities supporting multiple policies.
 * Policies:
 * - 'lenient'  : accept any well-formed email (recommended for public webinars)
 * - 'moderate' : reject popular free providers (hotmail, yahoo, outlook, etc.)
 * - 'strict'   : corporate-only (also reject common academic domains)
 */
const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'hotmail.com',
  'hotmail.es',
  'outlook.com',
  'outlook.es',
  'live.com',
  'live.com.ar',
  'msn.com',
  'yahoo.com',
  'yahoo.es',
  'yahoo.com.ar',
  'yahoo.co.uk',
  'ymail.com',
  'icloud.com',
  'me.com',
  'mac.com',
  'protonmail.com',
  'proton.me',
  'aol.com',
  'gmx.com',
  'gmx.de',
  'mail.com',
  'yandex.com',
  'yandex.ru',
  'qq.com',
  '163.com',
  '126.com',
  'hey.com',
  'fastmail.com',
])

const isYahooFamily = (domain) => domain.startsWith('yahoo.')
const isHotmailFamily = (domain) => domain.startsWith('hotmail.')

/**
 * Check basic email format and extract domain.
 * @returns {{ok: boolean, domain?: string}}
 */
const parseEmail = (email) => {
  const trimmed = String(email || '').trim().toLowerCase()
  const match = trimmed.match(/^[^\s@]+@([^\s@]+)$/)
  if (!match) return { ok: false }
  return { ok: true, domain: match[1] }
}

/**
 * Validate an email address according to the provided policy.
 * @param {string} email
 * @param {'lenient'|'moderate'|'strict'} policy
 * @returns {boolean}
 */
export const isValidRegistrationEmail = (email, policy = 'lenient') => {
  const parsed = parseEmail(email)
  if (!parsed.ok) return false
  const domain = parsed.domain

  if (policy === 'lenient') {
    return true
  }

  // moderate: reject well-known free providers
  if (policy === 'moderate') {
    if (FREE_EMAIL_DOMAINS.has(domain)) return false
    if (isYahooFamily(domain) || isHotmailFamily(domain)) return false
    return true
  }

  // strict: corporate-only (reject free providers and common academic domains)
  if (policy === 'strict') {
    if (FREE_EMAIL_DOMAINS.has(domain)) return false
    if (isYahooFamily(domain) || isHotmailFamily(domain)) return false
    if (domain.endsWith('.edu') || domain.includes('.edu.') || domain.endsWith('.edu.co')) return false
    if (domain.endsWith('.ac.uk') || domain.endsWith('.sch.uk')) return false
    return true
  }

  // unknown policy: fallback to lenient
  return true
}

// Backwards-compatible alias for existing callers that expected corporate-only check
export const isCorporateEmail = (email) => isValidRegistrationEmail(email, 'strict')
