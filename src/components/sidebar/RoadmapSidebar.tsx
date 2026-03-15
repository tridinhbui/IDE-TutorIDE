import { useState } from 'react'
import { useLessonStore, modules } from '@/stores/lessonStore'
import { useEditorStore } from '@/stores/editorStore'
import type { Difficulty, Lesson, Module } from '@/curriculum/types'
import type { Level } from '@/curriculum/types'

const LEVEL_LABELS: Record<Level, string> = {
  1: 'Level 1',
  2: 'Level 2',
  3: 'Level 3',
  4: 'Level 4',
  5: 'Level 5',
}

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  easy: 'border-cockpit-border bg-cockpit-surface text-cockpit-text-dim',
  medium: 'border-cockpit-border bg-cockpit-panel text-cockpit-text',
  hard: 'border-cockpit-text bg-cockpit-surface text-cockpit-text',
}

export function RoadmapSidebar() {
  const activeLessonId = useLessonStore(s => s.activeLessonId)
  const selectLesson = useLessonStore(s => s.selectLesson)
  const isCompleted = useLessonStore(s => s.isLessonCompleted)
  const getModuleProgress = useLessonStore(s => s.getModuleProgress)
  const completedLessons = useLessonStore(s => s.completedLessons)

  const totalLessons = modules.reduce((sum, m) => sum + m.lessons.length, 0)
  const totalCompleted = completedLessons.length
  const overallPercent = totalLessons > 0 ? Math.round((totalCompleted / totalLessons) * 100) : 0

  const modulesByLevel = modules.reduce<Record<Level, Module[]>>((acc, mod) => {
    const l = mod.level
    if (!acc[l]) acc[l] = []
    acc[l].push(mod)
    return acc
  }, {} as Record<Level, Module[]>)

  const handleSelect = (lesson: Lesson) => {
    selectLesson(lesson.id)
    useEditorStore.getState().openTab(
      null,
      `${lesson.id}.py`,
      lesson.starterCode,
      { updateIfExists: true }
    )
  }

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 pt-4 pb-3 border-b border-cockpit-border flex-shrink-0">
        <h2 className="text-base font-semibold text-cockpit-text mb-1">Coding Cockpit</h2>
        <p className="text-sm text-cockpit-text-dim mb-3">
          {totalCompleted} of {totalLessons} lessons
        </p>
        <div className="h-1.5 bg-cockpit-border rounded-full overflow-hidden">
          <div
            className="h-full bg-cockpit-accent rounded-full transition-all duration-500"
            style={{ width: `${overallPercent}%` }}
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2">
        {([1, 2, 3, 4, 5] as Level[]).map(level => {
          const mods = modulesByLevel[level] || []
          if (mods.length === 0) return null
          return (
            <LevelSection
              key={level}
              level={level}
              label={LEVEL_LABELS[level]}
              modules={mods}
              activeLessonId={activeLessonId}
              isCompleted={isCompleted}
              getModuleProgress={getModuleProgress}
              onSelect={handleSelect}
            />
          )
        })}
      </div>
    </div>
  )
}

interface LevelSectionProps {
  level: Level
  label: string
  modules: Module[]
  activeLessonId: string | null
  isCompleted: (id: string) => boolean
  getModuleProgress: (moduleId: string) => { completed: number; total: number }
  onSelect: (lesson: Lesson) => void
}

function LevelSection({ level, label, modules: mods, activeLessonId, isCompleted, getModuleProgress, onSelect }: LevelSectionProps) {
  const [expanded, setExpanded] = useState(level <= 2)

  return (
    <div className="mb-2">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-4 py-2 text-left hover:bg-cockpit-surface transition-colors"
      >
        <span className={`text-xs text-cockpit-text-dim transition-transform ${expanded ? 'rotate-90' : ''}`}>
          ▸
        </span>
        <span className="text-sm font-semibold text-cockpit-text">{label}</span>
      </button>

      {expanded && (
        <div className="ml-2">
          {mods.map(mod => (
            <ModuleSection
              key={mod.id}
              module={mod}
              activeLessonId={activeLessonId}
              isCompleted={isCompleted}
              getModuleProgress={getModuleProgress}
              onSelect={onSelect}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface ModuleSectionProps {
  module: Module
  activeLessonId: string | null
  isCompleted: (id: string) => boolean
  getModuleProgress: (moduleId: string) => { completed: number; total: number }
  onSelect: (lesson: Lesson) => void
}

function ModuleSection({ module: mod, activeLessonId, isCompleted, getModuleProgress, onSelect }: ModuleSectionProps) {
  const [expanded, setExpanded] = useState(false)
  const progress = getModuleProgress(mod.id)
  const progressPercent = progress.total > 0 ? (progress.completed / progress.total) * 100 : 0

  return (
    <div className="mb-0.5">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-2 px-3 py-1.5 text-left hover:bg-cockpit-surface/50 transition-colors"
      >
        <span className={`text-xs text-cockpit-text-dim transition-transform ${expanded ? 'rotate-90' : ''}`}>
          ▸
        </span>
        <span className="text-sm font-medium text-cockpit-text truncate flex-1">{mod.title}</span>
        <span className="text-xs text-cockpit-text-dim flex-shrink-0">
          {progress.completed}/{progress.total}
        </span>
      </button>

      {expanded && (
        <div className="relative ml-4 pl-2 border-l border-cockpit-border/50">
          <div
            className="absolute left-0 top-0 w-[1px] bg-cockpit-accent transition-all duration-300"
            style={{ height: `${progressPercent}%` }}
          />
          {mod.lessons.map(lesson => (
            <LessonItem
              key={lesson.id}
              lesson={lesson}
              isActive={lesson.id === activeLessonId}
              isCompleted={isCompleted(lesson.id)}
              onSelect={() => onSelect(lesson)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

interface LessonItemProps {
  lesson: Lesson
  isActive: boolean
  isCompleted: boolean
  onSelect: () => void
}

function LessonItem({ lesson, isActive, isCompleted, onSelect }: LessonItemProps) {
  return (
    <button
      onClick={onSelect}
      className={`w-full text-left px-2.5 py-2 rounded my-0.5 transition-all ${
        isActive
          ? 'bg-cockpit-accent/10 border border-cockpit-accent/30'
          : 'hover:bg-cockpit-surface/50 border border-transparent'
      }`}
    >
      <div className="flex items-center gap-2 mb-0.5">
        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-xs flex-shrink-0 border ${
          isCompleted
            ? 'bg-cockpit-text text-white border-cockpit-text'
            : isActive
              ? 'border-2 border-cockpit-accent'
              : 'border border-cockpit-border'
        }`}>
          {isCompleted && '✓'}
        </span>
        <span className={`text-sm font-medium truncate ${isActive ? 'text-cockpit-accent' : 'text-cockpit-text'}`}>
          {lesson.title}
        </span>
      </div>
      <div className="flex items-center gap-1 ml-5">
        <span className={`text-xs px-1.5 py-0.5 rounded border ${DIFFICULTY_COLORS[lesson.difficulty]}`}>
          {lesson.difficulty}
        </span>
        <span className="text-xs text-cockpit-text-dim">{lesson.estimatedMinutes}m</span>
      </div>
    </button>
  )
}
