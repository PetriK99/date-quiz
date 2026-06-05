import type { ReactNode } from 'react'

interface OptionCardProps {
  id: string
  label: string
  selected: boolean
  onSelect: (id: string) => void
  icon?: ReactNode
  name: string
}

export function OptionCard({
  id,
  label,
  selected,
  onSelect,
  icon,
  name,
}: OptionCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      name={name}
      onClick={() => onSelect(id)}
      className={`flex w-full min-h-11 items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-stone-800 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep focus-visible:ring-offset-2 ${
        selected
          ? 'border-rose-gold bg-rose-50/80 ring-2 ring-rose-400/50'
          : 'border-stone-100 bg-white hover:border-rose-soft hover:bg-cream/50'
      }`}
    >
      {icon && (
        <span className="flex h-10 w-10 shrink-0 items-center justify-center text-rose-deep" aria-hidden>
          {icon}
        </span>
      )}
      <span className="text-sm font-medium leading-snug sm:text-base">{label}</span>
    </button>
  )
}
