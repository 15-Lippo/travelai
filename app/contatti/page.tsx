import type { Metadata } from 'next'
import { LegalPage, LegalPlaceholder } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Contatti | travelAI',
  description: 'Come contattare il titolare di travelAI.',
}

export default function ContactPage() {
  return (
    <LegalPage title="Contatti">
      <p>Per domande sul servizio, segnalazioni o richieste sui dati personali, scrivici a:</p>
      <p>
        <LegalPlaceholder>[EMAIL DI CONTATTO]</LegalPlaceholder>
      </p>

      <h2>Titolare</h2>
      <p>
        <LegalPlaceholder>[NOME DEL TITOLARE]</LegalPlaceholder>
        <br />
        <LegalPlaceholder>[INDIRIZZO]</LegalPlaceholder>
      </p>

      <h2>Prenotazioni e rimborsi</h2>
      <p>travelAI non gestisce prenotazioni né pagamenti di viaggi. Per modifiche, cancellazioni o rimborsi contatta direttamente il fornitore con cui hai prenotato.</p>

      <h2>Richieste sui dati personali</h2>
      <p>Nell’oggetto della email indica “Privacy”. Per i dettagli sui tuoi diritti consulta l’<a href="/privacy">informativa privacy</a>.</p>
    </LegalPage>
  )
}
