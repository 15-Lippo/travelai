export const supportedLocales = ['en', 'it', 'es', 'fr', 'de', 'pt', 'zh', 'ja', 'ar'] as const
export type Locale = (typeof supportedLocales)[number]

type TranslationValues = Record<string, string | number>

export const localeNames: Record<Locale, string> = {
  en: 'English', it: 'Italiano', es: 'Español', fr: 'Français', de: 'Deutsch',
  pt: 'Português', zh: '中文', ja: '日本語', ar: 'العربية',
}

const italianMessages: Record<string, string> = {
  'Your needs (optional)': 'Esigenze (facoltativo)',
  'Stroller': 'Passeggino',
  'Young children': 'Bambini piccoli',
  'Older travelers': 'Viaggiatori anziani',
  'Reduced mobility': 'Mobilità ridotta',
  'Few walks': 'Poche camminate',
  'Allergies or diet': 'Allergie o dieta',
  'These details can relate to health. We use them only to adapt pace, breaks and activities.': 'Questi dati possono riguardare la salute. Li usiamo solo per adattare ritmo, pause e attività.',
  'I agree that these health-related details are sent to Google Gemini to adapt my plan.': 'Acconsento all’invio di questi dati sulla salute a Google Gemini per adattare il mio itinerario.',
  'Please confirm that your health-related details can be sent to Gemini.': 'Conferma che i dati sulla salute possono essere inviati a Gemini.',
  'Save trip': 'Salva viaggio',
  'Change this day': 'Modifica questo giorno',
  'It’s raining': 'Piove',
  'Less tiring': 'Meno faticoso',
  'Spend less': 'Spendi meno',
  'Other activities': 'Altre attività',
  'Undo': 'Annulla modifica',
  'Updating the day…': 'Sto aggiornando il giorno…',
  'Trip saved': 'Viaggio salvato',
  'Sign in to save this trip': 'Accedi per salvare questo viaggio',
  'To be confirmed with the venue': 'Da confermare con la struttura',
  'Customize this trip': 'Personalizza questo viaggio',
  'My trips': 'I miei viaggi',
  'Could not save this trip.': 'Non è stato possibile salvare il viaggio. Riprova.',
  'Language': 'Lingua',
  'Choose language': 'Scegli la lingua',
  'Close menu': 'Chiudi il menu',
  'Open menu': 'Apri il menu',
  'Install': 'Installa',
  'Install travel AI': 'Installa travel AI',
  'Tap Share, then Add to Home Screen.': 'Tocca Condividi, poi Aggiungi alla schermata Home.',
  'Near me': 'Vicino a me',
  'EXPLORE YOUR SURROUNDINGS': 'ESPLORA I DINTORNI',
  'Good places, right around you.': 'Posti interessanti, proprio qui vicino.',
  'Find nearby restaurants, cafes, and interesting places to visit within about 1.5 km.': 'Trova ristoranti, bar e luoghi interessanti da visitare nelle vicinanze, entro circa 1,5 km.',
  'Use my location': 'Usa la mia posizione',
  'Finding your location…': 'Rilevo la tua posizione…',
  'Looking nearby…': 'Cerco nei dintorni…',
  'Your location is sent to OpenStreetMap for this search; travelAI does not store it.': 'La tua posizione viene inviata a OpenStreetMap per la ricerca; travelAI non la conserva.',
  'Find restaurants on Google Maps': 'Trova ristoranti su Google Maps',
  'Find things to see on Google Maps': 'Trova luoghi da visitare su Google Maps',
  'Google Maps receives your coordinates only if you open one of these links.': 'Google Maps riceve le tue coordinate solo se apri uno di questi link.',
  'Filter nearby places': 'Filtra i luoghi vicini',
  'All places': 'Tutti',
  'Food and drink': 'Cibo e bevande',
  'Things to see': 'Da visitare',
  'About': 'A circa',
  'away': 'di distanza',
  'Open map for': 'Apri la mappa per',
  'No places in this category were found nearby.': 'Non abbiamo trovato luoghi di questa categoria nelle vicinanze.',
  'Place data from OpenStreetMap contributors. Check current opening hours before you go.': 'Dati cartografici di OpenStreetMap. Verifica gli orari aggiornati prima di partire.',
  'Location access is unavailable in this browser.': 'La geolocalizzazione non è disponibile in questo browser.',
  'Location is blocked. In your browser site settings, allow Location for this site, then reload and try again.': 'La posizione è bloccata. Nelle impostazioni del sito in Chrome, imposta Posizione su Consenti, ricarica la pagina e riprova.',
  'Location unavailable. Check your device settings and try again.': 'Posizione non disponibile. Controlla le impostazioni del dispositivo e riprova.',
  'We could not find nearby places right now. Please try again.': 'Non riusciamo a trovare luoghi vicini in questo momento. Riprova.',
  restaurant: 'Ristorante',
  cafe: 'Caffè',
  'quick bite': 'Pasto veloce',
  bar: 'Bar',
  pub: 'Pub',
  museum: 'Museo',
  gallery: 'Galleria',
  attraction: 'Attrazione',
  viewpoint: 'Belvedere',
  zoo: 'Zoo',
  monument: 'Monumento',
  memorial: 'Memoriale',
  castle: 'Castello',
  'historic site': 'Sito storico',
  park: 'Parco',
  'Main navigation': 'Navigazione principale',
  'travel AI home': 'travel AI, pagina iniziale',
  'Your itinerary': 'Il tuo itinerario',
  'Trip designer': 'Organizza viaggio',
  'Itinerary': 'Itinerario',
  'Booking hub': 'Prenotazioni',
  'Travel extras': 'Extra di viaggio',
  'AI TRIP DESIGNER': 'PIANIFICATORE AI',
  'YOUR PERSONAL TRAVEL STUDIO': 'IL TUO STUDIO DI VIAGGIO PERSONALE',
  'The trip made for you, and for everyone who travels with you': 'Il viaggio su misura per te, e per chi viaggia con te',
  'Kids, a stroller, few walks, allergies: tell us what you need and get a day-by-day plan. Free.': 'Bambini, passeggino, poche camminate, allergie: dicci cosa ti serve e ricevi un programma giorno per giorno. Gratis.',
  'See an example': 'Guarda un esempio',
  "One thoughtful plan for the places, flavors and moments you'll remember long after you're home.": 'Un itinerario curato tra luoghi, sapori e momenti che ricorderai a lungo dopo il ritorno.',
  'Designed around you': 'Pensato per te',
  'Not another one-size-fits-all itinerary': 'Un itinerario fatto su misura, non standard',
  'THE BRIEF': 'LE TUE IDEE',
  'Tell us what feels like': 'Raccontaci che tipo di viaggio',
  'your kind of trip.': 'fa per te.',
  'A few details help your AI travel designer find the right rhythm.': 'Bastano pochi dettagli per trovare il ritmo giusto per il tuo viaggio.',
  'PERSONALIZED': 'PERSONALIZZATO',
  'Your trip brief': 'Il tuo viaggio',
  'All fields can be adjusted as your plans take shape.': 'Potrai modificare ogni dettaglio mentre i tuoi piani prendono forma.',
  
  'Where to?': 'Dove vuoi andare?',
  'A city, region, or country': 'Una città, una regione o un paese',
  'DESTINATION': 'DESTINAZIONE',
  'Travel dates': 'Date del viaggio',
  'Exact dates or flexible': 'Date precise o flessibili',
  'Trip length': 'Durata del viaggio',
  'Travelers': 'Viaggiatori',
  'traveler': 'viaggiatore',
  'travelers': 'viaggiatori',
  'Travel budget': 'Budget del viaggio',
  'Value conscious': 'Risparmio',
  'Comfortable': 'Confortevole',
  'Premium': 'Premium',
  'Luxury': 'Lusso',
  'Your travel mood': 'Lo stile del viaggio',
  'Choose the feeling you want the trip to have.': 'Che atmosfera vuoi dare al viaggio?',
  'Culture': 'Cultura',
  'Food & wine': 'Cibo e vino',
  'Nature': 'Natura',
  'Adventure': 'Avventura',
  'Relaxation': 'Relax',
  'Family': 'Famiglia',
  'Romantic': 'Romantico',
  'What are you drawn to?': 'Cosa ti interessa?',
  "We'll give your priorities more room in the itinerary.": 'Daremo più spazio alle tue priorità nell’itinerario.',
  'Landmarks': 'Monumenti',
  'Local neighborhoods': 'Quartieri locali',
  'Museums': 'Musei',
  'Beaches': 'Spiagge',
  'Markets': 'Mercati',
  'Nightlife': 'Vita notturna',
  'Shopping': 'Shopping',
  'Outdoor activities': 'Attività all’aperto',
  'Anything else we should know?': 'C’è qualcos’altro che dovremmo sapere?',
  'Accessibility, must-sees, pace, dietary needs…': 'Accessibilità, tappe imperdibili, ritmo, esigenze alimentari…',
  'The more we know, the more personal the plan.': 'Più dettagli ci dai, più l’itinerario sarà su misura.',
  'Add a destination to get started.': 'Inserisci una destinazione per iniziare.',
  'Departure city': 'Città di partenza',
  'Destination': 'Destinazione',
  'Search a city': 'Cerca una città',
  'Optional, for flight links': 'Facoltativa, per i link dei voli',
  'Outbound date': 'Data di andata',
  'Return date': 'Data di ritorno',
  'Duration': 'Durata',
  'Set both dates': 'Scegli entrambe le date',
  '1 day': '1 giorno',
  '{count} days': '{count} giorni',
  'Number of travelers': 'Numero di viaggiatori',
  'Choose your departure date.': 'Scegli la data di andata.',
  'Choose your return date.': 'Scegli la data di ritorno.',
  'Return must be after departure.': 'Il ritorno deve essere successivo alla partenza.',
  'Trips can last up to {max} days.': 'I viaggi possono durare al massimo {max} giorni.',
  'Flights {route}, {dates}': 'Voli {route}, {dates}',
  'Search flights to {destination}': 'Cerca voli per {destination}',
  'Compare flights and prices': 'Confronta voli e prezzi',
  'Stays in {destination}': 'Alloggi a {destination}',
  'Activities in {destination}': 'Attività a {destination}',
  'Tours and experiences': 'Tour ed esperienze',
  'Transfers {route}': 'Transfer {route}',
  'Transfers in {destination}': 'Transfer a {destination}',
  'Airport and city transfers': 'Transfer da e per aeroporti e città',
  'Opens in a new tab': 'Si apre in una nuova scheda',
  'Affiliate disclosure': 'Alcuni link sono di affiliazione: se prenoti tramite questi link, travelAI può ricevere una commissione senza costi aggiuntivi per te. Prezzi e disponibilità sono decisi dai fornitori.',
  'Create an account to start planning personalized trips.': 'Crea il tuo account per iniziare a pianificare viaggi su misura.',
  'By creating an account, you accept our': 'Creando un account accetti i nostri',
  'and our': 'e la nostra',
  'Privacy Policy': 'Informativa privacy',
  'Terms': 'Termini',
  'Contact': 'Contatti',
  'Legal information': 'Informazioni legali',
  'Privacy policy': 'Privacy',
  'Cookie policy': 'Cookie',
  
  
  'FREE ACCOUNT': 'ACCOUNT GRATUITO',
  'Create a free account': 'Crea un account gratuito',
  'Your account is secured with encrypted sessions.': 'Il tuo account è protetto da sessioni crittografate.',
  'We could not create your plan.': 'Non è stato possibile creare il tuo itinerario.',
  'Something went wrong. Please try again.': 'Qualcosa è andato storto. Riprova.',
  'View Gemini setup or usage limits': 'Consulta la configurazione o i limiti di Gemini',
  'Your first draft, made for you.': 'La tua prima bozza, creata per te.',
  'Gemini free tier; quotas apply. Preferences are sent to Google.': 'Gemini gratuito, soggetto a limiti. Le tue preferenze vengono inviate a Google.',
  'Designing your trip…': 'Stiamo creando il tuo viaggio…',
  'Create my trip': 'Crea il mio viaggio',
  'YOUR ITINERARY': 'IL TUO ITINERARIO',
  'PERSONALIZED PLAN': 'ITINERARIO PERSONALIZZATO',
  'Edit trip brief': 'Modifica i dettagli',
  'DAYS': 'GIORNI',
  'TRAVELERS': 'VIAGGIATORI',
  'Why this trip fits': 'Perché questo viaggio fa per te',
  'YOUR DESTINATION': 'LA TUA DESTINAZIONE',
  'Photo via Wikimedia Commons': 'Foto da Wikimedia Commons',
  'THE JOURNEY': 'IL VIAGGIO',
  'Days with a sense of place': 'Giornate da vivere davvero',
  'Thoughtful pacing, memorable stops, room to wander.': 'Il giusto ritmo, tappe memorabili e tempo per esplorare.',
  'DAY {day}': 'GIORNO {day}',
  'Getting there': 'Come arrivare',
  'Open route in Google Maps': 'Apri il percorso in Google Maps',
  'View day {day} on Maps': 'Vedi il giorno {day} su Maps',
  'CURATED FOR YOUR TASTE': 'SCELTI PER TE',
  'Good tables, local flavor': 'A tavola, come una persona del posto',
  'DINING · {number}': 'A TAVOLA · {number}',
  'View on Maps': 'Vedi su Maps',
  'MAKE A DAY OF IT': 'UNA GIORNATA SPECIALE',
  'Experiences beyond the city': 'Esperienze fuori città',
  'EFFORT': 'IMPEGNO',
  'Find on Klook': 'Scopri su Klook',
  'THE DETAILS THAT MAKE IT WORK': 'I DETTAGLI CHE FANNO LA DIFFERENZA',
  'A little practical magic': 'Un tocco di praticità',
  'YOUR HOME BASE': 'DOVE SOGGIORNARE',
  'Best for:': 'Ideale per:',
  'GETTING AROUND': 'COME SPOSTARSI',
  'Move at your own pace': 'Muoviti al tuo ritmo',
  'BUDGET, WITHOUT SURPRISES': 'BUDGET SENZA SORPRESE',
  'Estimated trip costs': 'Costo stimato del viaggio',
  'TRAVEL SMARTER': 'VIAGGIA MEGLIO',
  'Know before you go': 'Informati prima di partire',
  'Practical notes to help the trip run smoothly.': 'Consigli pratici per viaggiare senza intoppi.',
  'Getting around': 'Come spostarsi',
  'Money & payments': 'Denaro e pagamenti',
  'Connectivity': 'Connessione',
  'Safety': 'Sicurezza',
  'Accessibility': 'Accessibilità',
  'Book ahead': 'Prenota in anticipo',
  'AI-generated travel guidance is not live transit or safety data. Confirm current details with official local sources.': 'I consigli generati dall’AI non sono dati aggiornati su trasporti o sicurezza. Verifica le informazioni con le fonti ufficiali locali.',
  "WHEN YOU'RE READY": 'QUANDO VUOI PARTIRE',
  'Bring the plan to life.': 'Dai vita al tuo viaggio.',
  'Partner searches are prefilled for {destination}. Transfer and flight providers may also ask for a pickup city, dates, or route details.': 'Le ricerche dei partner sono preimpostate su {destination}. I servizi di transfer e volo potrebbero chiedere anche una città di partenza, le date o i dettagli della tratta.',
  'Find a stay': 'Trova un alloggio',
  'Hotels & places to stay': 'Hotel e alloggi',
  'Compare flights': 'Confronta i voli',
  'Search with Aviasales': 'Cerca con Aviasales',
  'Discover experiences': 'Scopri nuove esperienze',
  'Activities with Klook': 'Attività con Klook',
  'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': 'Alcuni link di prenotazione potrebbero essere affiliati. Prezzi, disponibilità e condizioni sono stabiliti dai fornitori.',
  'AI-generated travel inspiration, not live booking data. Verify opening hours, accessibility, advisories and current costs with official sources.': 'I suggerimenti di viaggio sono generati dall’AI e non sono dati di prenotazione aggiornati. Verifica orari, accessibilità, avvisi e costi con le fonti ufficiali.',
  'TRAVEL EXTRAS': 'EXTRA DI VIAGGIO',
  'The little details, taken care of.': 'Anche i piccoli dettagli sono a posto.',
  'Useful options for before and during your trip.': 'Servizi utili prima e durante il viaggio.',
  'ACTIVITIES & TOURS': 'ATTIVITÀ E TOUR',
  'Explore tours and activities for your trip.': 'Scopri tour e attività per il tuo viaggio.',
  'LOCAL EXPERIENCES': 'ESPERIENZE LOCALI',
  'Discover activities and local experiences.': 'Scopri attività ed esperienze locali.',
  'AIRPORT TRANSFERS': 'TRANSFER AEROPORTUALI',
  'Arrange an airport transfer.': 'Organizza il transfer da o per l’aeroporto.',
  'CITY TRANSFERS': 'TRANSFER IN CITTÀ',
  'Explore private transfer options.': 'Scopri le opzioni di transfer privato.',
  'CAR RENTAL': 'NOLEGGIO AUTO',
  'Explore car rental options at your destination.': 'Scopri le opzioni di noleggio auto a destinazione.',
  'MOBILE DATA': 'DATI MOBILI',
  'Explore eSIM data plans before you travel.': 'Scopri i piani dati eSIM prima di partire.',
  'FLIGHT SUPPORT': 'ASSISTENZA VOLI',
  'Find support for delayed or cancelled flights.': 'Ricevi assistenza per voli in ritardo o cancellati.',
  'FLIGHTS': 'VOLI',
  'Search for flights to your destination.': 'Cerca voli per la tua destinazione.',
  'Partner links may be affiliate links. Check provider coverage, eligibility, prices and terms before purchase.': 'I link ai partner potrebbero essere affiliati. Verifica copertura, requisiti, prezzi e condizioni prima dell’acquisto.',
  'Your pace, not a template': 'Il tuo ritmo, non un modello',
  'Build days around how you like to travel.': 'Organizza le giornate secondo il tuo modo di viaggiare.',
  'Places worth remembering': 'Luoghi da ricordare',
  'See the places and the story behind them.': 'Scopri i luoghi e le storie che li rendono speciali.',
  'Plan, then book with confidence': 'Pianifica e prenota in tranquillità',
  'Keep recommendations and booking links together.': 'Ritrova consigli e link di prenotazione in un unico posto.',
  'Less searching. More somewhere wonderful.': 'Meno ricerche. Più meraviglia.',
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  
  'Sign in': 'Accedi',
  'Sign out': 'Esci',
  'Signing out…': 'Disconnessione…',
  
  'Sign out could not be completed. Please try again.': 'Non è stato possibile disconnetterti. Riprova.',
  'Make room for somewhere wonderful.': 'Fai spazio a un viaggio meraviglioso.',
  'Welcome back.': 'Bentornato.',
  'Sign in to continue planning a trip that feels like yours.': 'Accedi per continuare a pianificare un viaggio su misura.',
  
  
  
  'Name': 'Nome',
  'Email address': 'Indirizzo email',
  'Password': 'Password',
  'Use at least 8 characters.': 'Usa almeno 8 caratteri.',
  'Please wait…': 'Attendi…',
  'Create account': 'Crea account',
  'We could not complete that request. Check your details and try again.': 'Non è stato possibile completare la richiesta. Controlla i dati e riprova.',
  
  
  'We could not complete that request. Check your connection and try again.': 'Non è stato possibile completare la richiesta. Controlla la connessione e riprova.',
  'Already have an account?': 'Hai già un account?',
  'New to travel AI?': 'È la tua prima volta su travel AI?',
  'Create an account': 'Crea un account',
  
  'days': 'giorni',
  
  
  
  
  
  
  
}

