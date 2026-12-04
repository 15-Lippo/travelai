'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { downloadTripPdf } from '@/lib/trip-pdf'
import type { TripPlan } from '@/lib/trip-plan'

type TripActionsProps = {
  tripId: string
  plan: TripPlan
  initialShareToken: string | null
}

export function TripActions({ tripId, plan, initialShareToken }: TripActionsProps) {
  const router = useRouter()
  const [shareToken, setShareToken] = useState(initialShareToken)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const shareUrl = shareToken ? `${window.location.origin}/s/${shareToken}` : ''

  async function updateShare(action: 'share' | 'revoke') {
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch(`/api/trips/${tripId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      })
      if (!response.ok) throw new Error('Request failed')
      const data = (await response.json()) as { shareToken: string | null }
      setShareToken(data.shareToken)
      setMessage(action === 'share' ? 'Link di sola lettura creato.' : 'Condivisione disattivata. Il link non funziona più.')
    } catch {
      setMessage('Non è stato possibile aggiornare la condivisione. Riprova.')
    } finally {
      setBusy(false)
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setMessage('Link copiato.')
    } catch {
      setMessage('Copia il link selezionandolo manualmente.')
    }
  }

  async function deleteTrip() {
    if (!window.confirm('Eliminare questo viaggio? L’azione non si può annullare.')) return
    setBusy(true)
    const response = await fetch(`/api/trips/${tripId}`, { method: 'DELETE' })
    if (response.ok) {
      router.replace('/trips')
      router.refresh()
    } else {
      setMessage('Non è stato possibile eliminare il viaggio. Riprova.')
      setBusy(false)
    }
  }

  return (
    <section aria-label="Azioni sul viaggio" className="flex flex-col gap-4 rounded-lg border border-border bg-card p-4">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="workspace-account-button" onClick={() => updateShare('share')} disabled={busy}>
          {shareToken ? 'Rigenera link' : 'Condividi'}
        </button>
        {shareToken && (
          <>
            <button type="button" className="workspace-account-button" onClick={copyLink}>
              Copia link
            </button>
            <button type="button" className="workspace-account-button" onClick={() => updateShare('revoke')} disabled={busy}>
              Disattiva condivisione
            </button>
          </>
        )}
        <button
          type="button"
          className="workspace-account-button"
          onClick={() => downloadTripPdf(plan, plan.headline.slice(0, 60) || 'viaggio')}
        >
          Scarica PDF
        </button>
        <button type="button" className="workspace-account-button" onClick={deleteTrip} disabled={busy}>
          Elimina viaggio
        </button>
      </div>
      {shareToken && (
        <label className="flex flex-col gap-1 text-sm text-muted-foreground">
          Link di sola lettura (non contiene i tuoi dati personali né le esigenze inserite)
          <input readOnly value={shareUrl} onFocus={(event) => event.currentTarget.select()} className="rounded-md border border-border bg-background px-3 py-2 text-foreground" />
        </label>
      )}
      {message && <p role="status" className="text-sm text-muted-foreground">{message}</p>}
    </section>
  )
}
