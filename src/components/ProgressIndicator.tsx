import type { Step } from '../types'

const PROGRESS_STEPS: Step[] = ['B', 'C', 'D', 'E']

interface ProgressIndicatorProps {
  currentStep: Step
}

export function ProgressIndicator({ currentStep }: ProgressIndicatorProps) {
  const currentIndex = PROGRESS_STEPS.indexOf(currentStep)
  if (currentIndex < 0) return null

  return (
    <nav aria-label="Kyselyn eteneminen" className="mb-6">
      <ol className="flex items-center justify-between gap-1">
        {PROGRESS_STEPS.map((step, index) => {
          const isActive = index === currentIndex
          const isDone = index < currentIndex
          return (
            <li key={step} className="flex flex-1 items-center">
              <span
                className={`block h-1.5 w-full rounded-full transition-colors ${
                  isActive
                    ? 'bg-rose-deep'
                    : isDone
                      ? 'bg-rose-gold'
                      : 'bg-stone-200'
                }`}
                aria-current={isActive ? 'step' : undefined}
              />
            </li>
          )
        })}
      </ol>
      <p className="mt-2 text-center text-xs text-stone-500">
        Vaihe {currentIndex + 1} / {PROGRESS_STEPS.length}
      </p>
    </nav>
  )
}
