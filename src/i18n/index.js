// Internationalization (i18n) system

const translations = {
  en: {
    common: {
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create',
      search: 'Search',
      filter: 'Filter',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      confirm: 'Confirm',
      back: 'Back',
      next: 'Next',
      previous: 'Previous',
      close: 'Close',
      submit: 'Submit',
      reset: 'Reset',
      yes: 'Yes',
      no: 'No',
    },
    nav: {
      dashboard: 'Dashboard',
      analytics: 'Analytics',
      projects: 'Projects',
      team: 'Team',
      billing: 'Billing',
      settings: 'Settings',
    },
    dashboard: {
      title: 'Dashboard',
      welcome: 'Welcome back',
      kpi: {
        revenue: 'Total Revenue',
        users: 'Active Users',
        projects: 'Active Projects',
        conversion: 'Conversion Rate',
      },
      recentActivity: 'Recent Activity',
      activeProjects: 'Active Projects',
      alerts: 'Alerts & Tasks',
      transactions: 'Recent Transactions',
    },
    analytics: {
      title: 'Analytics',
      revenue: 'Revenue Overview',
      userGrowth: 'User Growth',
      sessions: 'Weekly Sessions',
      trafficSources: 'Traffic Sources',
      topPages: 'Top Pages',
    },
    projects: {
      title: 'Projects',
      newProject: 'New Project',
      status: {
        active: 'Active',
        completed: 'Completed',
        atRisk: 'At Risk',
      },
      priority: {
        high: 'High',
        medium: 'Medium',
        low: 'Low',
      },
      progress: 'Progress',
      budget: 'Budget',
      spent: 'Spent',
      dueDate: 'Due Date',
      team: 'Team',
    },
    team: {
      title: 'Team',
      inviteMember: 'Invite Member',
      online: 'Online',
      offline: 'Offline',
      away: 'Away',
      tasksCompleted: 'Tasks Completed',
      activeTasks: 'Active Tasks',
    },
    billing: {
      title: 'Billing',
      currentPlan: 'Current Plan',
      upgrade: 'Upgrade Plan',
      paymentMethod: 'Payment Method',
      usage: 'Usage & Limits',
      invoices: 'Invoice History',
      breakdown: 'Billing Breakdown',
    },
    settings: {
      title: 'Settings',
      profile: 'Profile',
      workspace: 'Workspace',
      notifications: 'Notifications',
      security: 'Security',
      save: 'Save Changes',
    },
    auth: {
      login: 'Sign In',
      logout: 'Sign Out',
      email: 'Email',
      password: 'Password',
      forgotPassword: 'Forgot Password?',
      rememberMe: 'Remember me',
    },
    errors: {
      generic: 'An error occurred',
      network: 'Network error',
      unauthorized: 'Unauthorized',
      notFound: 'Not found',
      validation: 'Validation error',
    },
  },
  es: {
    common: {
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      edit: 'Editar',
      create: 'Crear',
      search: 'Buscar',
      filter: 'Filtrar',
      loading: 'Cargando...',
      error: 'Error',
      success: 'Éxito',
      confirm: 'Confirmar',
      back: 'Atrás',
      next: 'Siguiente',
      previous: 'Anterior',
      close: 'Cerrar',
      submit: 'Enviar',
      reset: 'Restablecer',
      yes: 'Sí',
      no: 'No',
    },
    nav: {
      dashboard: 'Panel',
      analytics: 'Análisis',
      projects: 'Proyectos',
      team: 'Equipo',
      billing: 'Facturación',
      settings: 'Configuración',
    },
    dashboard: {
      title: 'Panel',
      welcome: 'Bienvenido de nuevo',
      kpi: {
        revenue: 'Ingresos Totales',
        users: 'Usuarios Activos',
        projects: 'Proyectos Activos',
        conversion: 'Tasa de Conversión',
      },
      recentActivity: 'Actividad Reciente',
      activeProjects: 'Proyectos Activos',
      alerts: 'Alertas y Tareas',
      transactions: 'Transacciones Recientes',
    },
    analytics: {
      title: 'Análisis',
      revenue: 'Resumen de Ingresos',
      userGrowth: 'Crecimiento de Usuarios',
      sessions: 'Sesiones Semanales',
      trafficSources: 'Fuentes de Tráfico',
      topPages: 'Páginas Principales',
    },
    projects: {
      title: 'Proyectos',
      newProject: 'Nuevo Proyecto',
      status: {
        active: 'Activo',
        completed: 'Completado',
        atRisk: 'En Riesgo',
      },
      priority: {
        high: 'Alta',
        medium: 'Media',
        low: 'Baja',
      },
      progress: 'Progreso',
      budget: 'Presupuesto',
      spent: 'Gastado',
      dueDate: 'Fecha de Entrega',
      team: 'Equipo',
    },
    team: {
      title: 'Equipo',
      inviteMember: 'Invitar Miembro',
      online: 'En línea',
      offline: 'Desconectado',
      away: 'Ausente',
      tasksCompleted: 'Tareas Completadas',
      activeTasks: 'Tareas Activas',
    },
    billing: {
      title: 'Facturación',
      currentPlan: 'Plan Actual',
      upgrade: 'Mejorar Plan',
      paymentMethod: 'Método de Pago',
      usage: 'Uso y Límites',
      invoices: 'Historial de Facturas',
      breakdown: 'Desglose de Facturación',
    },
    settings: {
      title: 'Configuración',
      profile: 'Perfil',
      workspace: 'Espacio de Trabajo',
      notifications: 'Notificaciones',
      security: 'Seguridad',
      save: 'Guardar Cambios',
    },
    auth: {
      login: 'Iniciar Sesión',
      logout: 'Cerrar Sesión',
      email: 'Correo Electrónico',
      password: 'Contraseña',
      forgotPassword: '¿Olvidaste tu Contraseña?',
      rememberMe: 'Recordarme',
    },
    errors: {
      generic: 'Ocurrió un error',
      network: 'Error de red',
      unauthorized: 'No autorizado',
      notFound: 'No encontrado',
      validation: 'Error de validación',
    },
  },
  fr: {
    common: {
      save: 'Enregistrer',
      cancel: 'Annuler',
      delete: 'Supprimer',
      edit: 'Modifier',
      create: 'Créer',
      search: 'Rechercher',
      filter: 'Filtrer',
      loading: 'Chargement...',
      error: 'Erreur',
      success: 'Succès',
      confirm: 'Confirmer',
      back: 'Retour',
      next: 'Suivant',
      previous: 'Précédent',
      close: 'Fermer',
      submit: 'Soumettre',
      reset: 'Réinitialiser',
      yes: 'Oui',
      no: 'Non',
    },
    nav: {
      dashboard: 'Tableau de Bord',
      analytics: 'Analytique',
      projects: 'Projets',
      team: 'Équipe',
      billing: 'Facturation',
      settings: 'Paramètres',
    },
    dashboard: {
      title: 'Tableau de Bord',
      welcome: 'Bon retour',
      kpi: {
        revenue: 'Revenu Total',
        users: 'Utilisateurs Actifs',
        projects: 'Projets Actifs',
        conversion: 'Taux de Conversion',
      },
      recentActivity: 'Activité Récente',
      activeProjects: 'Projets Actifs',
      alerts: 'Alertes et Tâches',
      transactions: 'Transactions Récentes',
    },
    analytics: {
      title: 'Analytique',
      revenue: 'Aperçu des Revenus',
      userGrowth: 'Croissance des Utilisateurs',
      sessions: 'Sessions Hebdomadaires',
      trafficSources: 'Sources de Trafic',
      topPages: 'Pages Principales',
    },
    projects: {
      title: 'Projets',
      newProject: 'Nouveau Projet',
      status: {
        active: 'Actif',
        completed: 'Terminé',
        atRisk: 'À Risque',
      },
      priority: {
        high: 'Haute',
        medium: 'Moyenne',
        low: 'Basse',
      },
      progress: 'Progression',
      budget: 'Budget',
      spent: 'Dépensé',
      dueDate: 'Date d\'Échéance',
      team: 'Équipe',
    },
    team: {
      title: 'Équipe',
      inviteMember: 'Inviter un Membre',
      online: 'En ligne',
      offline: 'Hors ligne',
      away: 'Absent',
      tasksCompleted: 'Tâches Terminées',
      activeTasks: 'Tâches Actives',
    },
    billing: {
      title: 'Facturation',
      currentPlan: 'Plan Actuel',
      upgrade: 'Mettre à Niveau',
      paymentMethod: 'Méthode de Paiement',
      usage: 'Utilisation et Limites',
      invoices: 'Historique des Factures',
      breakdown: 'Répartition de la Facturation',
    },
    settings: {
      title: 'Paramètres',
      profile: 'Profil',
      workspace: 'Espace de Travail',
      notifications: 'Notifications',
      security: 'Sécurité',
      save: 'Enregistrer les Modifications',
    },
    auth: {
      login: 'Se Connecter',
      logout: 'Se Déconnecter',
      email: 'E-mail',
      password: 'Mot de Passe',
      forgotPassword: 'Mot de Passe Oublié?',
      rememberMe: 'Se souvenir de moi',
    },
    errors: {
      generic: 'Une erreur s\'est produite',
      network: 'Erreur réseau',
      unauthorized: 'Non autorisé',
      notFound: 'Non trouvé',
      validation: 'Erreur de validation',
    },
  },
}

