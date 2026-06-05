interface StepNavProps {
  onBack?: () => void
  onNext?: () => void
  nextLabel?: string
  nextDisabled?: boolean
  showBack?: boolean
}

const btnBase =
  'min-h-11 rounded-xl px-6 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep focus-visible:ring-offset-2'

export function StepNav({
  onBack,
  onNext,
  nextLabel = 'Seuraava',
  nextDisabled = false,
  showBack = true,
}: StepNavProps) {
  return (
    <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between">
      {showBack && onBack ? (
        <button
          type="button"
          onClick={onBack}
          className={`${btnBase} border border-stone-200 bg-white text-stone-700 hover:bg-stone-50`}
        >
          Takaisin
        </button>
      ) : (
        <span className="hidden sm:block" />
      )}
      {onNext && (
        <button
          type="button"
          onClick={onNext}
          disabled={nextDisabled}
          className={`${btnBase} bg-rose-deep text-white hover:bg-rose-deep/90 disabled:cursor-not-allowed disabled:opacity-40 sm:ml-auto`}
        >
          {nextLabel}
        </button>
      )}
    </div>
  )
}
