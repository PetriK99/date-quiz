import type { SummaryPayload } from '../types'

const FORM_ID = import.meta.env.VITE_FORMSPREE_FORM_ID

/**
 * Lähettää yhteenvedon kyselyn tekijälle Formspreen kautta (sähköposti).
 *
 * Käyttää FormDataa — Formspree hyväksyy tämän luotettavimmin selainlähetyksissä.
 * Vaihtoehto myöhemmin: Vercel API route tai suora JSON, jos lomake on konfiguroitu siihen.
 */
export async function submitAnswers(payload: SummaryPayload): Promise<void> {
  if (!FORM_ID) {
    console.warn('VITE_FORMSPREE_FORM_ID puuttuu')
    throw new Error('Lomaketta ei ole konfiguroitu')
  }

  const formId = FORM_ID.replace(/^https:\/\/formspree\.io\/f\//, '').replace(/\/$/, '')

  const body = new FormData()
  body.append('_subject', 'Treffikyselyn vastaus')
  body.append('tapahtuma', payload.activityLabel)
  body.append('syominen', payload.foodLabel)
  body.append('kellonaika', payload.timeLabel)
  body.append('paiva', payload.dayLabel)
  body.append('terveiset', payload.message ?? '')

  const res = await fetch(`https://formspree.io/f/${formId}`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body,
  })

  if (!res.ok) {
    let detail = ''
    try {
      const data = (await res.json()) as { error?: string }
      detail = data.error ?? ''
    } catch {
      detail = await res.text().catch(() => '')
    }
    console.error('Formspree virhe:', res.status, detail)
    throw new Error('Lähetys epäonnistui')
  }
}
