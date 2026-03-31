import { useEffect, useState } from 'react'
import { getLanguage, setLanguage as setLanguageUtil, LANGUAGES } from '../../utils/i18n'
import { t } from '../../i18n'
import { I18nContext } from '../../hooks/useI18n'

export function I18nProvider({ children }) {
  const [language, setLanguageState] = useState(getLanguage())

  useEffect(() => {
    setLanguageUtil(language)
  }, [language])

  const setLanguage = (newLanguage) => {
    setLanguageState(newLanguage)
  }

  return (
    <I18nContext.Provider value={{ language, setLanguage, languages: LANGUAGES, t }}>
      {children}
    </I18nContext.Provider>
  )
}


