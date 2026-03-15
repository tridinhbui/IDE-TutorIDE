import { useUIStore } from '@/stores/uiStore'
import { useLessonStore, modules } from '@/stores/lessonStore'
import { useEditorStore } from '@/stores/editorStore'

export function WelcomeScreen() {
  const selectLesson = useLessonStore(s => s.selectLesson)

  const handleStart = () => {
    const firstLesson = modules[0]?.lessons[0]
    if (firstLesson) {
      selectLesson(firstLesson.id)
      useEditorStore.getState().openTab(
        null,
        `${firstLesson.id}.py`,
        firstLesson.starterCode,
        { updateIfExists: true }
      )
    }
  }

  return (
    <div className="flex flex-col items-center justify-center h-full gap-6 text-cockpit-text-dim select-none">
      <div className="text-center">
        <h2 className="text-2xl font-light text-cockpit-text/60 tracking-wide mb-2">
          AI Coding Cockpit
        </h2>
        <p className="text-[12px] text-cockpit-text-dim">
          Learn by doing. Fill in the blanks, run tests, master the concepts.
        </p>
      </div>

      <button
        onClick={handleStart}
        className="px-6 py-2.5 text-[13px] font-medium rounded-lg bg-cockpit-accent text-white hover:bg-cockpit-accent-hover transition-colors"
      >
        Start First Lesson
      </button>

      <div className="flex flex-col items-center gap-2 text-[12px] mt-4">
        <Shortcut label="Command Bar" keys="Cmd+K" />
        <Shortcut label="Toggle Sidebar" keys="Cmd+B" />
        <Shortcut label="Focus Mode" keys="Cmd+Shift+F" />
        <Shortcut label="Document" keys="Cmd+Shift+A" />
      </div>
    </div>
  )
}

function Shortcut({ label, keys }: { label: string; keys: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-cockpit-text-dim">{label}</span>
      <kbd className="px-1.5 py-0.5 bg-cockpit-surface border border-cockpit-border rounded text-[10px] font-mono text-cockpit-text-dim">
        {keys}
      </kbd>
    </div>
  )
}
