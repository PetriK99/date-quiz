import { useCallback, useEffect, useState } from 'react'
import { pickRandomGradientId } from '../data/gradients'
import type { Answers, QuizState, Step } from '../types'
import { STORAGE_KEY } from '../types'

const defaultState = (): QuizState => ({
  step: 'A',
  answers: {},
  gradientId: pickRandomGradientId(),
})

function loadState(): QuizState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultState()
    const parsed = JSON.parse(raw) as QuizState
    if (!parsed.step || !parsed.gradientId) return defaultState()
    return {
      step: parsed.step,
      answers: parsed.answers ?? {},
      gradientId: parsed.gradientId,
    }
  } catch {
    return defaultState()
  }
}

function saveState(state: QuizState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function usePersistedState() {
  const [state, setState] = useState<QuizState>(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const setStep = useCallback((step: Step) => {
    setState((prev) => ({ ...prev, step }))
  }, [])

  const setAnswers = useCallback((updater: (prev: Answers) => Answers) => {
    setState((prev) => ({
      ...prev,
      answers: updater(prev.answers),
    }))
  }, [])

  const replaceAnswers = useCallback((answers: Answers) => {
    setState((prev) => ({ ...prev, answers }))
  }, [])

  return { state, setStep, setAnswers, replaceAnswers }
}
