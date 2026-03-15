import { TerminalInstance } from './TerminalInstance'
import { useUIStore } from '@/stores/uiStore'

export function TerminalPanel() {
  const toggleTerminal = useUIStore((s) => s.toggleTerminal)

  return (
    <div className="flex flex-col h-full bg-cockpit-bg">
      {/* Header */}
      <div className="flex items-center justify-between px-3 h-7 bg-cockpit-panel border-b border-cockpit-border flex-shrink-0 select-none">
        <span className="text-[10px] font-bold tracking-widest text-cockpit-text-dim uppercase">
          Terminal
        </span>
        <button
          onClick={toggleTerminal}
          className="text-cockpit-text-dim hover:text-cockpit-text text-sm px-1 rounded hover:bg-cockpit-border/30"
        >
          Hide
        </button>
      </div>
      {/* Terminal */}
      <div className="flex-1 overflow-hidden">
        <TerminalInstance />
      </div>
    </div>
  )
}
