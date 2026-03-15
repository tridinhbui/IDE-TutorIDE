import { useEditorStore } from '@/stores/editorStore'
import { useUIStore } from '@/stores/uiStore'
import { useLessonStore } from '@/stores/lessonStore'

export function StatusBar() {
  const tabs = useEditorStore((s) => s.tabs)
  const activeTabId = useEditorStore((s) => s.activeTabId)
  const activeTab = tabs.find((t) => t.id === activeTabId)
  const focusMode = useUIStore(s => s.focusMode)
  const toggleFocusMode = useUIStore(s => s.toggleFocusMode)
  const toggleSidebar = useUIStore(s => s.toggleSidebar)
  const toggleTerminal = useUIStore(s => s.toggleTerminal)
  const toggleDocPanel = useUIStore(s => s.toggleDocPanel)
  const lesson = useLessonStore(s => s.getActiveLesson())

  return (
    <div className="h-6 bg-cockpit-surface border-t border-cockpit-border flex items-center px-3 gap-4 text-sm text-cockpit-text-dim flex-shrink-0 select-none">
      <button onClick={toggleSidebar} className="hover:text-cockpit-text transition-colors">
        Sidebar
      </button>
      <button onClick={toggleTerminal} className="hover:text-cockpit-text transition-colors">
        Console
      </button>
      <button onClick={toggleDocPanel} className="hover:text-cockpit-text transition-colors">
        Document
      </button>
      <button
        onClick={toggleFocusMode}
        className={`hover:text-cockpit-text transition-colors ${focusMode ? 'text-cockpit-accent' : ''}`}
      >
        {focusMode ? 'Exit Focus' : 'Focus'}
      </button>

      <span className="text-cockpit-border">|</span>
      <span>{activeTab ? activeTab.name : 'No file open'}</span>
      <span>{activeTab?.language || ''}</span>

      <span className="ml-auto">
        {lesson ? lesson.title : ''}
      </span>
    </div>
  )
}
