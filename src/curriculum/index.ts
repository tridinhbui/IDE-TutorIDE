export * from './types'
export { fullstackNodeTrack } from './fullstack-node'
export { thinkingTrack } from './thinking-track'
export { validateStep, validateRule, loadProjectFiles, getFilesToCheck } from './validator'

import { fullstackNodeTrack } from './fullstack-node'
import { thinkingTrack } from './thinking-track'
import type { Track } from './types'

export const allTracks: Track[] = [thinkingTrack, fullstackNodeTrack]

export function getTrackById(id: string): Track | undefined {
  return allTracks.find((t) => t.id === id)
}

export function getStageById(track: Track, stageId: string) {
  return track.stages.find((s) => s.id === stageId)
}

export function getStepById(track: Track, stageId: string, stepId: string) {
  const stage = getStageById(track, stageId)
  return stage?.steps.find((s) => s.id === stepId)
}

export function getNextStep(track: Track, currentStageId: string, currentStepId: string) {
  const stageIndex = track.stages.findIndex((s) => s.id === currentStageId)
  if (stageIndex === -1) return null

  const stage = track.stages[stageIndex]
  const stepIndex = stage.steps.findIndex((s) => s.id === currentStepId)
  if (stepIndex === -1) return null

  if (stepIndex < stage.steps.length - 1) {
    return { stageId: stage.id, stepId: stage.steps[stepIndex + 1].id }
  }

  if (stageIndex < track.stages.length - 1) {
    const nextStage = track.stages[stageIndex + 1]
    return { stageId: nextStage.id, stepId: nextStage.steps[0].id }
  }

  return null
}

export function getPrevStep(track: Track, currentStageId: string, currentStepId: string) {
  const stageIndex = track.stages.findIndex((s) => s.id === currentStageId)
  if (stageIndex === -1) return null

  const stage = track.stages[stageIndex]
  const stepIndex = stage.steps.findIndex((s) => s.id === currentStepId)
  if (stepIndex === -1) return null

  if (stepIndex > 0) {
    return { stageId: stage.id, stepId: stage.steps[stepIndex - 1].id }
  }

  if (stageIndex > 0) {
    const prevStage = track.stages[stageIndex - 1]
    return { stageId: prevStage.id, stepId: prevStage.steps[prevStage.steps.length - 1].id }
  }

  return null
}
