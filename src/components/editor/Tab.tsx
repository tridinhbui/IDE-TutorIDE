import type { TabInfo } from '@/stores/editorStore'

interface Props {
  tab: TabInfo
  active: boolean
  onActivate: (id: string) => void
  onClose: (id: string) => void
}

export function Tab({ tab, active, onActivate, onClose }: Props) {
  return (
    <button
      onClick={() => onActivate(tab.id)}
      className={`group flex items-center gap-2 px-3 h-[36px] text-[12px] border-r border-cockpit-border/30 flex-shrink-0 min-w-[80px] max-w-[200px] transition-colors ${
        active
          ? 'bg-cockpit-bg text-cockpit-text border-t-2 border-t-cockpit-accent'
          : 'text-cockpit-text-dim hover:text-cockpit-text hover:bg-cockpit-bg/50'
      }`}
    >
      <span className="truncate flex-1 text-left">
        {tab.modified && <span className="text-cockpit-warning mr-1">*</span>}
        {tab.name}
      </span>
      <span
        onClick={(e) => {
          e.stopPropagation()
          onClose(tab.id)
        }}
        className="opacity-0 group-hover:opacity-60 hover:!opacity-100 text-[11px] px-0.5 rounded hover:bg-cockpit-surface flex-shrink-0"
      >
        x
      </span>
    </button>
  )
}
