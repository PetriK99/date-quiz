import type { ReactElement } from 'react'

const iconClass = 'h-8 w-8'

export function WalkCityIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="6" y="28" width="12" height="14" rx="1" fill="currentColor" opacity="0.3" />
      <rect x="30" y="24" width="10" height="18" rx="1" fill="currentColor" opacity="0.25" />
      <circle cx="18" cy="14" r="4" fill="currentColor" />
      <path d="M18 18v8M14 22h8M16 30l-2 8M20 30l2 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 38h32" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="36" cy="10" r="5" fill="currentColor" opacity="0.2" />
    </svg>
  )
}

export function HikeIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path d="M4 36 L16 20 L24 28 L36 12 L44 36 Z" fill="currentColor" opacity="0.2" />
      <path d="M4 36 L16 20 L24 28 L36 12" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="30" cy="10" r="3" fill="currentColor" opacity="0.4" />
      <circle cx="20" cy="16" r="3" fill="currentColor" />
      <path d="M20 19v6M17 23h6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

export function DiningIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <ellipse cx="24" cy="34" rx="16" ry="4" fill="currentColor" opacity="0.15" />
      <path d="M14 20v14M14 20c0-4 4-6 4-6s4 2 4 6M22 14v20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M30 14v8c0 3 2 5 4 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function ConcertIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="10" y="16" width="28" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M16 36v4M24 36v6M32 36v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 26v-6M24 28v-8M30 24v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function ChurchIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path d="M24 6v8M20 10h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 38h24v-16l-12-10-12 10v16z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 38v-8h8v8" stroke="currentColor" strokeWidth="1.5" />
      <rect x="18" y="22" width="4" height="6" rx="0.5" fill="currentColor" opacity="0.3" />
      <rect x="26" y="22" width="4" height="6" rx="0.5" fill="currentColor" opacity="0.3" />
    </svg>
  )
}

export function BeachIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <path d="M4 28c8-4 16-4 24 0s16 4 20 0" stroke="currentColor" strokeWidth="2" />
      <path d="M4 34h40" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
      <circle cx="36" cy="12" r="6" fill="currentColor" opacity="0.25" />
      <path d="M8 38l4-8 4 4 4-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
    </svg>
  )
}

export function CyclingIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="14" cy="32" r="8" stroke="currentColor" strokeWidth="2" />
      <circle cx="34" cy="32" r="8" stroke="currentColor" strokeWidth="2" />
      <path d="M14 32l10-14 6 6 8-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="24" cy="14" r="3" fill="currentColor" />
    </svg>
  )
}

export function OtherIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="16" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
      <path d="M24 16v16M16 24h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

const iconMap: Record<string, () => ReactElement> = {
  'walk-city': WalkCityIcon,
  hike: HikeIcon,
  dining: DiningIcon,
  concert: ConcertIcon,
  church: ChurchIcon,
  beach: BeachIcon,
  cycling: CyclingIcon,
  other: OtherIcon,
}

export function ActivityIcon({ iconId }: { iconId: string }) {
  const Icon = iconMap[iconId] ?? OtherIcon
  return <Icon />
}
