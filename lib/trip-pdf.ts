import type { TripPlan } from '@/lib/trip-plan'

const MARGIN_MM = 15
const LINE_HEIGHT_MM = 5.5
const VENUE_CONFIRMATION = 'Da confermare con la struttura'

/** Builds a text-only PDF on the client. jsPDF is loaded on demand to keep the planner bundle small. */
export async function downloadTripPdf(plan: TripPlan, fileName: string) {
  const { jsPDF } = await import('jspdf')
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  const maxWidth = doc.internal.pageSize.getWidth() - MARGIN_MM * 2
  const pageHeight = doc.internal.pageSize.getHeight()
  let y = MARGIN_MM

  function write(text: string, { size = 10, bold = false, gap = 2 } = {}) {
    doc.setFont('helvetica', bold ? 'bold' : 'normal')
    doc.setFontSize(size)
    for (const line of doc.splitTextToSize(text, maxWidth) as string[]) {
      if (y > pageHeight - MARGIN_MM) {
        doc.addPage()
        y = MARGIN_MM
      }
      doc.text(line, MARGIN_MM, y)
      y += LINE_HEIGHT_MM
    }
    y += gap
  }

  write(plan.headline, { size: 18, bold: true, gap: 4 })
  write(plan.overview, { gap: 4 })

  plan.days.forEach((day, index) => {
    write(`Giorno ${index + 1}: ${day.title}`, { size: 13, bold: true })
    write(day.theme, { gap: 1 })
    day.activities.forEach((activity) => {
      write(`${activity.time} - ${activity.title}`, { bold: true, gap: 0 })
      write(`${activity.details} (${activity.place}, ${activity.duration}; ${activity.gettingThere})`, { gap: 3 })
    })
  })

  if (plan.restaurants.length > 0) {
    write('Ristoranti', { size: 13, bold: true })
    plan.restaurants.forEach((restaurant) => write(`${restaurant.name} (${restaurant.cuisine}), ${restaurant.area}: ${restaurant.whyItFits}`))
    write(`Allergeni e opzioni dietetiche: ${VENUE_CONFIRMATION}.`, { gap: 4 })
  }

  if (plan.excursions.length > 0) {
    write('Escursioni', { size: 13, bold: true })
    plan.excursions.forEach((excursion) => write(`${excursion.name} (${excursion.duration}, ${excursion.effort}): ${excursion.description}`))
  }

  write('Prezzi, orari e disponibilità possono cambiare: verifica sempre con il fornitore prima di prenotare.', { size: 8 })
  doc.save(`${fileName}.pdf`)
}
