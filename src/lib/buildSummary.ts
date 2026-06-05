import {
  activityOptions,
  dateOptions,
  foodOptions,
  FOOD_OTHER_ID,
  getOptionLabel,
  timeOptions,
} from '../data/options'
import type { Answers, SummaryPayload } from '../types'

export function buildSummaryPayload(answers: Answers): SummaryPayload {
  const activityLabel = getOptionLabel(activityOptions, answers.activity)
  let foodLabel = getOptionLabel(foodOptions, answers.food)
  if (answers.food === FOOD_OTHER_ID && answers.foodOther?.trim()) {
    foodLabel = answers.foodOther.trim()
  }
  const timeLabel = getOptionLabel(timeOptions, answers.time)
  const dayLabel = getOptionLabel(dateOptions, answers.day)

  return {
    activityLabel,
    foodLabel,
    timeLabel,
    dayLabel,
    message: answers.message,
  }
}