// Get browser language
export function getBrowserLanguage() {
  return navigator.language.split('-')[0] || 'en'
}

// Get stored language
export function getStoredLanguage() {
  return localStorage.getItem('language') || getBrowserLanguage()
}

// Set language
export function setLanguage(lang) {
  localStorage.setItem('language', lang)
  document.documentElement.lang = lang
}

// Get translation
export function t(key, lang = null) {
  const currentLang = lang || getStoredLanguage()
  const keys = key.split('.')
  let value = translations[currentLang]

  for (const k of keys) {
    if (value && typeof value === 'object') {
      value = value[k]
    } else {
      return key // Return key if translation not found
    }
  }

  return value || key
}

// Format number based on locale
export function formatNumber(number, locale = null) {
  const currentLocale = locale || getStoredLanguage()
  return new Intl.NumberFormat(currentLocale).format(number)
}

// Format currency based on locale
export function formatCurrency(amount, currency = 'USD', locale = null) {
  const currentLocale = locale || getStoredLanguage()
  return new Intl.NumberFormat(currentLocale, {
    style: 'currency',
    currency,
  }).format(amount)
}

// Format date based on locale
export function formatDate(date, options = {}, locale = null) {
  const currentLocale = locale || getStoredLanguage()
  return new Intl.DateTimeFormat(currentLocale, options).format(new Date(date))
}

// Format relative time
export function formatRelativeTime(date, locale = null) {
  const currentLocale = locale || getStoredLanguage()
  const rtf = new Intl.RelativeTimeFormat(currentLocale, { numeric: 'auto' })
  const diff = new Date(date) - new Date()
  const diffDays = Math.ceil(diff / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return rtf.format(0, 'day')
  if (diffDays === 1) return rtf.format(1, 'day')
  if (diffDays === -1) return rtf.format(-1, 'day')
  if (diffDays > 0) return rtf.format(diffDays, 'day')
  return rtf.format(diffDays, 'day')
}

// Get available languages
export function getAvailableLanguages() {
  return Object.keys(translations).map((code) => ({
    code,
    name: new Intl.DisplayNames([code], { type: 'language' }).of(code),
  }))
}

// Initialize i18n
export function initI18n() {
  const lang = getStoredLanguage()
  setLanguage(lang)
  return lang
}
