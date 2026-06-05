import { activityOptions } from '../data/options'
import { ActivityIcon } from './icons/ActivityIcons'
import { OptionCard } from './OptionCard'
import { ProgressIndicator } from './ProgressIndicator'
import { StepNav } from './StepNav'

interface StepBProps {
  selected?: string
  onSelect: (id: string) => void
  onNext: () => void
}

export function StepB({ selected, onSelect, onNext }: StepBProps) {
  return (
    <div>
      <ProgressIndicator currentStep="B" />
      <h2 id="step-b-heading" className="text-xl font-semibold text-stone-800">
        Mitä tehdään?
      </h2>
      <div
        className="mt-6 flex flex-col gap-3"
        role="radiogroup"
        aria-labelledby="step-b-heading"
      >
        {activityOptions.map((opt) => (
          <OptionCard
            key={opt.id}
            id={opt.id}
            label={opt.label}
            selected={selected === opt.id}
            onSelect={onSelect}
            name="activity"
            icon={<ActivityIcon iconId={opt.iconId} />}
          />
        ))}
      </div>
      <StepNav showBack={false} onNext={onNext} nextDisabled={!selected} />
    </div>
  )
}
