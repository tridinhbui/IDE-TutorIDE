interface Props {
  code: string
  onInsert: (code: string) => void
}

export function AICodeBlock({ code, onInsert }: Props) {
  return (
    <div className="my-2 rounded border border-cockpit-border overflow-hidden">
      <pre className="p-2 text-xs font-mono bg-cockpit-bg overflow-x-auto whitespace-pre">
        {code}
      </pre>
      <button
        onClick={() => onInsert(code)}
        className="w-full py-1 text-[11px] text-cockpit-accent bg-cockpit-surface border-t border-cockpit-border hover:bg-cockpit-border/30 transition-colors"
      >
        Insert into Editor
      </button>
    </div>
  )
}
