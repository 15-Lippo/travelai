'use client'

import { useState } from 'react'
import { useLocale } from '@/components/locale-provider'

const GOALS = [
  { id: 'rain', label: 'It’s raining' },
  { id: 'easier', label: 'Less tiring' },
  { id: 'cheaper', label: 'Spend less' },
  { id: 'different', label: 'Other activities' },
]

type DayAdjustProps = {
  /** Sends the change; resolves to an error message, or an empty string on success. */
  onAdjust: (goal: string) => Promise<string>
  onUndo?: () => void
}

export function DayAdjust({ onAdjust, onUndo }: DayAdjustProps) {
  const { t } = useLocale()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function run(goal: string) {
    setBusy(true)
    setError('')
    setError(await onAdjust(goal))
    setBusy(false)
  }

  return (
    <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
      <strong className="text-sm text-foreground">{t('Change this day')}</strong>
      <div className="preference-chips">
        {GOALS.map((goal) => (
          <button type="button" key={goal.id} className="preference-chip" onClick={() => run(goal.id)} disabled={busy}>
            {t(goal.label)}
          </button>
        ))}
        {onUndo && (
          <button type="button" className="preference-chip is-selected" onClick={onUndo} disabled={busy}>
            {t('Undo')}
          </button>
        )}
      </div>
      {busy && <p role="status" className="text-sm text-muted-foreground">{t('Updating the day…')}</p>}
      {error && <p role="alert" className="workspace-error">{error}</p>}
    </div>
  )
}
