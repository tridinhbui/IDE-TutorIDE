import { motion, AnimatePresence } from 'framer-motion'
import { useProjectStore, type ProjectModule } from '@/stores/projectStore'
import { useEditorStore } from '@/stores/editorStore'
import { FileList } from './FileList'

interface Props {
  module: ProjectModule
}

export function ModuleCard({ module }: Props) {
  const toggleModule = useProjectStore((s) => s.toggleModule)
  const openTab = useEditorStore((s) => s.openTab)

  const handleFileClick = async (filePath: string, fileName: string) => {
    try {
      const content = await window.electronAPI.readFile(filePath)
      openTab(filePath, fileName, content)
    } catch {}
  }

  return (
    <div className="rounded-lg border border-cockpit-border/60 overflow-hidden bg-cockpit-surface/50 hover:border-cockpit-accent/30 transition-colors">
      {/* Card header */}
      <button
        onClick={() => toggleModule(module.name)}
        className="w-full flex items-center gap-2 px-3 py-2 text-left hover:bg-cockpit-border/20 transition-colors"
      >
        <span className="text-[13px] font-medium text-cockpit-text flex-1 truncate">
          {module.displayName}
        </span>
        <span className="text-[10px] text-cockpit-text-dim">
          {module.files.length > 0 ? module.files.length : ''}
        </span>
        <span
          className={`text-[10px] text-cockpit-text-dim transition-transform ${
            module.isExpanded ? 'rotate-90' : ''
          }`}
        >
          &gt;
        </span>
      </button>

      {/* Files list */}
      <AnimatePresence initial={false}>
        {module.isExpanded && module.files.length > 0 && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden"
          >
            <FileList files={module.files} onOpenFile={handleFileClick} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
