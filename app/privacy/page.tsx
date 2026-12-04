import type { Metadata } from 'next'
import { LegalPage, LegalPlaceholder } from '@/components/legal-page'

export const metadata: Metadata = {
  title: 'Informativa privacy | travelAI',
  description: 'Come travelAI tratta i dati personali: account, richieste di viaggio e servizi di terze parti.',
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Informativa privacy">
      <p>Questa informativa spiega quali dati trattiamo quando usi travelAI, per quali scopi e quali servizi di terze parti vengono utilizzati.</p>

      <h2>1. Titolare del trattamento</h2>
      <p>
        Titolare del trattamento: <LegalPlaceholder>[NOME DEL TITOLARE]</LegalPlaceholder>, <LegalPlaceholder>[INDIRIZZO]</LegalPlaceholder>.
        Contatto per la privacy: <LegalPlaceholder>[EMAIL DI CONTATTO]</LegalPlaceholder>.
      </p>

      <h2>2. Dati che trattiamo</h2>
      <ul>
        <li><strong>Account:</strong> nome, indirizzo email e password (conservata in forma protetta, mai in chiaro) e dati di sessione. Sono gestiti con Better Auth e conservati in un database PostgreSQL di Neon.</li>
        <li><strong>Richieste di viaggio:</strong> città di partenza, destinazione, date, numero di viaggiatori, budget, stili e interessi che inserisci nel modulo.</li>
        <li><strong>Esigenze (dati sulla salute):</strong> passeggino, bambini piccoli, viaggiatori anziani, mobilità ridotta, poche camminate, allergie o dieta, più il testo libero che scrivi. Sono dati sulla salute: li trattiamo solo se dai il consenso esplicito prima di generare l’itinerario, e li usiamo per adattare ritmo, pause e attività. Non verifichiamo accessibilità o allergeni dei luoghi: queste informazioni vanno sempre confermate con la struttura.</li>
        <li><strong>Viaggi salvati:</strong> se scegli Salva, conserviamo nel tuo account il titolo, la destinazione, le date e l’itinerario generato. Il piano può contenere indicazioni adattate alle esigenze che hai scelto. Puoi riaprire, condividere o eliminare un viaggio salvato in ogni momento.</li>
        <li><strong>Posizione:</strong> trattata solo se scegli “Usa la mia posizione” nella sezione Vicino a me. Le coordinate vengono inviate a OpenStreetMap per la ricerca e non vengono conservate da travelAI.</li>
        <li><strong>Dati di navigazione e clic sui link dei partner:</strong> descritti nella <a href="/cookie">Cookie policy</a>.</li>
      </ul>

      <h2>3. Servizi di terze parti utilizzati</h2>
      <ul>
        <li><strong>Google Gemini:</strong> le preferenze di viaggio che inserisci vengono inviate all’API di Google per generare l’itinerario. Le esigenze sulla salute vengono inviate solo dopo il tuo consenso esplicito. Non inviamo la password né i dati dell’account.</li>
        <li><strong>OpenStreetMap (Overpass API):</strong> per cercare ristoranti e luoghi vicino alla posizione che hai condiviso.</li>
        <li><strong>Travelpayouts:</strong> il testo digitato nei campi città viene inviato al servizio di suggerimenti città. I link ai partner passano per il servizio di affiliazione tp.media, che registra il clic e la sua provenienza per il calcolo delle commissioni.</li>
        <li><strong>Wikimedia Commons:</strong> per trovare foto dei luoghi viene cercato il nome della destinazione. La ricerca non contiene dati personali.</li>
        <li><strong>Google Maps:</strong> i link alle mappe si aprono solo quando li selezioni; da quel momento si applicano le condizioni di Google.</li>
        <li><strong>Vercel Analytics:</strong> statistiche aggregate di utilizzo del sito in produzione.</li>
        <li><strong>Partner di prenotazione:</strong> quando segui un link di prenotazione, i dati che inserisci sul sito del partner sono trattati dal partner secondo la sua informativa.</li>
      </ul>

      <h2>4. Finalità e basi giuridiche</h2>
      <ul>
        <li>Creazione e gestione dell’account, accesso e sicurezza: esecuzione del servizio richiesto.</li>
        <li>Generazione degli itinerari, ricerca di luoghi e suggerimenti città: esecuzione del servizio richiesto.</li>
        <li>Esigenze sulla salute (passeggino, allergie, mobilità ridotta e simili): consenso esplicito, dato prima di ogni richiesta di generazione (art. 9 GDPR).</li>
        <li>Salvataggio, riapertura, condivisione tramite link e download PDF dei viaggi: esecuzione del servizio richiesto dall’utente.</li>
        <li>Tracciamento dei clic sui link di affiliazione: interesse legittimo del titolare a misurare le segnalazioni, ove il tracciamento non sia strettamente necessario; dove richiesto dalla legge, previo consenso.</li>
      </ul>

      <h2>5. Conservazione</h2>
      <p>
        I dati dell’account restano disponibili finché l’account è attivo. Gli itinerari generati restano visibili nella pagina finché non ricarichi o chiudi la scheda. Solo se scegli Salva, l’itinerario resta nel tuo account finché non lo elimini. Un link di condivisione resta attivo finché non lo revochi o non elimini il viaggio.
      </p>

      <h2>6. Trasferimenti fuori dall’UE</h2>
      <p>
        Alcuni fornitori (ad esempio Google, Vercel e Travelpayouts) possono trattare dati al di fuori dello Spazio economico europeo. In questi casi il trasferimento si basa sulle garanzie previste dalle loro informative e dalla normativa applicabile.
      </p>

      <h2>7. I tuoi diritti</h2>
      <p>
        Puoi chiedere accesso, rettifica, cancellazione, limitazione od opposizione al trattamento e portabilità dei dati, scrivendo a <LegalPlaceholder>[EMAIL DI CONTATTO]</LegalPlaceholder>.
        Hai inoltre diritto di proporre reclamo all’autorità di controllo competente, in Italia il Garante per la protezione dei dati personali.
      </p>

      <h2>8. Aggiornamenti</h2>
      <p>Questa informativa può essere aggiornata. Ultimo aggiornamento: <LegalPlaceholder>[DATA]</LegalPlaceholder>.</p>
    </LegalPage>
  )
}
