import { useEditorStore } from '@/stores/editorStore'
import { useLiveValidation } from '@/hooks/useLiveValidation'
import { TabBar } from './TabBar'
import { MonacoWrapper } from './MonacoWrapper'
import { WelcomeScreen } from './WelcomeScreen'
import { RunControls } from './RunControls'

export function EditorArea() {
  useLiveValidation()
  const tabs = useEditorStore((s) => s.tabs)
  const activeTabId = useEditorStore((s) => s.activeTabId)

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {tabs.length > 0 && <TabBar />}
      {activeTabId && <RunControls />}
      <div className="flex-1 overflow-hidden">
        {activeTabId ? <MonacoWrapper /> : <WelcomeScreen />}
      </div>
    </div>
  )
}