const coreMessages: Partial<Record<Locale, Record<string, string>>> = {
  es: {
    'Language': 'Idioma', 'Choose language': 'Elige un idioma', 'Main navigation': 'Navegación principal', 'Trip designer': 'Diseña tu viaje', 'Itinerary': 'Itinerario', 'Booking hub': 'Reservas', 'Travel extras': 'Extras de viaje', 'AI TRIP DESIGNER': 'PLANIFICADOR DE VIAJES CON IA', 'WORKSPACE': 'ESPACIO DE VIAJE', 'NEW TRIP': 'NUEVO VIAJE', 'YOUR PERSONAL TRAVEL STUDIO': 'TU ESTUDIO PERSONAL DE VIAJES', 'Somewhere wonderful': 'Un lugar maravilloso', 'starts here.': 'empieza aquí.', 'Designed around you': 'Diseñado para ti', 'Your trip brief': 'Tu viaje', 'Where to?': '¿A dónde?', 'A city, region, or country': 'Una ciudad, región o país', 'DESTINATION': 'DESTINO', 'Travel dates': 'Fechas del viaje', 'Exact dates or flexible': 'Fechas exactas o flexibles', 'Trip length': 'Duración del viaje', 'Travelers': 'Viajeros', 'Travel budget': 'Presupuesto del viaje', 'Your travel mood': 'El estilo de tu viaje', 'Culture': 'Cultura', 'Food & wine': 'Gastronomía y vino', 'Nature': 'Naturaleza', 'Adventure': 'Aventura', 'Relaxation': 'Relax', 'Family': 'Familia', 'Romantic': 'Romántico', 'What are you drawn to?': '¿Qué te interesa?', 'Landmarks': 'Monumentos', 'Local neighborhoods': 'Barrios locales', 'Museums': 'Museos', 'Beaches': 'Playas', 'Markets': 'Mercados', 'Nightlife': 'Vida nocturna', 'Shopping': 'Compras', 'Outdoor activities': 'Actividades al aire libre', 'Anything else we should know?': '¿Algo más que debamos saber?', 'Create my trip': 'Crear mi viaje', 'Designing your trip…': 'Diseñando tu viaje…', 'Sign in': 'Iniciar sesión', 'Sign out': 'Cerrar sesión', 'Create account': 'Crear cuenta', 'Name': 'Nombre', 'Email address': 'Correo electrónico', 'Password': 'Contraseña', 'Please wait…': 'Espera…', 'Find a stay': 'Buscar alojamiento', 'Compare flights': 'Comparar vuelos', 'Discover experiences': 'Descubrir experiencias',
  },
  fr: {
    'Language': 'Langue', 'Choose language': 'Choisir la langue', 'Main navigation': 'Navigation principale', 'Trip designer': 'Créer un voyage', 'Itinerary': 'Itinéraire', 'Booking hub': 'Réservations', 'Travel extras': 'Services de voyage', 'AI TRIP DESIGNER': 'PLANIFICATEUR DE VOYAGE IA', 'WORKSPACE': 'ESPACE VOYAGE', 'NEW TRIP': 'NOUVEAU VOYAGE', 'YOUR PERSONAL TRAVEL STUDIO': 'VOTRE STUDIO DE VOYAGE PERSONNEL', 'Somewhere wonderful': 'Un lieu merveilleux', 'starts here.': 'commence ici.', 'Designed around you': 'Conçu pour vous', 'Your trip brief': 'Votre voyage', 'Where to?': 'Où partir ?', 'A city, region, or country': 'Une ville, une région ou un pays', 'DESTINATION': 'DESTINATION', 'Travel dates': 'Dates du voyage', 'Exact dates or flexible': 'Dates exactes ou flexibles', 'Trip length': 'Durée du voyage', 'Travelers': 'Voyageurs', 'Travel budget': 'Budget du voyage', 'Your travel mood': 'L’esprit du voyage', 'Culture': 'Culture', 'Food & wine': 'Gastronomie et vin', 'Nature': 'Nature', 'Adventure': 'Aventure', 'Relaxation': 'Détente', 'Family': 'Famille', 'Romantic': 'Romantique', 'What are you drawn to?': 'Qu’est-ce qui vous attire ?', 'Landmarks': 'Monuments', 'Local neighborhoods': 'Quartiers locaux', 'Museums': 'Musées', 'Beaches': 'Plages', 'Markets': 'Marchés', 'Nightlife': 'Vie nocturne', 'Shopping': 'Shopping', 'Outdoor activities': 'Activités de plein air', 'Anything else we should know?': 'Autre chose à nous signaler ?', 'Create my trip': 'Créer mon voyage', 'Designing your trip…': 'Création de votre voyage…', 'Sign in': 'Se connecter', 'Sign out': 'Se déconnecter', 'Create account': 'Créer un compte', 'Name': 'Nom', 'Email address': 'Adresse e-mail', 'Password': 'Mot de passe', 'Please wait…': 'Veuillez patienter…', 'Find a stay': 'Trouver un hébergement', 'Compare flights': 'Comparer les vols', 'Discover experiences': 'Découvrir des activités',
  },
  de: {
    'Language': 'Sprache', 'Choose language': 'Sprache auswählen', 'Main navigation': 'Hauptnavigation', 'Trip designer': 'Reise planen', 'Itinerary': 'Reiseplan', 'Booking hub': 'Buchungen', 'Travel extras': 'Reise-Extras', 'AI TRIP DESIGNER': 'KI-REISEPLANER', 'WORKSPACE': 'REISEBEREICH', 'NEW TRIP': 'NEUE REISE', 'YOUR PERSONAL TRAVEL STUDIO': 'DEIN PERSÖNLICHES REISESTUDIO', 'Somewhere wonderful': 'Ein wunderbarer Ort', 'starts here.': 'beginnt hier.', 'Designed around you': 'Auf dich zugeschnitten', 'Your trip brief': 'Deine Reise', 'Where to?': 'Wohin soll es gehen?', 'A city, region, or country': 'Eine Stadt, Region oder ein Land', 'DESTINATION': 'REISEZIEL', 'Travel dates': 'Reisedaten', 'Exact dates or flexible': 'Feste oder flexible Daten', 'Trip length': 'Reisedauer', 'Travelers': 'Reisende', 'Travel budget': 'Reisebudget', 'Your travel mood': 'Dein Reisestil', 'Culture': 'Kultur', 'Food & wine': 'Essen und Wein', 'Nature': 'Natur', 'Adventure': 'Abenteuer', 'Relaxation': 'Erholung', 'Family': 'Familie', 'Romantic': 'Romantisch', 'What are you drawn to?': 'Was interessiert dich?', 'Landmarks': 'Sehenswürdigkeiten', 'Local neighborhoods': 'Lokale Viertel', 'Museums': 'Museen', 'Beaches': 'Strände', 'Markets': 'Märkte', 'Nightlife': 'Nachtleben', 'Shopping': 'Shopping', 'Outdoor activities': 'Aktivitäten im Freien', 'Anything else we should know?': 'Gibt es noch etwas, das wir wissen sollten?', 'Create my trip': 'Reise erstellen', 'Designing your trip…': 'Deine Reise wird geplant…', 'Sign in': 'Anmelden', 'Sign out': 'Abmelden', 'Create account': 'Konto erstellen', 'Name': 'Name', 'Email address': 'E-Mail-Adresse', 'Password': 'Passwort', 'Please wait…': 'Bitte warten…', 'Find a stay': 'Unterkunft finden', 'Compare flights': 'Flüge vergleichen', 'Discover experiences': 'Erlebnisse entdecken',
  },
  pt: {
    'Language': 'Idioma', 'Choose language': 'Escolher idioma', 'Main navigation': 'Navegação principal', 'Trip designer': 'Planejar viagem', 'Itinerary': 'Itinerário', 'Booking hub': 'Reservas', 'Travel extras': 'Extras de viagem', 'AI TRIP DESIGNER': 'PLANEJADOR DE VIAGENS COM IA', 'WORKSPACE': 'ESPAÇO DE VIAGEM', 'NEW TRIP': 'NOVA VIAGEM', 'YOUR PERSONAL TRAVEL STUDIO': 'SEU ESTÚDIO PESSOAL DE VIAGEM', 'Somewhere wonderful': 'Um lugar maravilhoso', 'starts here.': 'começa aqui.', 'Designed around you': 'Feito para você', 'Your trip brief': 'Sua viagem', 'Where to?': 'Para onde?', 'A city, region, or country': 'Uma cidade, região ou país', 'DESTINATION': 'DESTINO', 'Travel dates': 'Datas da viagem', 'Exact dates or flexible': 'Datas exatas ou flexíveis', 'Trip length': 'Duração da viagem', 'Travelers': 'Viajantes', 'Travel budget': 'Orçamento da viagem', 'Your travel mood': 'Estilo da viagem', 'Culture': 'Cultura', 'Food & wine': 'Comida e vinho', 'Nature': 'Natureza', 'Adventure': 'Aventura', 'Relaxation': 'Descanso', 'Family': 'Família', 'Romantic': 'Romântico', 'What are you drawn to?': 'O que você prefere?', 'Landmarks': 'Pontos turísticos', 'Local neighborhoods': 'Bairros locais', 'Museums': 'Museus', 'Beaches': 'Praias', 'Markets': 'Mercados', 'Nightlife': 'Vida noturna', 'Shopping': 'Compras', 'Outdoor activities': 'Atividades ao ar livre', 'Anything else we should know?': 'Mais alguma informação importante?', 'Create my trip': 'Criar minha viagem', 'Designing your trip…': 'Criando sua viagem…', 'Sign in': 'Entrar', 'Sign out': 'Sair', 'Create account': 'Criar conta', 'Name': 'Nome', 'Email address': 'E-mail', 'Password': 'Senha', 'Please wait…': 'Aguarde…', 'Find a stay': 'Encontrar hospedagem', 'Compare flights': 'Comparar voos', 'Discover experiences': 'Descobrir experiências',
  },
  zh: {
    'Language': '语言', 'Choose language': '选择语言', 'Main navigation': '主导航', 'Trip designer': '规划旅行', 'Itinerary': '行程', 'Booking hub': '预订中心', 'Travel extras': '旅行服务', 'AI TRIP DESIGNER': 'AI 旅行规划师', 'WORKSPACE': '旅行空间', 'NEW TRIP': '新旅程', 'YOUR PERSONAL TRAVEL STUDIO': '专属旅行工作室', 'Somewhere wonderful': '美好旅程', 'starts here.': '从这里开始。', 'Designed around you': '为你量身打造', 'Your trip brief': '行程需求', 'Where to?': '想去哪里？', 'A city, region, or country': '城市、地区或国家', 'DESTINATION': '目的地', 'Travel dates': '出行日期', 'Exact dates or flexible': '确定日期或灵活安排', 'Trip length': '行程时长', 'Travelers': '出行人数', 'Travel budget': '旅行预算', 'Your travel mood': '旅行风格', 'Culture': '文化', 'Food & wine': '美食与美酒', 'Nature': '自然', 'Adventure': '冒险', 'Relaxation': '休闲', 'Family': '家庭', 'Romantic': '浪漫', 'What are you drawn to?': '你对什么感兴趣？', 'Landmarks': '地标景点', 'Local neighborhoods': '本地街区', 'Museums': '博物馆', 'Beaches': '海滩', 'Markets': '集市', 'Nightlife': '夜生活', 'Shopping': '购物', 'Outdoor activities': '户外活动', 'Anything else we should know?': '还有什么需要告诉我们？', 'Create my trip': '创建行程', 'Designing your trip…': '正在规划行程…', 'Sign in': '登录', 'Sign out': '退出登录', 'Create account': '创建账户', 'Name': '姓名', 'Email address': '电子邮箱', 'Password': '密码', 'Please wait…': '请稍候…', 'Find a stay': '查找住宿', 'Compare flights': '比较航班', 'Discover experiences': '探索体验',
  },
  ja: {
    'Language': '言語', 'Choose language': '言語を選択', 'Main navigation': 'メインナビゲーション', 'Trip designer': '旅行を計画', 'Itinerary': '旅程', 'Booking hub': '予約', 'Travel extras': '旅行サービス', 'AI TRIP DESIGNER': 'AI旅行プランナー', 'WORKSPACE': 'トラベルスペース', 'NEW TRIP': '新しい旅行', 'YOUR PERSONAL TRAVEL STUDIO': 'あなただけの旅行スタジオ', 'Somewhere wonderful': '素敵な場所への旅', 'starts here.': 'ここから始まります。', 'Designed around you': 'あなたに合わせて', 'Your trip brief': '旅行の希望', 'Where to?': '行き先は？', 'A city, region, or country': '都市、地域、国', 'DESTINATION': '目的地', 'Travel dates': '旅行日程', 'Exact dates or flexible': '確定日または柔軟な日程', 'Trip length': '旅行期間', 'Travelers': '旅行者', 'Travel budget': '旅行予算', 'Your travel mood': '旅行のスタイル', 'Culture': '文化', 'Food & wine': '食とワイン', 'Nature': '自然', 'Adventure': '冒険', 'Relaxation': 'リラックス', 'Family': '家族', 'Romantic': 'ロマンチック', 'What are you drawn to?': '興味があるものは？', 'Landmarks': '名所', 'Local neighborhoods': '地元の街並み', 'Museums': '美術館・博物館', 'Beaches': 'ビーチ', 'Markets': '市場', 'Nightlife': 'ナイトライフ', 'Shopping': 'ショッピング', 'Outdoor activities': 'アウトドア', 'Anything else we should know?': 'ほかに伝えておきたいことは？', 'Create my trip': '旅行プランを作成', 'Designing your trip…': '旅行プランを作成中…', 'Sign in': 'ログイン', 'Sign out': 'ログアウト', 'Create account': 'アカウントを作成', 'Name': '名前', 'Email address': 'メールアドレス', 'Password': 'パスワード', 'Please wait…': 'お待ちください…', 'Find a stay': '宿泊先を探す', 'Compare flights': '航空券を比較', 'Discover experiences': '体験を探す',
  },
  ar: {
    'Language': 'اللغة', 'Choose language': 'اختر اللغة', 'Main navigation': 'التنقل الرئيسي', 'Trip designer': 'خطط رحلتك', 'Itinerary': 'خط سير الرحلة', 'Booking hub': 'الحجوزات', 'Travel extras': 'خدمات السفر', 'AI TRIP DESIGNER': 'مخطط السفر بالذكاء الاصطناعي', 'WORKSPACE': 'مساحة السفر', 'NEW TRIP': 'رحلة جديدة', 'YOUR PERSONAL TRAVEL STUDIO': 'استوديو السفر الشخصي الخاص بك', 'Somewhere wonderful': 'رحلة إلى مكان رائع', 'starts here.': 'تبدأ من هنا.', 'Designed around you': 'مصممة خصيصًا لك', 'Your trip brief': 'تفاصيل رحلتك', 'Where to?': 'إلى أين؟', 'A city, region, or country': 'مدينة أو منطقة أو دولة', 'DESTINATION': 'الوجهة', 'Travel dates': 'تواريخ السفر', 'Exact dates or flexible': 'تواريخ محددة أو مرنة', 'Trip length': 'مدة الرحلة', 'Travelers': 'المسافرون', 'Travel budget': 'ميزانية السفر', 'Your travel mood': 'أسلوب رحلتك', 'Culture': 'الثقافة', 'Food & wine': 'الطعام والنبيذ', 'Nature': 'الطبيعة', 'Adventure': 'المغامرة', 'Relaxation': 'الاسترخاء', 'Family': 'العائلة', 'Romantic': 'رومانسي', 'What are you drawn to?': 'ما الذي يهمك؟', 'Landmarks': 'المعالم', 'Local neighborhoods': 'الأحياء المحلية', 'Museums': 'المتاحف', 'Beaches': 'الشواطئ', 'Markets': 'الأسواق', 'Nightlife': 'الحياة الليلية', 'Shopping': 'التسوق', 'Outdoor activities': 'أنشطة خارجية', 'Anything else we should know?': 'هل هناك شيء آخر ينبغي أن نعرفه؟', 'Create my trip': 'أنشئ رحلتي', 'Designing your trip…': 'جارٍ تصميم رحلتك…', 'Sign in': 'تسجيل الدخول', 'Sign out': 'تسجيل الخروج', 'Create account': 'إنشاء حساب', 'Name': 'الاسم', 'Email address': 'البريد الإلكتروني', 'Password': 'كلمة المرور', 'Please wait…': 'يرجى الانتظار…', 'Find a stay': 'ابحث عن إقامة', 'Compare flights': 'قارن الرحلات', 'Discover experiences': 'اكتشف التجارب',
  },
}

