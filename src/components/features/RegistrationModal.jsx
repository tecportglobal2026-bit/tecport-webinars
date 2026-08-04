import { useEffect, useMemo, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import PhoneInputLib from 'react-phone-input-2'
import esPhoneLang from 'react-phone-input-2/lang/es.json'
import ptPhoneLang from 'react-phone-input-2/lang/pt.json'
import 'react-phone-input-2/lib/style.css'
import { RegistrationSuccessPanel } from './RegistrationSuccessPanel'

/** CJS + Vite: el default a veces viene como `{ default: fn }`. */
const PhoneInput = PhoneInputLib.default ?? PhoneInputLib

const FORM_FIELDS = [
  { key: 'nombre', type: 'text', required: true, autoComplete: 'given-name', autoCapitalize: 'words' },
  { key: 'apellido', type: 'text', required: true, autoComplete: 'family-name', autoCapitalize: 'words' },
  { key: 'email', type: 'email', required: true, autoComplete: 'email' },
  { key: 'empresa', type: 'text', required: true, autoComplete: 'organization', autoCapitalize: 'words' },
  { key: 'cargo', type: 'text', required: true, autoComplete: 'organization-title', autoCapitalize: 'words' },
  { key: 'pais', type: 'text', required: true, autoComplete: 'country-name', autoCapitalize: 'words' },
  { key: 'telefono', type: 'tel', required: false, autoComplete: 'tel', inputMode: 'tel' },
]

const LATAM_PREFERRED = ['pe', 'cl', 'mx', 'co', 'ar', 'br', 'uy', 'py', 'bo', 'ec', 've', 'pa', 'cr', 'gt', 'hn', 'ni', 'sv', 'do']

const INPUT_BASE_CLASS =
  'h-9 w-full rounded-md border bg-white px-2.5 text-[14px] text-slate-900 placeholder:text-slate-500 outline-none transition-all focus:ring-2 focus:ring-brand-primary'

const INPUT_ERROR_CLASS = 'border-red-500 focus:ring-red-500'
const INPUT_DEFAULT_CLASS = 'border-slate-400'

export const RegistrationModal = ({
  isOpen,
  form,
  isSubmitting,
  registrationSucceeded,
  submitError,
  emailFieldError,
  onClose,
  onSubmit,
  onChangeField,
}) => {
  const { t, i18n } = useTranslation()
  const firstInputRef = useRef(null)
  const formTitleId = 'registration-modal-title'
  const formDescriptionId = 'registration-modal-description'
  const successTitleId = 'registration-success-title'
  const successDescriptionId = 'registration-success-description'

  const phoneLocalization = useMemo(() => {
    const base = i18n.language?.split('-')[0]
    if (base === 'pt') return ptPhoneLang
    if (base === 'es') return esPhoneLang
    return undefined
  }, [i18n.language])

  const defaultPhoneCountry = useMemo(() => {
    const base = i18n.language?.split('-')[0]
    if (base === 'pt') return 'br'
    return 'pe'
  }, [i18n.language])

  const phoneDigits = useMemo(() => form.telefono.replace(/\D/g, ''), [form.telefono])

  const fields = useMemo(
    () =>
      FORM_FIELDS.map((field) => ({
        ...field,
        id: `registration-${field.key}`,
        label: t(`form.fields.${field.key}`),
        placeholder: t(`form.placeholders.${field.key}`),
      })),
    [t],
  )
  const isFormComplete = useMemo(
    () => fields.filter((field) => field.required).every((field) => form[field.key].trim().length > 0),
    [fields, form],
  )

  const textFields = useMemo(() => fields.filter((field) => field.key !== 'telefono'), [fields])
  const telefonoField = useMemo(() => fields.find((field) => field.key === 'telefono'), [fields])

  useEffect(() => {
    if (!isOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen || registrationSucceeded) return
    firstInputRef.current?.focus()
  }, [isOpen, registrationSucceeded])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/55 p-2 backdrop-blur-[1px]"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={`flex min-h-full justify-center px-3 py-8 sm:px-4 sm:py-10 ${
          registrationSucceeded ? 'items-center' : 'items-start'
        }`}
      >
        {registrationSucceeded ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={successTitleId}
            aria-describedby={successDescriptionId}
            className="relative w-full max-w-[min(100%,22rem)] rounded-2xl border border-slate-200 bg-white px-6 pb-7 pt-10 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.25)] sm:max-w-md sm:px-8 sm:pb-8 sm:pt-11"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-3 top-3 rounded-md p-1.5 text-xl font-medium leading-none text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary sm:right-4 sm:top-4"
              aria-label={t('form.closeModal')}
            >
              ×
            </button>
            <RegistrationSuccessPanel
              onClose={onClose}
              titleId={successTitleId}
              descriptionId={successDescriptionId}
            />
          </div>
        ) : (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={formTitleId}
            aria-describedby={formDescriptionId}
            className="w-full max-w-5xl overflow-visible border border-slate-300 bg-gradient-to-b from-white to-slate-50 shadow-soft"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-4 py-3 sm:px-5 sm:py-4">
              <div className="min-w-0">
                <h3 id={formTitleId} className="forfuture-name text-3xl leading-none text-brand-primary">
                  {t('form.title')}
                </h3>
                <p id={formDescriptionId} className="mt-1 max-w-2xl text-base leading-6 text-slate-600">
                  {t('form.description')}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="shrink-0 p-1.5 text-2xl font-medium leading-none text-brand-primary transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                aria-label={t('form.closeModal')}
              >
                ×
              </button>
            </div>

            <form onSubmit={onSubmit} className="grid gap-2.5 px-4 py-3 sm:px-5 sm:py-4 md:grid-cols-4">
            {textFields.map((field, index) => (
              <label key={field.key} htmlFor={field.id} className={field.colSpan || ''}>
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                  {field.label}
                  {field.required ? ' *' : ''}
                </span>
                <input
                  ref={index === 0 ? firstInputRef : null}
                  id={field.id}
                  type={field.type}
                  required={field.required}
                  autoComplete={field.autoComplete}
                  autoCapitalize={field.autoCapitalize}
                  inputMode={field.inputMode}
                  placeholder={field.placeholder}
                  value={form[field.key]}
                  onChange={(event) => onChangeField(field.key, event.target.value)}
                  aria-invalid={field.key === 'email' && Boolean(emailFieldError)}
                  aria-describedby={field.key === 'email' && emailFieldError ? 'registration-email-error' : undefined}
                  className={`${INPUT_BASE_CLASS} ${
                    field.key === 'email' && emailFieldError ? INPUT_ERROR_CLASS : INPUT_DEFAULT_CLASS
                  }`}
                />
                {field.key === 'email' && emailFieldError ? (
                  <p id="registration-email-error" className="mt-1.5 text-sm font-medium text-red-600" role="alert">
                    {emailFieldError}
                  </p>
                ) : null}
                {field.key === 'email' ? <p className="mt-1 text-[11px] text-slate-600">{t('form.emailHint')}</p> : null}
              </label>
            ))}

            {telefonoField ? (
              <div className="relative z-[5] md:col-span-2">
                <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-700">
                  {telefonoField.label}
                </span>
                <PhoneInput
                  country={defaultPhoneCountry}
                  value={phoneDigits}
                  onChange={(digits) => onChangeField('telefono', digits ? `+${digits}` : '')}
                  enableSearch
                  autocompleteSearch
                  preferredCountries={LATAM_PREFERRED}
                  localization={phoneLocalization}
                  searchPlaceholder={t('form.phoneSearchPlaceholder')}
                  searchNotFound={t('form.phoneSearchNotFound')}
                  placeholder={telefonoField.placeholder}
                  containerClass="registration-phone-input"
                  inputClass="registration-phone-input__field"
                  buttonClass="registration-phone-input__btn"
                  dropdownClass="registration-phone-input__dropdown"
                  searchClass="registration-phone-input__search"
                  inputProps={{
                    id: telefonoField.id,
                    name: 'telefono',
                    autoComplete: telefonoField.autoComplete,
                    inputMode: telefonoField.inputMode,
                    'aria-label': telefonoField.label,
                  }}
                />
              </div>
            ) : null}

            <div className="md:col-span-2">
              <p className="text-[11px] leading-relaxed text-slate-600">{t('form.legal')}</p>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting || !isFormComplete}
                className={`btn-modal-submit h-10 w-full text-sm font-semibold uppercase tracking-wide ${
                  isFormComplete
                    ? ''
                    : 'border-brand-primary bg-white text-brand-primary'
                } disabled:cursor-not-allowed disabled:opacity-70`}
              >
                {isSubmitting ? t('form.submitting') : t('form.submit')}
              </button>
            </div>

            {submitError ? (
              <p className="md:col-span-4 border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                {submitError}
              </p>
            ) : null}
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
