import { useState } from 'react'
import { submitAnswers } from '../lib/submitAnswers'
import type { SummaryPayload } from '../types'

interface SummaryStepProps {
  summary: SummaryPayload
  message: string
  onMessageChange: (value: string) => void
  onSuccess: () => void
}

export function SummaryStep({
  summary,
  message,
  onMessageChange,
  onSuccess,
}: SummaryStepProps) {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async () => {
    setSubmitting(true)
    setError(null)
    try {
      await submitAnswers({ ...summary, message: message.trim() || undefined })
      onSuccess()
    } catch {
      setError('Lähetys epäonnistui. Yritä uudelleen.')
    } finally {
      setSubmitting(false)
    }
  }

  const rows = [
    { label: 'Tapahtuma', value: summary.activityLabel },
    { label: 'Syöminen', value: summary.foodLabel },
    { label: 'Kellonaika', value: summary.timeLabel },
    { label: 'Päivä', value: summary.dayLabel },
  ]

  return (
    <div>
      <h2 className="text-xl font-semibold text-stone-800">Yhteenveto</h2>
      <dl className="mt-6 space-y-4">
        {rows.map(({ label, value }) => (
          <div key={label}>
            <dt className="text-xs font-medium uppercase tracking-wide text-stone-500">
              {label}
            </dt>
            <dd className="mt-1 text-base text-stone-800">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-6">
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-stone-700">
          Terveiset / lisätoive
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => onMessageChange(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-xl border border-stone-200 bg-white px-4 py-3 text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep"
          placeholder="Vapaaehtoinen..."
        />
      </div>
      {error && (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={submitting}
        className="mt-6 min-h-12 w-full rounded-xl bg-rose-deep px-6 text-base font-medium text-white transition-colors hover:bg-rose-deep/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-deep focus-visible:ring-offset-2 disabled:opacity-50"
      >
        {submitting ? 'Lähetetään...' : 'Varmista treffit!'}
      </button>
    </div>
  )
}
