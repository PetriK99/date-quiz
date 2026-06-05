import type { ReactNode } from 'react'
import { getGradientById } from '../data/gradients'

interface WizardLayoutProps {
  gradientId: string
  children: ReactNode
}

export function WizardLayout({ gradientId, children }: WizardLayoutProps) {
  const gradient = getGradientById(gradientId)

  return (
    <div
      className={`min-h-dvh px-4 py-8 transition-colors duration-500 ${gradient.className}`}
    >
      <div className="mx-auto w-full max-w-md">
        <div className="rounded-2xl border border-white/60 bg-white/85 p-6 shadow-sm backdrop-blur-sm sm:p-8">
          {children}
        </div>
      </div>
    </div>
  )
}
