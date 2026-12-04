export type ExamplePlace = { name: string; lat: number; lng: number }

export type ExampleStop = { time: string; place: string; text: string }

export type ExampleDay = { title: string; stops: ExampleStop[] }

export type ExampleTrip = {
  slug: string
  title: string
  description: string
  destination: string
  duration: string
  travelers: string
  places: ExamplePlace[]
  days: ExampleDay[]
}

/** Hand-written example itineraries. Coordinates are approximate; check them on the map before publishing. */
export const EXAMPLE_TRIPS: ExampleTrip[] = [
  {
    slug: 'torino-bambini',
    title: '3 giorni a Torino con bambini',
    description: 'Musei a misura di bambini, parchi per fare una pausa e pranzi senza fretta: un itinerario di tre giorni a Torino pensato per le famiglie.',
    destination: 'Torino, Italia',
    duration: '3 giorni',
    travelers: 'Famiglia con bambini piccoli',
    places: [
      { name: 'Museo Egizio', lat: 45.0685, lng: 7.6843 },
      { name: 'Mercato di Porta Palazzo', lat: 45.081, lng: 7.6835 },
      { name: 'Palazzo Reale', lat: 45.0716, lng: 7.6857 },
      { name: 'Parco del Valentino', lat: 45.0541, lng: 7.6906 },
      { name: 'Mole Antonelliana', lat: 45.0689, lng: 7.6933 },
      { name: 'Piazza San Carlo', lat: 45.07, lng: 7.685 },
    ],
    days: [
      {
        title: 'Centro storico e Museo Egizio',
        stops: [
          { time: '09:30', place: 'Museo Egizio', text: 'Prenota la fascia oraria in anticipo per evitare code. Visita con pause frequenti.' },
          { time: '13:00', place: 'Mercato di Porta Palazzo', text: 'Pranzo semplice tra le bancarelle, con tanti piatti da condividere.' },
          { time: '16:00', place: 'Palazzo Reale', text: 'Visita breve dei giardini e della piazza, poi merenda in centro.' },
        ],
      },
      {
        title: 'Parco e panorama',
        stops: [
          { time: '09:30', place: 'Parco del Valentino', text: 'Passeggiata nel parco lungo il Po, con prati per giocare e panchine per riposare.' },
          { time: '14:00', place: 'Mole Antonelliana', text: 'Salita con l’ascensore panoramico, poi pausa in una gelateria vicina.' },
        ],
      },
      {
        title: 'Piazze e ritorno con calma',
        stops: [
          { time: '10:00', place: 'Piazza San Carlo', text: 'Caffè in piazza e passeggiata breve nel centro, senza programmi serrati.' },
          { time: '12:30', place: 'Palazzo Reale', text: 'Ultimo pranzo a Torino, poi tempo libero prima della partenza.' },
        ],
      },
    ],
  },
  {
    slug: 'lisbona-poche-camminate',
    title: 'Weekend a Lisbona con poche camminate',
    description: 'Due giorni a Lisbona con spostamenti in taxi, ascensori storici e miradouros: il panorama più bello senza salite faticose.',
    destination: 'Lisbona, Portogallo',
    duration: '2 giorni',
    travelers: 'Coppia o piccolo gruppo',
    places: [
      { name: 'Torre de Belém', lat: 38.6916, lng: -9.216 },
      { name: 'Mosteiro dos Jerónimos', lat: 38.6979, lng: -9.2066 },
      { name: 'Pastéis de Belém', lat: 38.6975, lng: -9.2033 },
      { name: 'Elevador de Santa Justa', lat: 38.7117, lng: -9.1398 },
      { name: 'Miradouro de Santa Luzia', lat: 38.7116, lng: -9.1297 },
      { name: 'Jardim da Estrela', lat: 38.7131, lng: -9.1582 },
    ],
    days: [
      {
        title: 'Belém sul Tejo',
        stops: [
          { time: '10:00', place: 'Mosteiro dos Jerónimos', text: 'Taxi fino alla porta: poi visita del chiostro, senza percorsi lunghi a piedi.' },
          { time: '12:30', place: 'Pastéis de Belém', text: 'Pranzo breve e dolci tipici, con tavoli all’interno se piove.' },
          { time: '15:00', place: 'Torre de Belém', text: 'Vista sul fiume dalla riva, con taxi per il ritorno in centro.' },
        ],
      },
      {
        title: 'Baixa e miradouros',
        stops: [
          { time: '10:00', place: 'Elevador de Santa Justa', text: 'Ascensore storico per salire al quartiere alto senza fare salite a piedi.' },
          { time: '11:30', place: 'Miradouro de Santa Luzia', text: 'Terrazza panoramica con panchine all’ombra degli alberi.' },
          { time: '16:00', place: 'Jardim da Estrela', text: 'Riposo nel giardino vicino, poi taxi per rientrare in hotel.' },
        ],
      },
    ],
  },
  {
    slug: 'roma-viaggiatori-anziani',
    title: '5 giorni a Roma per viaggiatori anziani',
    description: 'Cinque giorni a Roma con ritmo lento, taxi per le distanze lunghe e pause previste: i monumenti principali senza stancarsi.',
    destination: 'Roma, Italia',
    duration: '5 giorni',
    travelers: 'Viaggiatori over 65',
    places: [
      { name: 'Fontana di Trevi', lat: 41.9009, lng: 12.4833 },
      { name: 'Pantheon', lat: 41.8986, lng: 12.4769 },
      { name: 'Colosseo', lat: 41.8902, lng: 12.4922 },
      { name: 'Foro Romano', lat: 41.8925, lng: 12.4853 },
      { name: 'Musei Vaticani', lat: 41.9065, lng: 12.4536 },
      { name: 'Piazza Navona', lat: 41.8992, lng: 12.4731 },
      { name: 'Galleria Borghese', lat: 41.9142, lng: 12.4924 },
    ],
    days: [
      {
        title: 'Centro vicino all’hotel',
        stops: [
          { time: '10:00', place: 'Fontana di Trevi', text: 'Breve passeggiata dal hotel in centro, con panchine vicine.' },
          { time: '11:30', place: 'Pantheon', text: 'Visita comoda e senza scale: a pochi minuti a piedi.' },
        ],
      },
      {
        title: 'Colosseo e Foro in taxi',
        stops: [
          { time: '09:30', place: 'Colosseo', text: 'Taxi fino all’ingresso, con biglietto prenotato in anticipo.' },
          { time: '11:30', place: 'Foro Romano', text: 'Percorso breve e pausa all’ombra, poi taxi per il pranzo.' },
        ],
      },
      {
        title: 'Vaticano con calma',
        stops: [
          { time: '09:00', place: 'Musei Vaticani', text: 'Visita a ritmo lento: il taxi lascia vicino all’ingresso.' },
          { time: '12:30', place: 'Piazza San Pietro', text: 'Pausa in piazza e rientro in taxi.' },
        ],
      },
      {
        title: 'Piazze del centro',
        stops: [
          { time: '10:00', place: 'Piazza Navona', text: 'Caffè seduti sotto i portici e passeggiata senza fretta.' },
          { time: '15:00', place: 'Piazza Navona', text: 'Riposo in albergo prima della cena.' },
        ],
      },
      {
        title: 'Parco e ultimo giorno',
        stops: [
          { time: '10:00', place: 'Galleria Borghese', text: 'Visita con prenotazione e taxi per l’andata e il ritorno.' },
          { time: '13:00', place: 'Galleria Borghese', text: 'Pranzo nel parco e rientro con calma.' },
        ],
      },
    ],
  },
]

export function getExampleTrip(slug: string) {
  return EXAMPLE_TRIPS.find((trip) => trip.slug === slug) ?? null
}
