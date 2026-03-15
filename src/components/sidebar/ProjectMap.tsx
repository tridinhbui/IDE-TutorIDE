import { useState } from 'react'
import { useProjectStore } from '@/stores/projectStore'
import { ModuleCard } from './ModuleCard'
import { LearningPanel } from './LearningPanel'

export function ProjectMap() {
  const [panel, setPanel] = useState<'project' | 'education'>('education')
  const rootPath = useProjectStore((s) => s.rootPath)
  const modules = useProjectStore((s) => s.modules)

  const openFolder = async () => {
    const folder = await window.electronAPI.openFolder()
    if (folder) {
      useProjectStore.getState().loadFolder(folder)
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-2 py-2 border-b border-cockpit-border flex-shrink-0">
        <div className="flex items-center gap-1 bg-cockpit-bg rounded-md p-0.5">
          <button
            onClick={() => setPanel('project')}
            className={`flex-1 py-1 text-[11px] font-semibold rounded transition-colors ${
              panel === 'project'
                ? 'bg-cockpit-accent/20 text-cockpit-accent'
                : 'text-cockpit-text-dim hover:text-cockpit-text'
            }`}
          >
            Project Map
          </button>
          <button
            onClick={() => setPanel('education')}
            className={`flex-1 py-1 text-[11px] font-semibold rounded transition-colors ${
              panel === 'education'
                ? 'bg-cockpit-highlight/20 text-cockpit-highlight'
                : 'text-cockpit-text-dim hover:text-cockpit-text'
            }`}
          >
            Education
          </button>
        </div>
      </div>

      {panel === 'project' ? (
        <>
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2.5 border-b border-cockpit-border flex-shrink-0">
            <span className="text-[10px] font-bold tracking-widest text-cockpit-text-dim uppercase">
              Project
            </span>
            <button
              onClick={openFolder}
              className="text-[11px] px-2 py-0.5 rounded border border-cockpit-border text-cockpit-text-dim hover:text-cockpit-text hover:bg-cockpit-border/50 transition-colors"
            >
              Open
            </button>
          </div>

          {/* Folder label */}
          {rootPath && (
            <div className="px-3 py-1.5 text-[11px] text-cockpit-text-dim border-b border-cockpit-border truncate flex-shrink-0">
              {rootPath.split('/').pop()}
            </div>
          )}

          {/* Modules */}
          <div className="flex-1 overflow-y-auto p-2 space-y-1.5">
            {modules.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full gap-3 text-cockpit-text-dim text-xs">
                <span>Open a folder to start</span>
                <button
                  onClick={openFolder}
                  className="px-3 py-1 rounded bg-cockpit-accent/20 text-cockpit-accent hover:bg-cockpit-accent/30 transition-colors"
                >
                  Open Folder
                </button>
              </div>
            ) : (
              modules.map((mod) => <ModuleCard key={mod.name} module={mod} />)
            )}
          </div>
        </>
      ) : (
        <div className="flex-1 min-h-0">
          <LearningPanel />
        </div>
      )}
    </div>
  )
}
