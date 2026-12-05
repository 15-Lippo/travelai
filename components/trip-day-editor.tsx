'use client'

import { useId, useState } from 'react'
import { useRouter } from 'next/navigation'

type DayEdit = { mode: 'rain' } | { mode: 'custom'; request: string }

export function TripDayEditor({ tripId, dayIndex }: { tripId: string; dayIndex: number }) {
  const router = useRouter()
  const headingId = useId()
  const inputId = useId()
  const [request, setRequest] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState('')

  async function applyEdit(edit: DayEdit) {
    setBusy(true)
    setMessage('')
    try {
      const response = await fetch(`/api/trips/${tripId}/days/${dayIndex}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(edit),
      })
      const data = (await response.json().catch(() => null)) as { error?: string } | null
      if (!response.ok) {
        setMessage(data?.error ?? 'Non è stato possibile modificare il giorno. Riprova.')
        return
      }
      setRequest('')
      router.refresh()
    } catch {
      setMessage('Connessione interrotta. Le tue scelte sono ancora qui: riprova.')
    } finally {
      setBusy(false)
    }
  }

  function submitCustomEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = request.trim()
    if (text.length >= 3) applyEdit({ mode: 'custom', request: text })
  }

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-3 rounded-md border border-border bg-card p-3">
      <h4 id={headingId} className="text-sm font-medium text-foreground">Modifica questo giorno</h4>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="workspace-account-button" onClick={() => applyEdit({ mode: 'rain' })} disabled={busy}>
          Piove
        </button>
      </div>
      <form onSubmit={submitCustomEdit} className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">Cosa vuoi cambiare in questo giorno</label>
        <input
          id={inputId}
          value={request}
          onChange={(event) => setRequest(event.target.value)}
          maxLength={300}
          disabled={busy}
          placeholder="Es. meno camminate, più musei"
          className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground"
        />
        <button type="submit" className="workspace-account-button" disabled={busy || request.trim().length < 3}>
          Applica modifica
        </button>
      </form>
      {busy && <p role="status" className="text-sm text-muted-foreground">Sto aggiornando questo giorno…</p>}
      {message && <p role="alert" className="text-sm text-muted-foreground">{message}</p>}
    </section>
  )
}
