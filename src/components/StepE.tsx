import { dateOptions } from '../data/options'
import { OptionCard } from './OptionCard'
import { ProgressIndicator } from './ProgressIndicator'
import { StepNav } from './StepNav'

interface StepEProps {
  selected?: string
  onSelect: (id: string) => void
  onBack: () => void
  onNext: () => void
}

export function StepE({ selected, onSelect, onBack, onNext }: StepEProps) {
  return (
    <div>
      <ProgressIndicator currentStep="E" />
      <h2 className="text-xl font-semibold text-stone-800">Mikä päivä nähdään?</h2>
      <div
        className="mt-6 max-h-[50vh] overflow-y-auto flex flex-col gap-2 pr-1"
        role="radiogroup"
        aria-label="Päivä"
      >
        {dateOptions.map((opt) => (
          <OptionCard
            key={opt.id}
            id={opt.id}
            label={opt.label}
            selected={selected === opt.id}
            onSelect={onSelect}
            name="day"
          />
        ))}
      </div>
      <StepNav onBack={onBack} onNext={onNext} nextDisabled={!selected} />
    </div>
  )
}
