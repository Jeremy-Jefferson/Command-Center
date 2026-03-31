import { useEffect, useState } from 'react'
import { getTheme, setTheme as setThemeUtil, THEMES } from '../../utils/theme'
import { ThemeContext } from '../../hooks/useTheme'

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(getTheme().name)

  useEffect(() => {
    setThemeUtil(theme)
  }, [theme])

  const setTheme = (newTheme) => {
    setThemeState(newTheme)
  }

  const toggleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}


