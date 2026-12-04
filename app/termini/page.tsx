import type { Metadata } from 'next'
import { LegalPage, LegalPlaceholder } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Termini di servizio | travelAI',
  description: 'Condizioni di utilizzo di travelAI, degli itinerari generati con AI e dei link di affiliazione.',
}

export default function TermsPage() {
  return (
    <LegalPage title="Termini di servizio">
      <h2>1. Il servizio</h2>
      <p>travelAI crea bozze di itinerario di viaggio con l’intelligenza artificiale. Il servizio è gratuito. travelAI non è un’agenzia di viaggi: non effettua prenotazioni, non riscuote pagamenti per i viaggi e non garantisce disponibilità di voli, alloggi o attività.</p>

      <h2>2. Account</h2>
      <p>Per salvare l’accesso serve un account con email e password. Sei responsabile della riservatezza delle tue credenziali e delle attività svolte dal tuo account.</p>

      <h2>3. Contenuti generati con AI</h2>
      <p>Itinerari, consigli su ristoranti, trasporti, sicurezza, budget e documenti sono generati automaticamente e possono contenere errori o informazioni non aggiornate. Prima di partire verifica orari, prezzi, disponibilità, requisiti d’ingresso e avvisi di viaggio sulle fonti ufficiali.</p>

      <h2>4. Link di affiliazione e partner</h2>
      <p>Alcuni link portano a siti di partner. travelAI può ricevere una commissione se prenoti tramite questi link, senza costi aggiuntivi per te. Prezzi, disponibilità e condizioni sono stabiliti dai partner, con i quali il contratto di prenotazione si conclude direttamente.</p>

      <h2>5. Uso consentito</h2>
      <p>Non puoi usare travelAI per attività illecite, per aggirare le misure di sicurezza, per raccogliere dati in modo automatizzato o per sovraccaricare il servizio.</p>

      <h2>6. Limitazione di responsabilità</h2>
      <p>Nei limiti consentiti dalla legge, travelAI non risponde dei danni derivanti dall’uso degli itinerari, dei link di terze parti o dell’interruzione del servizio. Nulla di questo limita i diritti che la legge riconosce ai consumatori.</p>

      <h2>7. Modifiche al servizio</h2>
      <p>Possiamo modificare, sospendere o interrompere funzioni del servizio, anche per motivi tecnici o di sicurezza, dando ragionevole preavviso quando possibile.</p>

      <h2>8. Legge applicabile e foro competente</h2>
      <p>
        Legge applicabile e foro competente: <LegalPlaceholder>[DA COMPILARE]</LegalPlaceholder>.
      </p>

      <h2>9. Contatti</h2>
      <p>
        Titolare: <LegalPlaceholder>[NOME DEL TITOLARE]</LegalPlaceholder>. Per domande sui termini: <LegalPlaceholder>[EMAIL DI CONTATTO]</LegalPlaceholder>.
      </p>
    </LegalPage>
  )
}
