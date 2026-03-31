import { useState } from 'react'
import { Button } from '../ui'
import ToggleRow from './ToggleRow'
import { useTheme } from '../../hooks/useTheme'
import { THEMES } from '../../utils/theme'
import { useI18n } from '../../hooks/useI18n'

function ProfileSection() {
  const { t } = useI18n()
  const [formData, setFormData] = useState({
    fullName: 'John Doe',
    email: 'john@company.com',
    role: 'Admin',
    title: 'Engineering Manager',
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      {/* Avatar */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-hover text-xl font-medium text-white ring-2 ring-accent-primary/20">
            JD
          </div>
          <div className="absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-2 border-bg-secondary bg-status-success" />
        </div>
        <div>
          <Button variant="secondary" size="sm">{t('settings.changeAvatar')}</Button>
          <p className="mt-1 text-[10px] text-text-muted">{t('settings.avatarHint')}</p>
        </div>
      </div>

      {/* Form fields */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.fullName')}</label>
          <input
            type="text"
            value={formData.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.email')}</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.role')}</label>
          <input
            type="text"
            value={formData.role}
            onChange={(e) => handleChange('role', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.title')}</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleChange('title', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="primary" size="sm" className="transition-all duration-150 hover:-translate-y-0.5">
          {t('settings.saveChanges')}
        </Button>
      </div>
    </div>
  )
}

function WorkspaceSection() {
  const { t } = useI18n()
  const [formData, setFormData] = useState({
    workspaceName: 'Command Center',
    teamSize: '25',
    timezone: 'America/Chicago',
    region: 'US East',
    defaultView: 'Dashboard',
  })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.workspaceName')}</label>
          <input
            type="text"
            value={formData.workspaceName}
            onChange={(e) => handleChange('workspaceName', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.teamSize')}</label>
          <input
            type="text"
            value={formData.teamSize}
            onChange={(e) => handleChange('teamSize', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.timezone')}</label>
          <select
            value={formData.timezone}
            onChange={(e) => handleChange('timezone', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          >
            <option value="America/Chicago">America/Chicago (UTC-5)</option>
            <option value="America/New_York">America/New_York (UTC-4)</option>
            <option value="America/Los_Angeles">America/Los_Angeles (UTC-7)</option>
            <option value="Europe/London">Europe/London (UTC+1)</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.region')}</label>
          <select
            value={formData.region}
            onChange={(e) => handleChange('region', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          >
            <option value="US East">US East</option>
            <option value="US West">US West</option>
            <option value="EU West">EU West</option>
            <option value="Asia Pacific">Asia Pacific</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.defaultView')}</label>
          <select
            value={formData.defaultView}
            onChange={(e) => handleChange('defaultView', e.target.value)}
            className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
          >
            <option value="Dashboard">Dashboard</option>
            <option value="Projects">Projects</option>
            <option value="Analytics">Analytics</option>
          </select>
        </div>
      </div>

      <div className="flex justify-end">
        <Button variant="primary" size="sm" className="transition-all duration-150 hover:-translate-y-0.5">
          {t('settings.saveChanges')}
        </Button>
      </div>
    </div>
  )
}

function AppearanceSection() {
  const { theme, setTheme } = useTheme()
  const { language, setLanguage, languages, t } = useI18n()

  return (
    <div className="space-y-6">
      {/* Theme selection */}
      <div>
        <label className="block text-xs font-medium text-text-primary mb-3">{t('settings.theme')}</label>
        <div className="grid grid-cols-3 gap-3">
          {Object.values(THEMES).map((themeOption) => (
            <button
              key={themeOption.name}
              onClick={() => setTheme(themeOption.name)}
              className={`rounded-lg border p-4 text-center transition-all duration-150 ${
                theme === themeOption.name
                  ? 'border-accent-primary bg-accent-subtle text-accent-primary'
                  : 'border-border-subtle bg-bg-tertiary text-text-secondary hover:border-border-default hover:text-text-primary'
              }`}
            >
              <div className="mb-2 flex justify-center">
                {themeOption.name === 'light' && (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
                {themeOption.name === 'dark' && (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                )}
                {themeOption.name === 'system' && (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                )}
              </div>
              <span className="text-xs font-medium capitalize">{themeOption.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Language selection */}
      <div>
        <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.language')}</label>
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
        >
          {languages.map((lang) => (
            <option key={lang.code} value={lang.code}>
              {lang.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex justify-end">
        <Button variant="primary" size="sm" className="transition-all duration-150 hover:-translate-y-0.5">
          {t('settings.saveChanges')}
        </Button>
      </div>
    </div>
  )
}

function NotificationsSection() {
  const { t } = useI18n()
  return (
    <div className="divide-y divide-border-subtle">
      <ToggleRow
        label={t('settings.emailSummary')}
        description={t('settings.emailSummaryDesc')}
        defaultChecked={true}
      />
      <ToggleRow
        label={t('settings.pushNotifications')}
        description={t('settings.pushNotificationsDesc')}
        defaultChecked={true}
      />
      <ToggleRow
        label={t('settings.projectUpdates')}
        description={t('settings.projectUpdatesDesc')}
        defaultChecked={true}
      />
      <ToggleRow
        label={t('settings.billingAlerts')}
        description={t('settings.billingAlertsDesc')}
        defaultChecked={true}
      />
      <ToggleRow
        label={t('settings.teamActivity')}
        description={t('settings.teamActivityDesc')}
        defaultChecked={false}
      />
      <ToggleRow
        label={t('settings.marketingEmails')}
        description={t('settings.marketingEmailsDesc')}
        defaultChecked={false}
      />
    </div>
  )
}

function SecuritySection() {
  const { t } = useI18n()
  return (
    <div className="space-y-6">
      {/* Password update */}
      <div className="rounded-lg border border-border-subtle bg-bg-tertiary/50 p-5">
        <h4 className="text-sm font-medium text-text-primary mb-4">{t('settings.changePassword')}</h4>
        <form className="space-y-4">
          <input
            type="text"
            autoComplete="username"
            style={{ display: 'none' }}
            aria-hidden="true"
          />
          <div>
            <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.currentPassword')}</label>
            <input
              type="password"
              placeholder={t('settings.enterCurrentPassword')}
              autoComplete="current-password"
              className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.newPassword')}</label>
            <input
              type="password"
              placeholder={t('settings.enterNewPassword')}
              autoComplete="new-password"
              className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-primary mb-2">{t('settings.confirmNewPassword')}</label>
            <input
              type="password"
              placeholder={t('settings.confirmNewPasswordPlaceholder')}
              autoComplete="new-password"
              className="w-full rounded-lg border border-border-subtle bg-bg-tertiary px-3 py-2.5 text-sm text-text-primary placeholder-text-muted transition-all duration-150 focus:border-accent-primary focus:outline-none focus:ring-2 focus:ring-accent-primary/20"
            />
          </div>
          <div className="flex justify-end">
            <Button variant="primary" size="sm" className="transition-all duration-150 hover:-translate-y-0.5">
              {t('settings.updatePassword')}
            </Button>
          </div>
        </form>
      </div>

      {/* Security toggles */}
      <div className="divide-y divide-border-subtle">
        <ToggleRow
          label={t('settings.twoFactorAuth')}
          description={t('settings.twoFactorAuthDesc')}
          defaultChecked={true}
        />
        <ToggleRow
          label={t('settings.newDeviceAlerts')}
          description={t('settings.newDeviceAlertsDesc')}
          defaultChecked={true}
        />
      </div>

      {/* Active sessions */}
      <div>
        <h4 className="text-sm font-medium text-text-primary mb-4">{t('settings.activeSessions')}</h4>
        <div className="space-y-2">
          {[
            { device: 'Chrome on macOS', location: 'Chicago, US', lastActive: 'Active now', current: true },
            { device: 'Safari on iPhone', location: 'Chicago, US', lastActive: '2 hours ago', current: false },
            { device: 'Firefox on Windows', location: 'Austin, US', lastActive: '3 days ago', current: false },
          ].map((session, idx) => (
            <div key={idx} className="flex items-center justify-between rounded-lg border border-border-subtle bg-bg-tertiary/50 p-3.5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-bg-tertiary">
                  <svg className="h-4 w-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-medium text-text-primary">
                    {session.device}
                    {session.current && (
                      <span className="ml-2 text-[10px] font-normal text-accent-primary">({t('settings.current')})</span>
                    )}
                  </p>
                  <p className="text-[10px] text-text-muted">{session.location} · {session.lastActive}</p>
                </div>
              </div>
              {!session.current && (
                <button className="text-[11px] font-medium text-status-error transition-colors hover:text-status-error/80">
                  {t('settings.revoke')}
                </button>
              )}
            </div>
          ))}
        </div>
        <div className="mt-4">
          <Button variant="danger" size="sm">{t('settings.signOutAllSessions')}</Button>
        </div>
      </div>
    </div>
  )
}

export default function SettingsPanel({ activeSection }) {
  const sections = {
    profile: ProfileSection,
    workspace: WorkspaceSection,
    appearance: AppearanceSection,
    notifications: NotificationsSection,
    security: SecuritySection,
  }

  const ActiveComponent = sections[activeSection]

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6">
      {ActiveComponent && <ActiveComponent />}
    </div>
  )
}
