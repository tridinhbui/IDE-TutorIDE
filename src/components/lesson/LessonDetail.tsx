import { useState } from 'react'
import { useLessonStore } from '@/stores/lessonStore'
import type { Difficulty } from '@/curriculum/types'

const DIFFICULTY_STYLE: Record<Difficulty, string> = {
  easy: 'text-cockpit-easy',
  medium: 'text-cockpit-medium',
  hard: 'text-cockpit-hard',
}

export function LessonDetail() {
  const lesson = useLessonStore(s => s.getActiveLesson())
  const isCompleted = useLessonStore(s => s.isLessonCompleted)
  const [showHints, setShowHints] = useState(false)
  const [showSolution, setShowSolution] = useState(false)

  if (!lesson) {
    return (
      <div className="flex items-center justify-center h-full text-cockpit-text-dim text-sm">
        Select a lesson to begin
      </div>
    )
  }

  const completed = isCompleted(lesson.id)

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 pt-4 pb-3 border-b border-cockpit-border flex-shrink-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className="text-base font-semibold text-cockpit-text">{lesson.title}</h3>
          {completed && (
            <span className="text-xs px-1.5 py-0.5 rounded bg-cockpit-highlight/15 text-cockpit-highlight">
              Completed
            </span>
          )}
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className={DIFFICULTY_STYLE[lesson.difficulty]}>{lesson.difficulty}</span>
          <span className="text-cockpit-border">|</span>
          <span className="text-cockpit-text-dim">{lesson.estimatedMinutes} min</span>
          <span className="text-cockpit-border">|</span>
          {lesson.concepts.map(c => (
            <span key={c} className="text-cockpit-text-dim">{c}</span>
          ))}
        </div>
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Problem */}
        <div>
          <div className="text-sm font-semibold text-cockpit-accent mb-2 uppercase tracking-wider">Problem</div>
          <div className="text-base text-cockpit-text leading-relaxed whitespace-pre-wrap">
            {lesson.problem}
          </div>
        </div>

        {/* Test cases preview */}
        {lesson.testCases.length > 0 && (
          <div>
            <div className="text-sm font-semibold text-cockpit-text-dim mb-2 uppercase tracking-wider">
              Test Cases
            </div>
            <div className="space-y-1">
              {lesson.testCases.map((tc, i) => (
                <div key={i} className="flex items-center gap-2 text-sm font-mono bg-cockpit-surface rounded px-2.5 py-1.5">
                  <span className="text-cockpit-text-dim">{tc.input}</span>
                  <span className="text-cockpit-text-dim ml-auto">→</span>
                  <span className="text-cockpit-highlight">{tc.expected}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Hints */}
        <div>
          <button
            onClick={() => setShowHints(!showHints)}
            className="text-sm text-cockpit-accent hover:text-cockpit-accent-hover transition-colors"
          >
            {showHints ? 'Hide hints' : `Show hints (${lesson.hints.length})`}
          </button>
          {showHints && (
            <ul className="mt-2 space-y-1.5">
              {lesson.hints.map((hint, i) => (
                <li key={i} className="text-sm text-cockpit-text-dim pl-3 border-l-2 border-cockpit-accent/30 italic">
                  {hint}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Solution (only after completion) */}
        {completed && (
          <div>
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="text-sm text-cockpit-highlight hover:text-cockpit-highlight/80 transition-colors"
            >
              {showSolution ? 'Hide solution' : 'View solution'}
            </button>
            {showSolution && (
              <pre className="mt-2 p-3 bg-cockpit-surface rounded border border-cockpit-border text-sm text-cockpit-text font-mono whitespace-pre-wrap overflow-x-auto">
                {lesson.solution}
              </pre>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
