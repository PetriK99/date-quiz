import { timeOptions } from '../data/options'
import { OptionCard } from './OptionCard'
import { ProgressIndicator } from './ProgressIndicator'
import { StepNav } from './StepNav'

interface StepDProps {
  selected?: string
  onSelect: (id: string) => void
  onBack: () => void
  onNext: () => void
}

export function StepD({ selected, onSelect, onBack, onNext }: StepDProps) {
  return (
    <div>
      <ProgressIndicator currentStep="D" />
      <h2 className="text-xl font-semibold text-stone-800">Mihin kellon aikaan nähdään?</h2>
      <div className="mt-6 flex flex-col gap-3" role="radiogroup" aria-label="Kellonaika">
        {timeOptions.map((opt) => (
          <OptionCard
            key={opt.id}
            id={opt.id}
            label={opt.label}
            selected={selected === opt.id}
            onSelect={onSelect}
            name="time"
          />
        ))}
      </div>
      <StepNav onBack={onBack} onNext={onNext} nextDisabled={!selected} />
    </div>
  )
}
