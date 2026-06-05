export interface GradientOption {
  id: string
  className: string
}

/** Pehmeät gradienttitaustat — valitaan satunnaisesti session alussa */
export const gradients: GradientOption[] = [
  {
    id: 'rose-cream',
    className: 'bg-gradient-to-br from-rose-50 via-cream to-amber-50',
  },
  {
    id: 'warm-blush',
    className: 'bg-gradient-to-br from-rose-100/80 via-cream to-stone-50',
  },
  {
    id: 'golden-hour',
    className: 'bg-gradient-to-br from-amber-50 via-cream to-rose-50',
  },
  {
    id: 'soft-evening',
    className: 'bg-gradient-to-br from-stone-50 via-rose-50/60 to-cream-dark',
  },
  {
    id: 'garden-light',
    className: 'bg-gradient-to-br from-rose-50 to-cream-dark via-amber-50/40',
  },
]

export function pickRandomGradientId(): string {
  const index = Math.floor(Math.random() * gradients.length)
  return gradients[index].id
}

export function getGradientById(id: string): GradientOption {
  return gradients.find((g) => g.id === id) ?? gradients[0]
}
