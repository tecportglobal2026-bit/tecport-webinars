import { useTranslation } from 'react-i18next'
import logoWhite from '../../assets/Logo-blanco.webp'

export const Footer = ({ sections = [] }) => {
  const { t } = useTranslation()

  return (
    <footer className="mt-12 bg-brand-primary text-white md:mt-16">
      <div className="container grid max-w-6xl grid-cols-1 gap-8 pb-8 pt-10 sm:grid-cols-2 md:grid-cols-4 md:pb-7">
        <div className="md:pr-6">
          <img src={logoWhite} alt="Tecport" className="h-10 w-auto object-contain" />
          <p className="mt-4 font-['Inter'] text-xs leading-5 font-normal text-white/90">{t('footer.brand')}</p>
        </div>
        <div>
          <p className="mb-2 font-['Poppins'] text-sm font-medium leading-5 text-white">{t('footer.quickLinks')}</p>
          <ul className="space-y-1.5">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="font-['Inter'] text-xs leading-5 font-normal uppercase text-white/90 hover:text-white">
                  {t(section.key)}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-2 font-['Poppins'] text-sm font-medium leading-5 text-white">{t('footer.contact')}</p>
          <p className="font-['Inter'] text-xs leading-5 font-normal text-white/90">✆ +1 305 3604679</p>
          <p className="mt-1 font-['Inter'] text-xs leading-5 font-normal text-white/90">✉ Sales@tecportglobal.com</p>
        </div>
        <div>
          <p className="mb-2 font-['Poppins'] text-sm font-medium leading-5 text-white">{t('footer.location')}</p>
          <p className="font-['Inter'] text-xs leading-5 font-normal text-white/90">◈ Columbus Center One Alhambra Plaza, Coral Gables, FL 33134 EE. UU.</p>
        </div>
      </div>
      <p className="border-t border-white/15 py-4 text-center font-['Inter'] text-xs leading-5 font-normal text-white/90">
        © {new Date().getFullYear()} TECPORT. {t('footer.rights')}
      </p>
    </footer>
  )
}
