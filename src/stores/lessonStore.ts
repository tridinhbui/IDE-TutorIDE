import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lesson, Module, TestCase } from '@/curriculum/types'
import { modules, findLesson, getAllLessons } from '@/data/lessons'

export interface TestResult {
  description?: string
  input: string
  expected: string
  actual: string
  passed: boolean
}

export interface LessonRunState {
  lessonId: string
  output: string
  testResults: TestResult[]
  allPassed: boolean
  ranAt: number
}

export interface LiveValidation {
  lessonId: string
  testResults: TestResult[]
  allPassed: boolean
  checkedAt: number
}

interface LessonState {
  activeLessonId: string | null
  completedLessons: string[]
  lastRun: LessonRunState | null
  liveValidation: LiveValidation | null
  running: boolean

  getActiveLesson: () => Lesson | null
  getActiveModule: () => Module | null
  isLessonCompleted: (id: string) => boolean
  getModuleProgress: (moduleId: string) => { completed: number; total: number }

  selectLesson: (id: string) => void
  markCompleted: (id: string) => void
  setLastRun: (run: LessonRunState | null) => void
  setLiveValidation: (v: LiveValidation | null) => void
  setRunning: (r: boolean) => void
}

export const useLessonStore = create<LessonState>()(
  persist(
    (set, get) => ({
      activeLessonId: 'validate-email',
      completedLessons: [],
      lastRun: null,
      liveValidation: null,
      running: false,

      getActiveLesson: () => {
        const { activeLessonId } = get()
        if (!activeLessonId) return null
        return findLesson(activeLessonId)?.lesson ?? null
      },

      getActiveModule: () => {
        const { activeLessonId } = get()
        if (!activeLessonId) return null
        return findLesson(activeLessonId)?.module ?? null
      },

      isLessonCompleted: (id) => get().completedLessons.includes(id),

      getModuleProgress: (moduleId) => {
        const mod = modules.find(m => m.id === moduleId)
        if (!mod) return { completed: 0, total: 0 }
        const { completedLessons } = get()
        return {
          completed: mod.lessons.filter(l => completedLessons.includes(l.id)).length,
          total: mod.lessons.length,
        }
      },

      selectLesson: (id) => set({ activeLessonId: id, lastRun: null, liveValidation: null }),

      setLiveValidation: (v) => set({ liveValidation: v }),

      markCompleted: (id) => {
        const { completedLessons } = get()
        if (!completedLessons.includes(id)) {
          set({ completedLessons: [...completedLessons, id] })
        }
      },

      setLastRun: (run) => set({ lastRun: run, liveValidation: null }),
      setRunning: (r) => set({ running: r }),
    }),
    {
      name: 'lesson-progress',
      partialize: (s) => ({
        activeLessonId: s.activeLessonId,
        completedLessons: s.completedLessons,
      }),
    }
  )
)

export { modules, findLesson, getAllLessons }
