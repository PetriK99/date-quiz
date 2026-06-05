import type { ActivityOption, OptionItem } from '../types'

export const stepAOptions: OptionItem[] = [
  { id: 'yes', label: 'Joo' },
  { id: 'maybe', label: 'Ehkä' },
  { id: 'no', label: 'En' },
]

export const activityOptions: ActivityOption[] = [
  { id: 'walk-city', label: 'Kävely kaupungilla', iconId: 'walk-city' },
  { id: 'hike', label: 'Vaellus luonnossa', iconId: 'hike' },
  { id: 'dining', label: 'Ruokailu', iconId: 'dining' },
  { id: 'concert', label: 'Musiikkikonsertti', iconId: 'concert' },
  { id: 'church', label: 'Hengellinen tapahtuma', iconId: 'church' },
  { id: 'beach', label: 'Uimarantapäivä', iconId: 'beach' },
  { id: 'cycling', label: 'Pyöräily', iconId: 'cycling' },
  { id: 'other', label: 'Jokin muu, voidaan sopia myöhemmin', iconId: 'other' },
]

export const foodOptions: OptionItem[] = [
  { id: 'coffee', label: 'Kahvittelua' },
  { id: 'pizza', label: 'Pizzaa' },
  { id: 'burger', label: 'Hampurilaista' },
  { id: 'pasta', label: 'Pastaa' },
  { id: 'nepali', label: 'Nepalilaista' },
  { id: 'other-food', label: 'Jotain muuta, mitä?' },
]

export const FOOD_OTHER_ID = 'other-food'

export const timeOptions: OptionItem[] = [
  { id: 'morning', label: 'Aamulla' },
  { id: 'afternoon', label: 'Iltapäivällä' },
  { id: 'early-evening', label: 'Alkuillasta' },
  { id: 'late-evening', label: 'Myöhään illalla' },
]

const WEEKDAYS_FI = [
  'Sunnuntai',
  'Maanantai',
  'Tiistai',
  'Keskiviikko',
  'Torstai',
  'Perjantai',
  'Lauantai',
]

function buildDateOptions(): OptionItem[] {
  const options: OptionItem[] = []
  const start = new Date(2026, 5, 8)
  const end = new Date(2026, 5, 21)

  for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
    const weekday = WEEKDAYS_FI[d.getDay()]
    const day = d.getDate()
    const month = d.getMonth() + 1
    const id = `${d.getFullYear()}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    options.push({
      id,
      label: `${weekday} ${day}.${month}.`,
    })
  }

  return options
}

export const dateOptions: OptionItem[] = buildDateOptions()

export function getOptionLabel(
  options: OptionItem[],
  id: string | undefined,
): string {
  if (!id) return ''
  return options.find((o) => o.id === id)?.label ?? id
}
