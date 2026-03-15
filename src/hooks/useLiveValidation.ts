import { useEffect, useRef, useCallback } from 'react'
import { useLessonStore, type TestResult } from '@/stores/lessonStore'
import { useEditorStore } from '@/stores/editorStore'
import { useSettingsStore } from '@/stores/settingsStore'
import type { Lesson } from '@/curriculum/types'

export function useLiveValidation() {
  const lesson = useLessonStore(s => s.getActiveLesson())
  const activeLessonId = useLessonStore(s => s.activeLessonId)
  const setLiveValidation = useLessonStore(s => s.setLiveValidation)
  const contentVersion = useEditorStore(s => s.contentVersion)
  const language = useSettingsStore(s => s.language)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const runTests = useCallback(async (code: string, l: Lesson): Promise<TestResult[]> => {
    if (!l.testCases.length) return []
    const results: TestResult[] = []
    const lang = useSettingsStore.getState().language
    for (const tc of l.testCases) {
      try {
        const testCode = `${code}\nimport json\nprint(json.dumps(${tc.input}))`
        const res = await window.electronAPI.runCode(testCode, lang)
        const actual = String(res.output || '').trim()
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
  }, [])

  useEffect(() => {
    if (!lesson || !activeLessonId) {
      setLiveValidation(null)
      return
    }

    const getCode = () => {
      const inst = useEditorStore.getState().editorInstance
      const activeTab = useEditorStore.getState().tabs.find(t => t.id === useEditorStore.getState().activeTabId)
      return inst?.getValue() ?? activeTab?.content ?? ''
    }

    const validate = async () => {
      const code = getCode()
      if (!code.trim()) {
        setLiveValidation(null)
        return
      }
      const testResults = await runTests(code, lesson)
      const allPassed = testResults.length > 0 && testResults.every(r => r.passed)
      setLiveValidation({
        lessonId: lesson.id,
        testResults,
        allPassed,
        checkedAt: Date.now(),
      })
    }

    const schedule = () => {
      if (timerRef.current) clearTimeout(timerRef.current)
      timerRef.current = setTimeout(validate, 600)
    }

    schedule()
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [lesson?.id, activeLessonId, contentVersion, language, runTests, setLiveValidation])
}
