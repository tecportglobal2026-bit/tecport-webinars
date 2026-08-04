import { useEffect, useRef } from 'react'
import { useTranslation } from 'react-i18next'
import checkIllustration from '../../assets/webinars/check.webp'

/**
 * Contenido centrado del modal compacto de confirmación de registro.
 * @param {{ onClose: () => void; titleId: string; descriptionId: string }} props
 */
export function RegistrationSuccessPanel({ onClose, titleId, descriptionId }) {
  const { t } = useTranslation()
  const closeButtonRef = useRef(null)

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  return (
    <div className="flex flex-col items-center gap-4 px-1 pb-1 pt-1 text-center sm:gap-5" role="status" aria-live="polite" aria-atomic="true">
      <img
        src={checkIllustration}
        alt=""
        width={208}
        height={208}
        decoding="async"
        className="h-44 w-44 shrink-0 object-contain sm:h-52 sm:w-52"
      />
      <div className="flex w-full flex-col gap-2 text-pretty">
        <h3 id={titleId} className="text-base font-semibold leading-snug tracking-tight text-brand-primary sm:text-[1.0625rem]">
          {t('form.registrationSentTitle')}
        </h3>
        <p id={descriptionId} className="text-xs leading-relaxed text-slate-600 sm:text-[13px]">
          {t('form.registrationSentEmailHint')}
        </p>
      </div>
      <button
        ref={closeButtonRef}
        type="button"
        onClick={onClose}
        className="btn-modal-submit mt-0.5 min-h-[44px] w-full max-w-[14rem] px-5 py-2.5 text-sm font-semibold tracking-wide sm:text-[0.9375rem]"
      >
        {t('form.registrationSentCta')}
      </button>
    </div>
  )
}
