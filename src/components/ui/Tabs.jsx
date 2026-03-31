import { useState } from 'react'
import clsx from 'clsx'

const Tabs = ({ tabs, defaultTab = tabs[0].id, onTabChange, className = '' }) => {
  const [activeTab, setActiveTab] = useState(defaultTab)

  const handleTabChange = (tabId) => {
    setActiveTab(tabId)
    if (onTabChange) onTabChange(tabId)
  }

  return (
    <div className={clsx('rounded-xl border border-border-subtle bg-bg-secondary overflow-hidden', className)}>
      <div className="border-b border-border-subtle">
        <nav className="-mb-px flex space-x-8 px-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={clsx(
                'flex-1 whitespace-nowrap py-4 px-1 border-b-2 text-sm font-medium transition-colors',
                activeTab === tab.id
                  ? 'border-accent-primary text-text-primary'
                  : 'border-transparent text-text-secondary hover:text-text-primary hover:border-accent-primary/50'
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="p-6">
        {tabs.find(tab => tab.id === activeTab)?.content}
      </div>
    </div>
  )
}

export default Tabs

