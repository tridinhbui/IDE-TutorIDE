import { useLessonStore, type TestResult, type LessonRunState } from '@/stores/lessonStore'
import { useEditorStore } from '@/stores/editorStore'
import { useUIStore } from '@/stores/uiStore'
import { useSettingsStore, LANGUAGE_LABELS, LANGUAGE_EXTENSIONS, type Language } from '@/stores/settingsStore'

export function RunControls() {
  const lesson = useLessonStore(s => s.getActiveLesson())
  const running = useLessonStore(s => s.running)
  const liveValidation = useLessonStore(s => s.liveValidation)
  const setRunning = useLessonStore(s => s.setRunning)
  const setLastRun = useLessonStore(s => s.setLastRun)
  const markCompleted = useLessonStore(s => s.markCompleted)
  const isCompleted = useLessonStore(s => s.isLessonCompleted)

  const language = useSettingsStore(s => s.language)
  const setLanguage = useSettingsStore(s => s.setLanguage)

  const editorInstance = useEditorStore(s => s.editorInstance)
  const activeTab = useEditorStore(s => {
    const id = s.activeTabId
    return id ? s.tabs.find(t => t.id === id) : null
  })

  if (!lesson) return null

  const completed = isCompleted(lesson.id)

  const getCode = (): string => {
    return editorInstance?.getValue() ?? activeTab?.content ?? ''
  }

  const runTests = async (code: string): Promise<TestResult[]> => {
    if (!lesson.testCases.length) return []

    const results: TestResult[] = []
    for (const tc of lesson.testCases) {
      try {
        const testCode = `${code}\nimport json\nprint(json.dumps(${tc.input}))`
        const testResult = await window.electronAPI.runCode(testCode, language)
        const actual = String(testResult.output || '').trim()
        const expected = tc.expected.trim()
        results.push({
          description: tc.description,
          input: tc.input,
          expected,
          actual,
          passed: actual === expected,
        })
      } catch {
        results.push({
          description: tc.description,
          input: tc.input,
          expected: tc.expected,
          actual: 'Error',
          passed: false,
        })
      }
    }
    return results
  }

  const handleRun = async () => {
    const code = getCode()
    if (!code.trim()) return

    setRunning(true)
    try {
      const result = await window.electronAPI.runCode(code, language)
      const runState: LessonRunState = {
        lessonId: lesson.id,
        output: String(result.output || result.error || '(no output)'),
        testResults: [],
        allPassed: false,
        ranAt: Date.now(),
      }
      setLastRun(runState)
      if (!useUIStore.getState().terminalVisible) {
        useUIStore.getState().toggleTerminal()
      }
    } catch (e: any) {
      setLastRun({
        lessonId: lesson.id,
        output: String(e?.message || 'Failed to run'),
        testResults: [],
        allPassed: false,
        ranAt: Date.now(),
      })
    } finally {
      setRunning(false)
    }
  }

  const handleSubmit = async () => {
    const code = getCode()
    if (!code.trim()) return

    setRunning(true)
    try {
      const result = await window.electronAPI.runCode(code, language)
      const testResults = await runTests(code)
      const allPassed = testResults.length > 0 && testResults.every(r => r.passed)

      const runState: LessonRunState = {
        lessonId: lesson.id,
        output: String(result.output || result.error || '(no output)'),
        testResults,
        allPassed,
        ranAt: Date.now(),
      }
      setLastRun(runState)

      if (allPassed) {
        markCompleted(lesson.id)
      }

      if (!useUIStore.getState().terminalVisible) {
        useUIStore.getState().toggleTerminal()
      }
    } catch (e: any) {
      setLastRun({
        lessonId: lesson.id,
        output: String(e?.message || 'Failed to run'),
        testResults: [],
        allPassed: false,
        ranAt: Date.now(),
      })
    } finally {
      setRunning(false)
    }
  }

  const ext = LANGUAGE_EXTENSIONS[language]

  const handleRewrite = () => {
    useEditorStore.getState().openTab(
      null,
      `${lesson.id}${ext}`,
      `# Rewrite from scratch — no peeking!\n# ${lesson.title}\n\n`,
      { updateIfExists: true }
    )
  }

  const handleReset = () => {
    useEditorStore.getState().openTab(
      null,
      `${lesson.id}${ext}`,
      lesson.starterCode,
      { updateIfExists: true }
    )
  }

  const live = liveValidation?.lessonId === lesson.id ? liveValidation : null
  const passedCount = live ? live.testResults.filter(r => r.passed).length : 0
  const totalTests = live ? live.testResults.length : 0

  return (
    <div className="flex items-center gap-2 px-3 py-1.5 border-b border-cockpit-border bg-cockpit-panel flex-shrink-0">
      <button
        onClick={handleRun}
        disabled={running}
        className="px-3 py-1 text-sm font-medium rounded border border-cockpit-border text-cockpit-text hover:bg-cockpit-surface disabled:opacity-50 transition-colors"
      >
        {running ? 'Running...' : 'Run'}
      </button>
      <button
        onClick={handleSubmit}
        disabled={running}
        className="px-3 py-1 text-sm font-medium rounded bg-cockpit-accent text-white hover:bg-cockpit-accent-hover disabled:opacity-50 transition-colors"
      >
        Submit
      </button>

      <select
        value={language}
        onChange={e => setLanguage(e.target.value as Language)}
        className="px-2 py-1 text-sm rounded border border-cockpit-border bg-cockpit-surface text-cockpit-text"
      >
        {(Object.keys(LANGUAGE_LABELS) as Language[]).map(l => (
          <option key={l} value={l}>{LANGUAGE_LABELS[l]}</option>
        ))}
      </select>

      {totalTests > 0 && (
        <span className={`text-xs px-2 py-0.5 rounded border ${
          live?.allPassed
            ? 'border-cockpit-text text-cockpit-text'
            : 'border-cockpit-border text-cockpit-text-dim'
        }`}>
          {passedCount}/{totalTests} tests
        </span>
      )}

      <div className="flex-1" />

      <button
        onClick={handleReset}
        className="px-2 py-1 text-xs text-cockpit-text-dim hover:text-cockpit-text transition-colors"
      >
        Reset
      </button>

      {completed && (
        <button
          onClick={handleRewrite}
          className="px-2 py-1 text-xs text-cockpit-highlight hover:text-cockpit-highlight/80 transition-colors"
        >
          Rewrite
        </button>
      )}

      {completed && (
        <span className="text-xs text-cockpit-highlight font-medium">Completed</span>
      )}
    </div>
  )
}
