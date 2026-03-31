/**
 * Theme Management System
 * Provides comprehensive theme management with light/dark mode support,
 * custom themes, persistence, and CSS variable management.
 */

const THEME_STORAGE_KEY = 'app-theme';
export const THEMES = {
  light: {
    name: 'light',
    colors: {
      primary: '#3b82f6',
      secondary: '#6366f1',
      accent: '#8b5cf6',
      background: '#ffffff',
      surface: '#f8fafc',
      text: '#1e293b',
      textSecondary: '#64748b',
      border: '#e2e8f0',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#06b6d4',
    },
    shadows: {
      sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
    },
  },
  dark: {
    name: 'dark',
    colors: {
      primary: '#60a5fa',
      secondary: '#818cf8',
      accent: '#a78bfa',
      background: '#0f172a',
      surface: '#1e293b',
      text: '#f1f5f9',
      textSecondary: '#94a3b8',
      border: '#334155',
      success: '#34d399',
      warning: '#fbbf24',
      error: '#f87171',
      info: '#22d3ee',
    },
    shadows: {
      sm: '0 1px 2px 0 rgb(0 0 0 / 0.3)',
      md: '0 4px 6px -1px rgb(0 0 0 / 0.4)',
      lg: '0 10px 15px -3px rgb(0 0 0 / 0.5)',
    },
  },
};

let currentTheme = THEMES.light;
let customThemes = {};
let themeListeners = [];

/**
 * Get the current theme
 * @returns {Object} Current theme object
 */
export function getTheme() {
  return currentTheme;
}

/**
 * Set the theme
 * @param {string} themeName - Name of the theme to set
 */
export function setTheme(themeName) {
  const theme = THEMES[themeName] || customThemes[themeName];
  if (!theme) {
    console.warn(`Theme "${themeName}" not found`);
    return;
  }

  currentTheme = theme;
  applyTheme(theme);
  saveThemePreference(themeName);
  notifyListeners();
}

/**
 * Apply theme to the document
 * @param {Object} theme - Theme object to apply
 */
function applyTheme(theme) {
  const root = document.documentElement;

  // Apply colors as CSS variables
  Object.entries(theme.colors).forEach(([key, value]) => {
    root.style.setProperty(`--color-${key}`, value);
  });

  // Apply shadows as CSS variables
  Object.entries(theme.shadows).forEach(([key, value]) => {
    root.style.setProperty(`--shadow-${key}`, value);
  });

  // Set data attribute for CSS selectors
  root.setAttribute('data-theme', theme.name);
}

/**
 * Save theme preference to storage
 * @param {string} themeName - Name of the theme to save
 */
function saveThemePreference(themeName) {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, themeName);
  } catch (error) {
    console.error('Failed to save theme preference:', error);
  }
}

/**
 * Load theme preference from storage
 * @returns {string|null} Saved theme name or null
 */
export function loadThemePreference() {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY);
  } catch (error) {
    console.error('Failed to load theme preference:', error);
    return null;
  }
}

/**
 * Initialize theme system
 */
export function initTheme() {
  const savedTheme = loadThemePreference();
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const defaultTheme = savedTheme || (prefersDark ? 'dark' : 'light');

  setTheme(defaultTheme);

  // Listen for system theme changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!loadThemePreference()) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
}

/**
 * Create a custom theme
 * @param {string} name - Theme name
 * @param {Object} themeConfig - Theme configuration
 */
export function createCustomTheme(name, themeConfig) {
  customThemes[name] = {
    name,
    colors: { ...THEMES.light.colors, ...themeConfig.colors },
    shadows: { ...THEMES.light.shadows, ...themeConfig.shadows },
  };
}

/**
 * Get all available themes
 * @returns {Object} All themes (built-in and custom)
 */
export function getAllThemes() {
  return { ...THEMES, ...customThemes };
}

/**
 * Toggle between light and dark themes
 */
export function toggleTheme() {
  const newTheme = currentTheme.name === 'light' ? 'dark' : 'light';
  setTheme(newTheme);
}

/**
 * Subscribe to theme changes
 * @param {Function} listener - Callback function
 * @returns {Function} Unsubscribe function
 */
export function subscribeToThemeChanges(listener) {
  themeListeners.push(listener);
  return () => {
    themeListeners = themeListeners.filter((l) => l !== listener);
  };
}

/**
 * Notify all listeners of theme change
 */
function notifyListeners() {
  themeListeners.forEach((listener) => listener(currentTheme));
}

/**
 * Generate color palette from a base color
 * @param {string} baseColor - Hex color code
 * @returns {Object} Generated color palette
 */
export function generateColorPalette(baseColor) {
  // Simple palette generation - in production, use a proper color library
  const hex = baseColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);

  return {
    50: `rgba(${r}, ${g}, ${b}, 0.1)`,
    100: `rgba(${r}, ${g}, ${b}, 0.2)`,
    200: `rgba(${r}, ${g}, ${b}, 0.3)`,
    300: `rgba(${r}, ${g}, ${b}, 0.4)`,
    400: `rgba(${r}, ${g}, ${b}, 0.5)`,
    500: baseColor,
    600: `rgba(${Math.max(0, r - 30)}, ${Math.max(0, g - 30)}, ${Math.max(0, b - 30)}, 1)`,
    700: `rgba(${Math.max(0, r - 60)}, ${Math.max(0, g - 60)}, ${Math.max(0, b - 60)}, 1)`,
    800: `rgba(${Math.max(0, r - 90)}, ${Math.max(0, g - 90)}, ${Math.max(0, b - 90)}, 1)`,
    900: `rgba(${Math.max(0, r - 120)}, ${Math.max(0, g - 120)}, ${Math.max(0, b - 120)}, 1)`,
  };
}

/**
 * Export theme configuration
 * @param {string} themeName - Name of theme to export
 * @returns {string} JSON string of theme configuration
 */
export function exportTheme(themeName) {
  const theme = THEMES[themeName] || customThemes[themeName];
  if (!theme) {
    throw new Error(`Theme "${themeName}" not found`);
  }
  return JSON.stringify(theme, null, 2);
}

/**
 * Import theme configuration
 * @param {string} themeJson - JSON string of theme configuration
 */
export function importTheme(themeJson) {
  try {
    const theme = JSON.parse(themeJson);
    if (!theme.name || !theme.colors) {
      throw new Error('Invalid theme format');
    }
    createCustomTheme(theme.name, theme);
    return theme.name;
  } catch (error) {
    console.error('Failed to import theme:', error);
    throw error;
  }
}

/**
 * Check if current theme is dark
 * @returns {boolean} True if dark theme is active
 */
export function isDarkTheme() {
  return currentTheme.name === 'dark';
}

/**
 * Get CSS variable value
 * @param {string} variableName - CSS variable name
 * @returns {string} CSS variable value
 */
export function getCSSVariable(variableName) {
  return getComputedStyle(document.documentElement).getPropertyValue(variableName);
}

export default {
  getTheme,
  setTheme,
  initTheme,
  createCustomTheme,
  getAllThemes,
  toggleTheme,
  subscribeToThemeChanges,
  generateColorPalette,
  exportTheme,
  importTheme,
  isDarkTheme,
  getCSSVariable,
  loadThemePreference,
};
