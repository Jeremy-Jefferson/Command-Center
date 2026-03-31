import { useI18n } from '../../hooks/useI18n'

export default function SettingsSectionNav({ activeSection, onSectionChange }) {
  const { t } = useI18n()

  const sections = [
    { id: 'profile', label: t('settings.profile'), icon: '👤' },
    { id: 'workspace', label: t('settings.workspace'), icon: '🏢' },
    { id: 'appearance', label: t('settings.appearance'), icon: '🎨' },
    { id: 'notifications', label: t('settings.notifications'), icon: '🔔' },
    { id: 'security', label: t('settings.security'), icon: '🔒' },
  ]

  return (
    <nav className="space-y-1">
      {sections.map((section) => (
        <button
          key={section.id}
          onClick={() => onSectionChange(section.id)}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
            activeSection === section.id
              ? 'bg-accent-subtle text-accent-primary'
              : 'text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
          }`}
        >
          <span className="text-base">{section.icon}</span>
          <span>{section.label}</span>
        </button>
      ))}
    </nav>
  )
}
