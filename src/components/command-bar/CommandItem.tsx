import type { Command } from '@/stores/extensionStore'

interface Props {
  command: Command
  active: boolean
  onRun: (command: Command) => void
}

export function CommandItem({ command, active, onRun }: Props) {
  return (
    <button
      onClick={() => onRun(command)}
      className={`w-full flex items-center justify-between px-4 py-2 text-sm text-left transition-colors ${
        active
          ? 'bg-cockpit-accent/20 text-cockpit-text'
          : 'text-cockpit-text-dim hover:bg-cockpit-border/20 hover:text-cockpit-text'
      }`}
    >
      <span>{command.name}</span>
      <span className="text-[10px] text-cockpit-text-dim/50">{command.source}</span>
    </button>
  )
}
