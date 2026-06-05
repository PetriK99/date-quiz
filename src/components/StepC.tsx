import { foodOptions, FOOD_OTHER_ID } from '../data/options'
import { OptionCard } from './OptionCard'
import { ProgressIndicator } from './ProgressIndicator'
import { StepNav } from './StepNav'

interface StepCProps {
  selected?: string
  foodOther?: string
  onSelect: (id: string) => void
  onFoodOtherChange: (value: string) => void
  onBack: () => void
  onNext: () => void
}

export function StepC({
  selected,
  foodOther,
  onSelect,
  onFoodOtherChange,
  onBack,
  onNext,
}: StepCProps) {
  const needsOtherText = selected === FOOD_OTHER_ID
  const canProceed =
    !!selected && (!needsOtherText || (foodOther?.trim().length ?? 0) > 0)

  return (
    <div>
      <ProgressIndicator currentStep="C" />
      <h2 className="text-xl font-semibold text-stone-800">Syödäänkö jotain?</h2>
      <div className="mt-6 flex flex-col gap-3" role="radiogroup" aria-label="Syödäänkö jotain?">
        {foodOptions.map((opt) => (
          <OptionCard
            key={opt.id}
            id={opt.id}
            label={opt.label}
            selected={selected === opt.id}
            onSelect={onSelect}
            name="food"
          />
        ))}
      </div>
      {needsOtherText && (
        <div className="mt-4">
          <label htmlFor="food-other" className="mb-2 block text-sm font-medium text-stone-700">
            Kerro mitä haluaisit
          </label>
          <input
            id="food-other"
            type="text"
            value={foodOther ?? ''}
            onChange={(e) => onFoodOtherChange(e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep"
            placeholder="Esim. sushi, salaatti..."
          />
        </div>
      )}
      <StepNav onBack={onBack} onNext={onNext} nextDisabled={!canProceed} />
    </div>
  )
}
