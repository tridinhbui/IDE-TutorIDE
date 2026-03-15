import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Track, Stage, Step, LearningProgress, StepValidationState } from '@/curriculum/types'
import { allTracks, getTrackById, getStageById, getStepById, getNextStep, getPrevStep } from '@/curriculum'

interface LearningState {
  activeTrackId: string | null
  activeStageId: string | null
  activeStepId: string | null
  progress: Record<string, LearningProgress>
  lastValidation: StepValidationState | null
  validating: boolean

  getActiveTrack: () => Track | null
  getActiveStage: () => Stage | null
  getActiveStep: () => Step | null
  isStepCompleted: (trackId: string, stepId: string) => boolean
  getCompletedStepsCount: (trackId: string) => number
  getTotalStepsCount: (trackId: string) => number

  selectTrack: (trackId: string) => void
  goToStep: (stageId: string, stepId: string) => void
  nextStep: () => void
  prevStep: () => void
  markStepCompleted: (trackId: string, stepId: string) => void
  setValidation: (validation: StepValidationState | null) => void
  setValidating: (validating: boolean) => void
  resetProgress: (trackId: string) => void
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      activeTrackId: 'thinking',
      activeStageId: 'basics',
      activeStepId: 'format-currency',
      progress: {},
      lastValidation: null,
      validating: false,

      getActiveTrack: () => {
        const { activeTrackId } = get()
        return activeTrackId ? getTrackById(activeTrackId) ?? null : null
      },

      getActiveStage: () => {
        const track = get().getActiveTrack()
        const { activeStageId } = get()
        return track && activeStageId ? getStageById(track, activeStageId) ?? null : null
      },

      getActiveStep: () => {
        const track = get().getActiveTrack()
        const { activeStageId, activeStepId } = get()
        return track && activeStageId && activeStepId
          ? getStepById(track, activeStageId, activeStepId) ?? null
          : null
      },

      isStepCompleted: (trackId, stepId) => {
        const { progress } = get()
        return progress[trackId]?.completedSteps.includes(stepId) ?? false
      },

      getCompletedStepsCount: (trackId) => {
        const { progress } = get()
        return progress[trackId]?.completedSteps.length ?? 0
      },

      getTotalStepsCount: (trackId) => {
        const track = getTrackById(trackId)
        if (!track) return 0
        return track.stages.reduce((sum, stage) => sum + stage.steps.length, 0)
      },

      selectTrack: (trackId) => {
        const track = getTrackById(trackId)
        if (!track) return

        const { progress } = get()
        const trackProgress = progress[trackId]

        if (trackProgress) {
          set({
            activeTrackId: trackId,
            activeStageId: trackProgress.currentStageId,
            activeStepId: trackProgress.currentStepId,
            lastValidation: null,
          })
        } else {
          const firstStage = track.stages[0]
          const firstStep = firstStage?.steps[0]
          set({
            activeTrackId: trackId,
            activeStageId: firstStage?.id ?? null,
            activeStepId: firstStep?.id ?? null,
            lastValidation: null,
            progress: {
              ...progress,
              [trackId]: {
                trackId,
                completedSteps: [],
                currentStageId: firstStage?.id ?? '',
                currentStepId: firstStep?.id ?? '',
                stepProgress: {},
              },
            },
          })
        }
      },

      goToStep: (stageId, stepId) => {
        const { activeTrackId, progress } = get()
        if (!activeTrackId) return

        set({
          activeStageId: stageId,
          activeStepId: stepId,
          lastValidation: null,
        })

        const trackProgress = progress[activeTrackId]
        if (trackProgress) {
          set({
            progress: {
              ...progress,
              [activeTrackId]: {
                ...trackProgress,
                currentStageId: stageId,
                currentStepId: stepId,
              },
            },
          })
        }
      },

      nextStep: () => {
        const track = get().getActiveTrack()
        const { activeStageId, activeStepId } = get()
        if (!track || !activeStageId || !activeStepId) return

        const next = getNextStep(track, activeStageId, activeStepId)
        if (next) {
          get().goToStep(next.stageId, next.stepId)
        }
      },

      prevStep: () => {
        const track = get().getActiveTrack()
        const { activeStageId, activeStepId } = get()
        if (!track || !activeStageId || !activeStepId) return

        const prev = getPrevStep(track, activeStageId, activeStepId)
        if (prev) {
          get().goToStep(prev.stageId, prev.stepId)
        }
      },

      markStepCompleted: (trackId, stepId) => {
        const { progress } = get()
        const trackProgress = progress[trackId]
        if (!trackProgress) return

        if (trackProgress.completedSteps.includes(stepId)) return

        set({
          progress: {
            ...progress,
            [trackId]: {
              ...trackProgress,
              completedSteps: [...trackProgress.completedSteps, stepId],
              stepProgress: {
                ...trackProgress.stepProgress,
                [stepId]: {
                  stepId,
                  completed: true,
                  attempts: (trackProgress.stepProgress[stepId]?.attempts ?? 0) + 1,
                  lastAttempt: new Date(),
                },
              },
            },
          },
        })
      },

      setValidation: (validation) => set({ lastValidation: validation }),

      setValidating: (validating) => set({ validating }),

      resetProgress: (trackId) => {
        const { progress } = get()
        const track = getTrackById(trackId)
        if (!track) return

        const firstStage = track.stages[0]
        const firstStep = firstStage?.steps[0]

        set({
          activeStageId: firstStage?.id ?? null,
          activeStepId: firstStep?.id ?? null,
          lastValidation: null,
          progress: {
            ...progress,
            [trackId]: {
              trackId,
              completedSteps: [],
              currentStageId: firstStage?.id ?? '',
              currentStepId: firstStep?.id ?? '',
              stepProgress: {},
            },
          },
        })
      },
    }),
    {
      name: 'learning-progress',
      partialize: (state) => ({
        activeTrackId: state.activeTrackId,
        activeStageId: state.activeStageId,
        activeStepId: state.activeStepId,
        progress: state.progress,
      }),
    }
  )
)

export { allTracks, getTrackById }
