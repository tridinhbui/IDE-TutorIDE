import { useEditorStore } from '@/stores/editorStore'
import { Tab } from './Tab'

export function TabBar() {
  const tabs = useEditorStore((s) => s.tabs)
  const activeTabId = useEditorStore((s) => s.activeTabId)
  const activateTab = useEditorStore((s) => s.activateTab)
  const closeTab = useEditorStore((s) => s.closeTab)

  return (
    <div className="flex items-stretch bg-cockpit-surface min-h-[36px] max-h-[36px] overflow-x-auto border-b border-cockpit-border flex-shrink-0">
      {tabs.map((tab) => (
        <Tab
          key={tab.id}
          tab={tab}
          active={tab.id === activeTabId}
          onActivate={activateTab}
          onClose={closeTab}
        />
      ))}
    </div>
  )
}
