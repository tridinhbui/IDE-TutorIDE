import { useLessonStore, type TestResult } from '@/stores/lessonStore'
import { useUIStore } from '@/stores/uiStore'
import { useSettingsStore } from '@/stores/settingsStore'

export function ConsolePanel() {
  const lastRun = useLessonStore(s => s.lastRun)
  const lesson = useLessonStore(s => s.getActiveLesson())
  const toggleTerminal = useUIStore(s => s.toggleTerminal)
  const fontSize = useSettingsStore(s => s.consoleFontSize)

  return (
    <div className="flex flex-col h-full overflow-hidden" style={{ background: '#1e1e1e' }}>
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-1.5 flex-shrink-0" style={{ background: '#252526', borderBottom: '1px solid #333' }}>
        <div className="flex items-center gap-3">
          <span className="font-semibold" style={{ color: '#ccc', fontSize: fontSize - 1 }}>Terminal</span>
          {lastRun && (
            <span
              className="px-1.5 py-0.5 rounded"
              style={{
                fontSize: fontSize - 2,
                background: lastRun.allPassed ? 'rgba(80,200,120,0.15)' : 'rgba(255,85,85,0.15)',
                color: lastRun.allPassed ? '#50c878' : '#ff5555',
              }}
            >
              {lastRun.allPassed ? 'All Passed' : 'Has Failures'}
            </span>
          )}
        </div>
        <button
          onClick={toggleTerminal}
          className="hover:opacity-80 transition-opacity"
          style={{ color: '#888', fontSize: fontSize - 1 }}
        >
          Hide
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-3 font-mono" style={{ fontSize }}>
        {!lastRun ? (
          <div style={{ color: '#666' }}>
            <span style={{ color: '#50c878' }}>$</span> Run your code to see output here...
          </div>
        ) : (
          <div className="space-y-3">
            {lastRun.output && (
              <div>
                <div className="uppercase tracking-wider mb-1" style={{ color: '#666', fontSize: fontSize - 3 }}>
                  <span style={{ color: '#50c878' }}>$</span> output
                </div>
                <pre className="whitespace-pre-wrap rounded p-2 leading-relaxed" style={{ color: '#d4d4d4', background: '#2d2d2d', fontSize }}>
                  {lastRun.output}
                </pre>
              </div>
            )}

            {lastRun.testResults.length > 0 && (
              <div>
                <div className="uppercase tracking-wider mb-1.5" style={{ color: '#666', fontSize: fontSize - 3 }}>
                  Test Results ({lastRun.testResults.filter(t => t.passed).length}/{lastRun.testResults.length})
                </div>
                <div className="space-y-1">
                  {lastRun.testResults.map((result, i) => (
                    <TestResultRow key={i} index={i} result={result} fontSize={fontSize} />
                  ))}
                </div>
              </div>
            )}

            {lastRun.allPassed && lesson?.tips && lesson.tips.length > 0 && (
              <div style={{ borderTop: '1px solid #333' }} className="pt-3 mt-3">
                <div className="uppercase tracking-wider mb-1.5" style={{ color: '#bd93f9', fontSize: fontSize - 3 }}>
                  Tips to Remember
                </div>
                <ul className="space-y-1">
                  {lesson.tips.map((tip, i) => (
                    <li key={i} className="flex gap-2" style={{ color: '#aaa', fontSize }}>
                      <span style={{ color: '#50c878' }}>-</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

function TestResultRow({ index, result, fontSize }: { index: number; result: TestResult; fontSize: number }) {
  return (
    <div
      className="rounded px-2.5 py-1.5"
      style={{
        fontSize,
        background: result.passed ? 'rgba(80,200,120,0.08)' : 'rgba(255,85,85,0.08)',
        border: `1px solid ${result.passed ? 'rgba(80,200,120,0.2)' : 'rgba(255,85,85,0.2)'}`,
      }}
    >
      <div className="flex items-center gap-2">
        <span style={{ color: result.passed ? '#50c878' : '#ff5555', fontWeight: 600 }}>
          {result.passed ? 'PASS' : 'FAIL'}
        </span>
        <span style={{ color: '#aaa' }}>
          Test {index + 1}{result.description ? `: ${result.description}` : ''}
        </span>
      </div>
      {!result.passed && (
        <div className="mt-1 ml-5 space-y-0.5" style={{ fontSize: fontSize - 1 }}>
          <div style={{ color: '#888' }}>
            Expected: <span style={{ color: '#50c878' }}>{result.expected}</span>
          </div>
          <div style={{ color: '#888' }}>
            Actual: <span style={{ color: '#ff5555' }}>{result.actual}</span>
          </div>
        </div>
      )}
    </div>
  )
}
