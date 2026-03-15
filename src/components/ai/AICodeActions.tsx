import { useEditorStore } from '@/stores/editorStore'
import { useAIStore } from '@/stores/aiStore'
import { AnimatePresence, motion } from 'framer-motion'

const actions = [
  { label: 'Explain', prompt: 'Explain this code concisely:' },
  { label: 'Refactor', prompt: 'Refactor this code for better readability and performance:' },
  { label: 'Fix', prompt: 'Find and fix bugs in this code:' },
  { label: 'Optimize', prompt: 'Optimize this code for performance:' },
]

export function AICodeActions() {
  const selectedText = useEditorStore((s) => s.selectedText)
  const sendMessage = useAIStore((s) => s.sendMessage)
  const activeTab = useEditorStore((s) => {
    const tab = s.tabs.find((t) => t.id === s.activeTabId)
    return tab
  })

  const handleAction = (prompt: string) => {
    if (!selectedText) return
    const lang = activeTab?.language || 'plaintext'
    const fullPrompt = `${prompt}\n\n\`\`\`${lang}\n${selectedText}\n\`\`\``
    sendMessage(fullPrompt)
  }

  return (
    <AnimatePresence>
      {selectedText.length > 0 && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.12 }}
          className="overflow-hidden border-b border-cockpit-border"
        >
          <div className="flex gap-1.5 px-3 py-2">
            {actions.map((action) => (
              <button
                key={action.label}
                onClick={() => handleAction(action.prompt)}
                className="px-2 py-1 text-[11px] rounded bg-cockpit-accent/15 text-cockpit-accent hover:bg-cockpit-accent/25 transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
