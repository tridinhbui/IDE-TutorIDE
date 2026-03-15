import { useState } from 'react'
import { useUIStore } from '@/stores/uiStore'
import { DOC_SECTIONS } from '@/data/documentation'

function DocumentContent({ content }: { content: string }) {
  const lines = content.split('\n')
  return (
    <div className="text-base leading-relaxed text-cockpit-text space-y-2">
      {lines.map((line, i) => (
        <div key={i} className="whitespace-pre-wrap">
          {line.split(/(`[^`]+`)/g).map((p, j) =>
            p.startsWith('`') && p.endsWith('`') ? (
              <code key={j} className="px-1 py-0.5 bg-cockpit-surface rounded text-sm font-mono">
                {p.slice(1, -1)}
              </code>
            ) : (
              p
            )
          )}
        </div>
      ))}
    </div>
  )
}

export function DocumentPanel() {
  const toggleDocPanel = useUIStore((s) => s.toggleDocPanel)
  const [activeId, setActiveId] = useState(DOC_SECTIONS[0].id)
  const active = DOC_SECTIONS.find(s => s.id === activeId) ?? DOC_SECTIONS[0]

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between px-3 py-2.5 border-b border-cockpit-border flex-shrink-0">
        <span className="text-sm font-semibold text-cockpit-text">Document</span>
        <button
          onClick={toggleDocPanel}
          className="text-cockpit-text-dim hover:text-cockpit-text text-sm px-1 rounded hover:bg-cockpit-surface/50"
        >
          ×
        </button>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* TOC */}
        <div className="w-32 flex-shrink-0 border-r border-cockpit-border overflow-y-auto py-2">
          {DOC_SECTIONS.map(s => (
            <button
              key={s.id}
              onClick={() => setActiveId(s.id)}
              className={`w-full text-left px-3 py-2 text-sm transition-colors ${
                activeId === s.id
                  ? 'bg-cockpit-accent/10 text-cockpit-accent border-l-2 border-cockpit-accent'
                  : 'text-cockpit-text-dim hover:text-cockpit-text hover:bg-cockpit-surface/50'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 py-4">
          <DocumentContent content={active.content} />
        </div>
      </div>
    </div>
  )
}
