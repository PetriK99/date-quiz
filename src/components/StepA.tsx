import { stepAOptions } from '../data/options'
import type { InviteAnswer } from '../types'

interface StepAProps {
  onSelect: (answer: InviteAnswer) => void
}

const btnBase =
  'min-h-12 w-full rounded-xl border-2 px-6 text-base font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep focus-visible:ring-offset-2'

export function StepA({ onSelect }: StepAProps) {
  return (
    <div>
      <h1 className="text-center text-xl font-semibold leading-snug text-stone-800 sm:text-2xl">
        Lähdetkö kahville / treffeille kanssani?
      </h1>
      <div className="mt-8 flex flex-col gap-3" role="group" aria-label="Vastaus">
        {stepAOptions.map((opt) => (
          <button
            key={opt.id}
            type="button"
            onClick={() => onSelect(opt.id as InviteAnswer)}
            className={`${btnBase} border-stone-100 bg-white text-stone-800 hover:border-rose-soft hover:bg-rose-50/50`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  )
}
