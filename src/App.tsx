import { useEffect } from 'react'
import { useIPCEvent } from '@/hooks/useIPCEvent'
import { useUIStore } from '@/stores/uiStore'
import { useEditorStore } from '@/stores/editorStore'
import { useProjectStore } from '@/stores/projectStore'
import { useExtensionStore } from '@/stores/extensionStore'
import { AppShell } from '@/components/layout/AppShell'
import { CommandBar } from '@/components/command-bar/CommandBar'
import { NotificationContainer, useNotifStore } from '@/components/common/NotificationContainer'
import { SettingsModal } from '@/components/settings/SettingsModal'
import { useSettingsStore } from '@/stores/settingsStore'

export default function App() {
  const toggleTerminal = useUIStore((s) => s.toggleTerminal)
  const toggleSidebar = useUIStore((s) => s.toggleSidebar)
  const toggleDocPanel = useUIStore((s) => s.toggleDocPanel)
  const toggleCommandBar = useUIStore((s) => s.toggleCommandBar)
  const toggleFocusMode = useUIStore((s) => s.toggleFocusMode)
  const openSettings = useSettingsStore((s) => s.openSettings)
  const openTab = useEditorStore((s) => s.openTab)
  const loadFolder = useProjectStore((s) => s.loadFolder)

  useIPCEvent(window.electronAPI.onTerminalToggle, toggleTerminal)
  useIPCEvent(window.electronAPI.onSidebarToggle, toggleSidebar)
  useIPCEvent(window.electronAPI.onDocPanelToggle, toggleDocPanel)
  useIPCEvent(window.electronAPI.onCommandPalette, toggleCommandBar)
  useIPCEvent(window.electronAPI.onSettingsOpen, openSettings)

  useIPCEvent(window.electronAPI.onFileOpened, ({ path, name, content }: any) => {
    openTab(path, name, content)
  })

  useIPCEvent(window.electronAPI.onFolderOpened, (folderPath: string) => {
    loadFolder(folderPath)
  })

  useIPCEvent(window.electronAPI.onSaveRequested, () => {
    const tab = useEditorStore.getState().getActiveTab()
    const editor = useEditorStore.getState().editorInstance
    if (tab?.path && editor) {
      const content = editor.getValue()
      window.electronAPI.writeFile(tab.path, content).then(() => {
        useEditorStore.getState().markSaved(tab.id, content)
        useNotifStore.getState().show('File saved', 'info')
      })
    }
  })

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey

      if (meta && e.shiftKey && e.key === 'f') {
        e.preventDefault()
        toggleFocusMode()
      }
      if (meta && e.key === 'b') {
        e.preventDefault()
        toggleSidebar()
      }
      if (meta && e.key === '`') {
        e.preventDefault()
        toggleTerminal()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [toggleFocusMode, toggleSidebar, toggleTerminal])

  useEffect(() => {
    loadExtensions()
  }, [])

  return (
    <>
      <AppShell />
      <CommandBar />
      <NotificationContainer />
      <SettingsModal />
    </>
  )
}

async function loadExtensions() {
  try {
    const exts = await window.electronAPI.listExtensions()
    for (const ext of exts) {
      try {
        const src = await window.electronAPI.readFile(ext.path)
        const fn = new Function('IDE', src)
        fn(window.IDE)
      } catch (err) {
        console.error(`Extension ${ext.name} failed:`, err)
      }
    }
    if (exts.length > 0) {
      useNotifStore.getState().show(`${exts.length} extension(s) loaded`, 'info')
    }
  } catch {}
}
