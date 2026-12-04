import type { Metadata } from 'next'
import { LegalPage } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Cookie policy | travelAI',
  description: 'Quali cookie e tecnologie simili usa travelAI e come gestirli.',
}

export default function CookiePage() {
  return (
    <LegalPage title="Cookie policy">
      <p>travelAI usa cookie tecnici necessari al funzionamento del sito e alcuni cookie di terze parti legati ai servizi di affiliazione e di statistica.</p>

      <h2>Cookie tecnici</h2>
      <ul>
        <li><strong>Cookie di sessione:</strong> mantiene l’accesso al tuo account. Dura fino a 7 giorni, come configurato per l’autenticazione.</li>
        <li><strong>Preferenza lingua (<code>travelai-locale</code>):</strong> ricorda la lingua scelta. Dura un anno. La stessa preferenza è salvata nel browser per il ripristino automatico.</li>
      </ul>

      <h2>Cookie di terze parti</h2>
      <ul>
        <li><strong>Travelpayouts e tp.media:</strong> lo script di affiliazione caricato dal sito e i link ai partner possono impostare cookie per registrare i clic e le eventuali prenotazioni. La durata dipende dal partner.</li>
        <li><strong>Vercel Analytics:</strong> statistiche aggregate di utilizzo, attive in produzione.</li>
      </ul>

      <h2>Come gestire i cookie</h2>
      <p>
        Puoi bloccare o cancellare i cookie dalle impostazioni del browser. Bloccare i cookie tecnici impedisce l’accesso all’account. Per i cookie dei partner consulta le loro informative, raggiungibili dai rispettivi siti.
      </p>

      <h2>Contatti</h2>
      <p>
        Titolare del trattamento: Francesco Lippo. Per domande sui cookie scrivi a <a href="mailto:lippo.f80@gmail.com">lippo.f80@gmail.com</a>, oppure usa la pagina <a href="/contatti">Contatti</a>.
      </p>

      <p>Ultimo aggiornamento: 4 dicembre 2026.</p>
    </LegalPage>
  )
}
