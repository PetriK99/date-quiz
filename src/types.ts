export type Step = 'A' | 'B' | 'C' | 'D' | 'E' | 'summary' | 'thanks' | 'rejected'

export type InviteAnswer = 'yes' | 'maybe' | 'no'

export interface Answers {
  invite?: InviteAnswer
  activity?: string
  food?: string
  foodOther?: string
  time?: string
  day?: string
  message?: string
}

export interface QuizState {
  step: Step
  answers: Answers
  gradientId: string
}

export interface OptionItem {
  id: string
  label: string
}

export interface ActivityOption extends OptionItem {
  iconId: string
}

export interface SummaryPayload {
  activityLabel: string
  foodLabel: string
  timeLabel: string
  dayLabel: string
  message?: string
}

export const STORAGE_KEY = 'date-quiz-v1'
