import { useState } from 'react'
import SettingsSectionNav from '../components/settings/SettingsSectionNav'
import SettingsPanel from '../components/settings/SettingsPanel'
import { useI18n } from '../hooks/useI18n'

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('profile')
  const { t } = useI18n()

  const sectionTitles = {
    profile: t('settings.profile'),
    workspace: t('settings.workspace'),
    appearance: t('settings.appearance'),
    notifications: t('settings.notifications'),
    security: t('settings.security'),
  }

  const sectionDescriptions = {
    profile: t('settings.profileDescription'),
    workspace: t('settings.workspaceDescription'),
    appearance: t('settings.appearanceDescription'),
    notifications: t('settings.notificationsDescription'),
    security: t('settings.securityDescription'),
  }

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-text-primary">{t('settings.title')}</h1>
        <p className="mt-0.5 text-sm text-text-tertiary">{t('settings.description')}</p>
      </div>

      {/* Settings layout */}
      <div className="flex flex-col gap-5 lg:flex-row">
        {/* Left sidebar navigation */}
        <div className="lg:w-56 lg:shrink-0">
          <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
            <SettingsSectionNav
              activeSection={activeSection}
              onSectionChange={setActiveSection}
            />
          </div>
        </div>

        {/* Right content panel */}
        <div className="flex-1 min-w-0">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-text-primary">{sectionTitles[activeSection]}</h2>
            <p className="mt-0.5 text-sm text-text-tertiary">{sectionDescriptions[activeSection]}</p>
          </div>
          <SettingsPanel activeSection={activeSection} />
        </div>
      </div>
    </div>
  )
}
