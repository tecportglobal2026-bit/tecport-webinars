// Email validation policy for registrations.
// - 'lenient'  : only checks basic email format (recommended for public webinars)
// - 'moderate' : rejects well-known free providers (Yahoo, Hotmail, Outlook, etc.)
// - 'strict'   : corporate-only (rejects free providers and common academic domains like .edu/.ac.uk)

export const EMAIL_VALIDATION_POLICY = 'lenient'
