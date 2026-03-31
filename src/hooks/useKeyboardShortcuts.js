import { useEffect, useCallback } from 'react'

export function useKeyboardShortcuts(shortcuts, deps = []) {
  const handleKeyDown = useCallback(
    (event) => {
      // Don't trigger shortcuts when typing in input fields
      if (
        event.target.tagName === 'INPUT' ||
        event.target.tagName === 'TEXTAREA' ||
        event.target.isContentEditable
      ) {
        return
      }

      for (const shortcut of shortcuts) {
        const { key, ctrl, shift, alt, meta, handler, preventDefault = true } = shortcut

        const ctrlKey = ctrl ? event.ctrlKey || event.metaKey : true
        const shiftKey = shift ? event.shiftKey : !event.shiftKey
        const altKey = alt ? event.altKey : !event.altKey
        const metaKey = meta ? event.metaKey : true

        if (
          event.key.toLowerCase() === key.toLowerCase() &&
          ctrlKey &&
          shiftKey &&
          altKey &&
          metaKey
        ) {
          if (preventDefault) {
            event.preventDefault()
          }
          handler(event)
          break
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [shortcuts, ...deps]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])
}

// Predefined shortcuts
export const SHORTCUTS = {
  SAVE: { key: 's', ctrl: true, description: 'Save changes' },
  SEARCH: { key: 'k', ctrl: true, description: 'Open search' },
  NEW_PROJECT: { key: 'n', ctrl: true, description: 'Create new project' },
  TOGGLE_SIDEBAR: { key: 'b', ctrl: true, description: 'Toggle sidebar' },
  GO_TO_DASHBOARD: { key: '1', ctrl: true, description: 'Go to Dashboard' },
  GO_TO_ANALYTICS: { key: '2', ctrl: true, description: 'Go to Analytics' },
  GO_TO_PROJECTS: { key: '3', ctrl: true, description: 'Go to Projects' },
  GO_TO_TEAM: { key: '4', ctrl: true, description: 'Go to Team' },
  GO_TO_BILLING: { key: '5', ctrl: true, description: 'Go to Billing' },
  GO_TO_SETTINGS: { key: '6', ctrl: true, description: 'Go to Settings' },
  ESCAPE: { key: 'Escape', description: 'Close modal/dialog' },
  ENTER: { key: 'Enter', description: 'Confirm action' },
}

// Hook for common app shortcuts
export function useAppShortcuts({ onSave, onSearch, onNewProject, onToggleSidebar }) {
  const shortcuts = []

  if (onSave) {
    shortcuts.push({ ...SHORTCUTS.SAVE, handler: onSave })
  }
  if (onSearch) {
    shortcuts.push({ ...SHORTCUTS.SEARCH, handler: onSearch })
  }
  if (onNewProject) {
    shortcuts.push({ ...SHORTCUTS.NEW_PROJECT, handler: onNewProject })
  }
  if (onToggleSidebar) {
    shortcuts.push({ ...SHORTCUTS.TOGGLE_SIDEBAR, handler: onToggleSidebar })
  }

  useKeyboardShortcuts(shortcuts, [onSave, onSearch, onNewProject, onToggleSidebar])
}
