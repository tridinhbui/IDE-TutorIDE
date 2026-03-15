import { useAIStore } from '@/stores/aiStore'
import { useEditorStore } from '@/stores/editorStore'
import { useLearningStore } from '@/stores/learningStore'

export function AILearningActions() {
  const step = useLearningStore((s) => s.getActiveStep())
  const sending = useAIStore((s) => s.sending)
  const askStepHint = useAIStore((s) => s.askStepHint)
  const explainStep = useAIStore((s) => s.explainStep)
  const reviewAttempt = useAIStore((s) => s.reviewAttempt)
  const editorInstance = useEditorStore((s) => s.editorInstance)

  if (!step) {
    return null
  }

  const handleReview = () => {
    const code = editorInstance?.getValue() ?? ''
    if (code.trim()) {
      reviewAttempt(code)
    }
  }

  return (
    <div className="px-3 py-2 border-b border-cockpit-border flex-shrink-0">
      <div className="text-[10px] text-cockpit-text-dim mb-2">
        Step: <span className="text-cockpit-text font-medium">{step.title}</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        <ActionButton onClick={askStepHint} disabled={sending}>
          Hint
        </ActionButton>
        <ActionButton onClick={explainStep} disabled={sending}>
          Explain
        </ActionButton>
        <ActionButton onClick={handleReview} disabled={sending || !editorInstance}>
          Review code
        </ActionButton>
      </div>
    </div>
  )
}

function ActionButton({
  children,
  onClick,
  disabled,
}: {
  children: React.ReactNode
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-2 py-1 text-[11px] rounded transition-colors ${
        disabled
          ? 'bg-cockpit-border/50 text-cockpit-text-dim cursor-not-allowed'
          : 'bg-cockpit-accent/15 text-cockpit-accent hover:bg-cockpit-accent/25'
      }`}
    >
      {children}
    </button>
  )
}