const plannerMessages: Partial<Record<Locale, Record<string, string>>> = {
  es: {
    'One thoughtful plan for the places, flavors and moments you\'ll remember long after you\'re home.': 'Un plan cuidado para descubrir lugares, sabores y momentos que recordarás mucho después de volver.', 'Not another one-size-fits-all itinerary': 'No es otro itinerario igual para todos', 'THE BRIEF': 'TUS IDEAS', 'Tell us what feels like': 'Cuéntanos qué tipo de viaje', 'your kind of trip.': 'te gustaría hacer.', 'A few details help your AI travel designer find the right rhythm.': 'Con algunos detalles, tu planificador encontrará el ritmo ideal.', 'PERSONALIZED': 'PERSONALIZADO', 'All fields can be adjusted as your plans take shape.': 'Puedes cambiar cualquier detalle mientras tus planes toman forma.', 'Add a destination to get started.': 'Añade un destino para empezar.', 'We could not create your plan.': 'No se pudo crear tu itinerario.', 'Something went wrong. Please try again.': 'Algo salió mal. Inténtalo de nuevo.',
  },
  fr: {
    'One thoughtful plan for the places, flavors and moments you\'ll remember long after you\'re home.': 'Un itinéraire pensé pour les lieux, les saveurs et les moments dont vous vous souviendrez longtemps.', 'Not another one-size-fits-all itinerary': 'Pas un itinéraire standard de plus', 'THE BRIEF': 'VOS ENVIES', 'Tell us what feels like': 'Quel type de voyage', 'your kind of trip.': 'vous ressemble ?', 'A few details help your AI travel designer find the right rhythm.': 'Quelques détails aideront votre planificateur à trouver le bon rythme.', 'PERSONALIZED': 'PERSONNALISÉ', 'All fields can be adjusted as your plans take shape.': 'Vous pourrez modifier chaque détail au fil de vos projets.', 'Add a destination to get started.': 'Ajoutez une destination pour commencer.', 'We could not create your plan.': 'Impossible de créer votre itinéraire.', 'Something went wrong. Please try again.': 'Une erreur est survenue. Veuillez réessayer.',
  },
  de: {
    'One thoughtful plan for the places, flavors and moments you\'ll remember long after you\'re home.': 'Ein durchdachter Plan für Orte, Geschmackserlebnisse und Momente, die lange in Erinnerung bleiben.', 'Not another one-size-fits-all itinerary': 'Kein weiterer Reiseplan von der Stange', 'THE BRIEF': 'DEINE WÜNSCHE', 'Tell us what feels like': 'Welche Art von Reise', 'your kind of trip.': 'passt zu dir?', 'A few details help your AI travel designer find the right rhythm.': 'Ein paar Angaben helfen deinem KI-Reiseplaner, den passenden Rhythmus zu finden.', 'PERSONALIZED': 'PERSONALISIERT', 'All fields can be adjusted as your plans take shape.': 'Du kannst alle Angaben später anpassen.', 'Add a destination to get started.': 'Gib ein Reiseziel ein, um loszulegen.', 'We could not create your plan.': 'Dein Reiseplan konnte nicht erstellt werden.', 'Something went wrong. Please try again.': 'Etwas ist schiefgelaufen. Bitte versuche es erneut.',
  },
  pt: {
    'One thoughtful plan for the places, flavors and moments you\'ll remember long after you\'re home.': 'Um plano especial para conhecer lugares, sabores e momentos que você vai recordar por muito tempo.', 'Not another one-size-fits-all itinerary': 'Muito mais que um roteiro padrão', 'THE BRIEF': 'SUAS IDEIAS', 'Tell us what feels like': 'Conte que tipo de viagem', 'your kind of trip.': 'combina com você.', 'A few details help your AI travel designer find the right rhythm.': 'Alguns detalhes ajudam seu planejador a encontrar o ritmo ideal.', 'PERSONALIZED': 'PERSONALIZADO', 'All fields can be adjusted as your plans take shape.': 'Você pode ajustar tudo enquanto seus planos evoluem.', 'Add a destination to get started.': 'Adicione um destino para começar.', 'We could not create your plan.': 'Não foi possível criar seu roteiro.', 'Something went wrong. Please try again.': 'Algo deu errado. Tente novamente.',
  },
  zh: {
    'One thoughtful plan for the places, flavors and moments you\'ll remember long after you\'re home.': '精心规划旅程中的地点、美食与难忘时刻，让回忆长久相伴。', 'Not another one-size-fits-all itinerary': '拒绝千篇一律的行程', 'THE BRIEF': '旅行想法', 'Tell us what feels like': '告诉我们你想要怎样的', 'your kind of trip.': '旅行体验。', 'A few details help your AI travel designer find the right rhythm.': '提供一些信息，AI旅行规划师就能为你安排合适的节奏。', 'PERSONALIZED': '专属定制', 'All fields can be adjusted as your plans take shape.': '计划逐渐清晰后，你可以随时调整细节。', 'Add a destination to get started.': '添加目的地以开始规划。', 'We could not create your plan.': '无法创建行程。', 'Something went wrong. Please try again.': '出现问题，请重试。',
  },
  ja: {
    'One thoughtful plan for the places, flavors and moments you\'ll remember long after you\'re home.': '帰国後も心に残る場所や味わい、ひとときを丁寧に計画します。', 'Not another one-size-fits-all itinerary': '誰にでも同じ旅程ではありません', 'THE BRIEF': '旅の希望', 'Tell us what feels like': 'どんな旅にしたいか', 'your kind of trip.': '教えてください。', 'A few details help your AI travel designer find the right rhythm.': 'いくつかの希望から、AIプランナーが最適な旅のペースを提案します。', 'PERSONALIZED': 'あなた専用', 'All fields can be adjusted as your plans take shape.': '予定に合わせていつでも変更できます。', 'Add a destination to get started.': '目的地を入力して始めましょう。', 'We could not create your plan.': '旅行プランを作成できませんでした。', 'Something went wrong. Please try again.': 'エラーが発生しました。もう一度お試しください。',
  },
  ar: {
    'One thoughtful plan for the places, flavors and moments you\'ll remember long after you\'re home.': 'خطة مدروسة للأماكن والنكهات واللحظات التي ستبقى في ذاكرتك بعد العودة.', 'Not another one-size-fits-all itinerary': 'ليست خطة سفر واحدة تناسب الجميع', 'THE BRIEF': 'أفكارك', 'Tell us what feels like': 'أخبرنا بنوع الرحلة التي', 'your kind of trip.': 'تناسبك.', 'A few details help your AI travel designer find the right rhythm.': 'تساعد بعض التفاصيل مخطط السفر بالذكاء الاصطناعي على اختيار الإيقاع المناسب.', 'PERSONALIZED': 'مخصص لك', 'All fields can be adjusted as your plans take shape.': 'يمكنك تعديل التفاصيل مع تطور خططك.', 'Add a destination to get started.': 'أضف وجهة لبدء التخطيط.', 'We could not create your plan.': 'تعذر إنشاء خط سير الرحلة.', 'Something went wrong. Please try again.': 'حدث خطأ ما. يرجى المحاولة مرة أخرى.',
  },
}

