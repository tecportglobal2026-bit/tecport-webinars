import { COUNTDOWN_KEYS } from '../../constants/countdown'

/**
 * @param {{ countdown: Record<string, string>, tCountdown: (k: string) => string, layout?: 'hub' | 'webinar' }} props
 * `webinar`: círculos y etiquetas un poco más grandes en móvil (legibilidad en panel estrecho).
 */
export function HeroCountdown({ countdown, tCountdown, layout = 'hub' }) {
  const webinar = layout === 'webinar'

  return (
    <div
      className={
        webinar
          ? 'mx-auto flex w-full max-w-full justify-center gap-2 px-0.5 sm:max-w-lg sm:gap-2 md:max-w-xl md:gap-3'
          : 'mx-auto flex w-full max-w-[22rem] justify-center gap-1.5 sm:max-w-lg sm:gap-2 md:max-w-xl md:gap-3'
      }
    >
      {COUNTDOWN_KEYS.map((key) => (
        <div key={key} className="flex min-w-0 flex-1 flex-col items-center text-center">
          <div
            className={
              webinar
                ? 'flex aspect-square w-full max-w-[min(5.75rem,22vw+2.25rem)] items-center justify-center rounded-full border border-white/55 bg-white/12 sm:max-w-[4.1rem] md:h-[74px] md:max-w-[74px] md:w-[74px] md:border-white/50 md:bg-white/10'
                : 'flex aspect-square w-full max-w-[4.5rem] items-center justify-center rounded-full border border-white/50 bg-white/10 sm:max-w-[4.1rem] md:h-[74px] md:max-w-[74px] md:w-[74px]'
            }
          >
            <p
              className={
                webinar
                  ? 'font-heading text-[1.625rem] font-semibold leading-none sm:text-2xl md:text-[38px] md:font-bold'
                  : 'font-heading text-[1.75rem] font-semibold leading-none sm:text-2xl md:text-[38px] md:font-bold'
              }
            >
              {countdown[key]}
            </p>
          </div>
          <p
            className={
              webinar
                ? 'mt-2 max-w-full px-0.5 text-[10px] font-medium uppercase leading-tight tracking-wide text-white sm:text-[10px] md:mt-2 md:text-xs'
                : 'mt-1.5 max-w-full px-0.5 text-[9px] font-medium uppercase leading-[1.15] tracking-wider text-white/90 sm:text-[10px] md:mt-2 md:text-xs'
            }
          >
            {tCountdown(`countdown.${key}`)}
          </p>
        </div>
      ))}
    </div>
  )
}