const accountMessages: Partial<Record<Locale, Record<string, string>>> = {
  es: { 'TRAVEL EXTRAS': 'EXTRAS DE VIAJE', 'The little details, taken care of.': 'Cuida también los pequeños detalles.', 'Useful options for before and during your trip.': 'Opciones útiles antes y durante tu viaje.', 'ACTIVITIES & TOURS': 'ACTIVIDADES Y TOURS', 'LOCAL EXPERIENCES': 'EXPERIENCIAS LOCALES', 'AIRPORT TRANSFERS': 'TRASLADOS AL AEROPUERTO', 'CITY TRANSFERS': 'TRASLADOS EN LA CIUDAD', 'CAR RENTAL': 'ALQUILER DE COCHES', 'MOBILE DATA': 'DATOS MÓVILES', 'FLIGHT SUPPORT': 'ASISTENCIA DE VUELO', 'FLIGHTS': 'VUELOS' },
  fr: { 'TRAVEL EXTRAS': 'SERVICES DE VOYAGE', 'The little details, taken care of.': 'Les petits détails sont pris en charge.', 'Useful options for before and during your trip.': 'Des options utiles avant et pendant votre voyage.', 'ACTIVITIES & TOURS': 'ACTIVITÉS ET EXCURSIONS', 'LOCAL EXPERIENCES': 'EXPÉRIENCES LOCALES', 'AIRPORT TRANSFERS': 'TRANSFERTS AÉROPORT', 'CITY TRANSFERS': 'TRANSFERTS EN VILLE', 'CAR RENTAL': 'LOCATION DE VOITURE', 'MOBILE DATA': 'FORFAITS MOBILES', 'FLIGHT SUPPORT': 'ASSISTANCE AÉRIENNE', 'FLIGHTS': 'VOLS' },
  de: { 'TRAVEL EXTRAS': 'REISE-EXTRAS', 'The little details, taken care of.': 'Auch an die kleinen Dinge ist gedacht.', 'Useful options for before and during your trip.': 'Nützliche Angebote vor und während deiner Reise.', 'ACTIVITIES & TOURS': 'AKTIVITÄTEN UND TOUREN', 'LOCAL EXPERIENCES': 'LOKALE ERLEBNISSE', 'AIRPORT TRANSFERS': 'FLUGHAFENTRANSFERS', 'CITY TRANSFERS': 'FAHRTEN IN DER STADT', 'CAR RENTAL': 'MIETWAGEN', 'MOBILE DATA': 'MOBILE DATEN', 'FLIGHT SUPPORT': 'FLUGUNTERSTÜTZUNG', 'FLIGHTS': 'FLÜGE' },
  pt: { 'TRAVEL EXTRAS': 'EXTRAS DE VIAGEM', 'The little details, taken care of.': 'Os pequenos detalhes também estão resolvidos.', 'Useful options for before and during your trip.': 'Opções úteis antes e durante sua viagem.', 'ACTIVITIES & TOURS': 'ATIVIDADES E PASSEIOS', 'LOCAL EXPERIENCES': 'EXPERIÊNCIAS LOCAIS', 'AIRPORT TRANSFERS': 'TRASLADOS DO AEROPORTO', 'CITY TRANSFERS': 'TRASLADOS NA CIDADE', 'CAR RENTAL': 'ALUGUEL DE CARRO', 'MOBILE DATA': 'DADOS MÓVEIS', 'FLIGHT SUPPORT': 'SUPORTE DE VOOS', 'FLIGHTS': 'VOOS' },
  zh: { 'TRAVEL EXTRAS': '旅行服务', 'The little details, taken care of.': '旅途细节，也为你安排妥当。', 'Useful options for before and during your trip.': '出发前和旅途中都实用的服务。', 'ACTIVITIES & TOURS': '活动与旅行团', 'LOCAL EXPERIENCES': '当地体验', 'AIRPORT TRANSFERS': '机场接送', 'CITY TRANSFERS': '城市接送', 'CAR RENTAL': '租车', 'MOBILE DATA': '移动数据', 'FLIGHT SUPPORT': '航班支持', 'FLIGHTS': '航班' },
  ja: { 'TRAVEL EXTRAS': '旅のサービス', 'The little details, taken care of.': '旅の細かな準備もおまかせ。', 'Useful options for before and during your trip.': '出発前や旅行中に役立つサービス。', 'ACTIVITIES & TOURS': 'アクティビティ・ツアー', 'LOCAL EXPERIENCES': '現地体験', 'AIRPORT TRANSFERS': '空港送迎', 'CITY TRANSFERS': '市内送迎', 'CAR RENTAL': 'レンタカー', 'MOBILE DATA': 'モバイルデータ', 'FLIGHT SUPPORT': 'フライトサポート', 'FLIGHTS': '航空券' },
  ar: { 'TRAVEL EXTRAS': 'خدمات السفر', 'The little details, taken care of.': 'نهتم بالتفاصيل الصغيرة أيضًا.', 'Useful options for before and during your trip.': 'خيارات مفيدة قبل الرحلة وأثناءها.', 'ACTIVITIES & TOURS': 'الأنشطة والجولات', 'LOCAL EXPERIENCES': 'تجارب محلية', 'AIRPORT TRANSFERS': 'التوصيل من وإلى المطار', 'CITY TRANSFERS': 'التنقل داخل المدينة', 'CAR RENTAL': 'تأجير السيارات', 'MOBILE DATA': 'بيانات الهاتف', 'FLIGHT SUPPORT': 'مساعدة الرحلات', 'FLIGHTS': 'الرحلات الجوية' },
}

const serviceMessages: Partial<Record<Locale, Record<string, string>>> = {
  es: { 'Explore tours and activities for your trip.': 'Explora tours y actividades para tu viaje.', 'Discover activities and local experiences.': 'Descubre actividades y experiencias locales.', 'Arrange an airport transfer.': 'Organiza un traslado al aeropuerto.', 'Explore private transfer options.': 'Descubre opciones de traslado privado.', 'Explore car rental options at your destination.': 'Descubre opciones de alquiler de coches en tu destino.', 'Explore eSIM data plans before you travel.': 'Consulta planes de datos eSIM antes de viajar.', 'Find support for delayed or cancelled flights.': 'Encuentra ayuda para vuelos retrasados o cancelados.', 'Search for flights to your destination.': 'Busca vuelos a tu destino.', 'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': 'Algunos enlaces de reserva pueden ser de afiliados. Los proveedores determinan precios, disponibilidad y condiciones.' },
  fr: { 'Explore tours and activities for your trip.': 'Découvrez des visites et activités pour votre voyage.', 'Discover activities and local experiences.': 'Découvrez des activités et expériences locales.', 'Arrange an airport transfer.': 'Organisez un transfert aéroport.', 'Explore private transfer options.': 'Découvrez des options de transfert privé.', 'Explore car rental options at your destination.': 'Découvrez les options de location de voiture à destination.', 'Explore eSIM data plans before you travel.': 'Découvrez les forfaits eSIM avant de partir.', 'Find support for delayed or cancelled flights.': 'Obtenez de l’aide en cas de vol retardé ou annulé.', 'Search for flights to your destination.': 'Recherchez des vols vers votre destination.', 'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': 'Certains liens de réservation peuvent être affiliés. Les fournisseurs fixent les prix, disponibilités et conditions.' },
  de: { 'Explore tours and activities for your trip.': 'Entdecke Touren und Aktivitäten für deine Reise.', 'Discover activities and local experiences.': 'Entdecke Aktivitäten und lokale Erlebnisse.', 'Arrange an airport transfer.': 'Organisiere einen Flughafentransfer.', 'Explore private transfer options.': 'Entdecke private Transfermöglichkeiten.', 'Explore car rental options at your destination.': 'Entdecke Mietwagenangebote an deinem Reiseziel.', 'Explore eSIM data plans before you travel.': 'Entdecke eSIM-Datentarife vor deiner Reise.', 'Find support for delayed or cancelled flights.': 'Finde Hilfe bei verspäteten oder annullierten Flügen.', 'Search for flights to your destination.': 'Suche Flüge zu deinem Reiseziel.', 'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': 'Einige Buchungslinks können Affiliate-Links sein. Preise, Verfügbarkeit und Bedingungen werden von den Anbietern festgelegt.' },
  pt: { 'Explore tours and activities for your trip.': 'Explore passeios e atividades para sua viagem.', 'Discover activities and local experiences.': 'Descubra atividades e experiências locais.', 'Arrange an airport transfer.': 'Organize um traslado do aeroporto.', 'Explore private transfer options.': 'Veja opções de traslado privativo.', 'Explore car rental options at your destination.': 'Veja opções de aluguel de carros no destino.', 'Explore eSIM data plans before you travel.': 'Conheça os planos de dados eSIM antes de viajar.', 'Find support for delayed or cancelled flights.': 'Encontre suporte para voos atrasados ou cancelados.', 'Search for flights to your destination.': 'Pesquise voos para seu destino.', 'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': 'Alguns links de reserva podem ser afiliados. Preços, disponibilidade e condições são definidos pelos fornecedores.' },
  zh: { 'Explore tours and activities for your trip.': '探索旅程中的导览和活动。', 'Discover activities and local experiences.': '发现当地活动与体验。', 'Arrange an airport transfer.': '安排机场接送。', 'Explore private transfer options.': '查看私人接送服务。', 'Explore car rental options at your destination.': '查看目的地租车服务。', 'Explore eSIM data plans before you travel.': '出行前了解 eSIM 流量套餐。', 'Find support for delayed or cancelled flights.': '获取航班延误或取消的帮助。', 'Search for flights to your destination.': '搜索前往目的地的航班。', 'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': '部分预订链接可能为联盟链接。价格、库存和预订条款由服务提供商决定。' },
  ja: { 'Explore tours and activities for your trip.': '旅行先のツアーやアクティビティを探す。', 'Discover activities and local experiences.': '現地のアクティビティや体験を見つける。', 'Arrange an airport transfer.': '空港送迎を手配する。', 'Explore private transfer options.': 'プライベート送迎を探す。', 'Explore car rental options at your destination.': '旅行先のレンタカーを探す。', 'Explore eSIM data plans before you travel.': '出発前にeSIMのデータプランを確認する。', 'Find support for delayed or cancelled flights.': '遅延・欠航時のサポートを探す。', 'Search for flights to your destination.': '目的地までの航空券を検索する。', 'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': '予約リンクにはアフィリエイトリンクが含まれる場合があります。価格、空き状況、予約条件は各サービス提供元が定めます。' },
  ar: { 'Explore tours and activities for your trip.': 'اكتشف الجولات والأنشطة لرحلتك.', 'Discover activities and local experiences.': 'اكتشف الأنشطة والتجارب المحلية.', 'Arrange an airport transfer.': 'رتب خدمة النقل من المطار.', 'Explore private transfer options.': 'اكتشف خيارات النقل الخاص.', 'Explore car rental options at your destination.': 'اكتشف خيارات استئجار السيارات في وجهتك.', 'Explore eSIM data plans before you travel.': 'اكتشف باقات eSIM قبل السفر.', 'Find support for delayed or cancelled flights.': 'ابحث عن مساعدة للرحلات المتأخرة أو الملغاة.', 'Search for flights to your destination.': 'ابحث عن رحلات جوية إلى وجهتك.', 'Some booking links may be affiliate links. Prices, availability and booking terms are controlled by providers.': 'قد تكون بعض روابط الحجز تابعة لشركاء. يحدد مقدمو الخدمة الأسعار والتوافر وشروط الحجز.' },
}

export function resolveLocale(value?: string | null): Locale {
  const language = value?.trim().toLowerCase().split(/[-_]/)[0]
  return supportedLocales.find((locale) => locale === language) ?? 'it'
}

export function translate(locale: Locale, message: string, values: TranslationValues = {}) {
  const template = (locale === 'it'
    ? italianMessages[message] ?? message
    : serviceMessages[locale]?.[message] ?? accountMessages[locale]?.[message] ?? plannerMessages[locale]?.[message] ?? coreMessages[locale]?.[message] ?? message)

  return Object.entries(values).reduce(
    (translated, [key, value]) => translated.replaceAll(`{${key}}`, String(value)),
    template,
  )
}
