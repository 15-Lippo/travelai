'use client'

import { useRef, useState, type FormEvent } from 'react'
import { ArrowDown, ArrowRight, CalendarDays, Check, Compass, Heart, Hotel, MapPin, Menu, Plane, Sparkles, Utensils, Wallet, X } from 'lucide-react'
import { AccountActions } from '@/components/account-actions'
import { AffiliateCards } from '@/components/affiliate-cards'
import { DayAdjust } from '@/components/day-adjust'
import { LanguageSwitcher } from '@/components/language-switcher'
import { useLocale } from '@/components/locale-provider'
import { NearbyRecommendations } from '@/components/nearby-recommendations'
import { PWAInstall } from '@/components/pwa-install'
import { SiteFooter } from '@/components/site-footer'
import { TripBriefFields } from '@/components/trip-brief-fields'
import { TripExtraLinks } from '@/components/trip-extra-links'
import { TripPhotoFrame } from '@/components/trip-photo'
import { buildPartnerHref, partnerBrief } from '@/lib/affiliate-links'
import { emptyTripBrief, MAX_TRIP_DAYS, tripDurationDays, validateTripDates, type TripBrief } from '@/lib/trip-brief'
import type { TripLocation, TripPhoto } from '@/lib/trip-plan'

type Activity = { time: string; title: string; place: string; details: string; duration: string; gettingThere: string }
type TravelEssentials = {
  localTransport: string
  paymentAndCurrency: string
  connectivity: string
  safety: string
  accessibility: string
  bookAhead: string[]
}
type Day = { title: string; theme: string; activities: Activity[]; photos: TripPhoto[] }
type Plan = {
  headline: string
  overview: string
  destinationFit: string
  bestTimeNote: string
  days: Day[]
  restaurants: { name: string; cuisine: string; whyItFits: string; priceLevel: string; area: string }[]
  excursions: { name: string; description: string; duration: string; effort: string }[]
  stayAdvice: { area: string; reason: string; style: string }
  transportAdvice: string
  travelEssentials: TravelEssentials
  budgetBreakdown: { category: string; estimate: string }[]
  budgetNote: string
  location?: TripLocation
  cityPhoto?: TripPhoto | null
}

const travelStyles = ['Culture', 'Food & wine', 'Nature', 'Adventure', 'Relaxation', 'Family', 'Romantic', 'Luxury']
const interests = ['Landmarks', 'Local neighborhoods', 'Museums', 'Beaches', 'Markets', 'Nightlife', 'Shopping', 'Outdoor activities']
const needOptions: { id: string; label: string }[] = [
  { id: 'stroller', label: 'Stroller' },
  { id: 'young-children', label: 'Young children' },
  { id: 'older-travelers', label: 'Older travelers' },
  { id: 'reduced-mobility', label: 'Reduced mobility' },
  { id: 'few-walks', label: 'Few walks' },
  { id: 'allergies-diet', label: 'Allergies or diet' },
]

function directionsUrl(origin: string, destination: string) {
  const params = new URLSearchParams({
    api: '1',
    origin,
    destination,
    travelmode: 'transit',
  })

  return `https://www.google.com/maps/dir/?${params.toString()}`
}

type PlannerUser = { name: string; email: string }
type PlannerProps = {
  user: PlannerUser | null
}

export function TravelPlanner({ user }: PlannerProps) {
  const { locale, t } = useLocale()
  const [brief, setBrief] = useState<TripBrief>(emptyTripBrief)
  const [budget, setBudget] = useState('mid-range')
  const [selectedStyles, setSelectedStyles] = useState<string[]>(['Culture', 'Food & wine'])
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Landmarks', 'Local neighborhoods'])
  const [needs, setNeeds] = useState('')
  const [needFlags, setNeedFlags] = useState<string[]>([])
  const [healthConsent, setHealthConsent] = useState(false)
  const [savedTripId, setSavedTripId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState('')
  const hasHealthNeeds = needFlags.length > 0 || needs.trim().length > 0
  const [plan, setPlan] = useState<Plan | null>(null)
  const [planVersion, setPlanVersion] = useState(0)
  const planRequest = useRef(0)
  const [previousDays, setPreviousDays] = useState<Record<number, Day>>({})
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [errorHelpUrl, setErrorHelpUrl] = useState<string | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)

  const destination = brief.destination?.name ?? ''
  const duration = tripDurationDays(brief)
  const linkBrief = partnerBrief(brief, plan?.location)

  const updateBrief = (changes: Partial<TripBrief>) => setBrief((current) => ({ ...current, ...changes }))

  const toggle = (value: string, list: string[], setter: (next: string[]) => void) =>
    setter(list.includes(value) ? list.filter((item) => item !== value) : [...list, value])

  async function createPlan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!destination.trim()) {
      setError(t('Add a destination to get started.'))
      setErrorHelpUrl(null)
      return
    }

    const dateError = validateTripDates(brief)
    if (dateError) {
      setError(t(dateError, { max: MAX_TRIP_DAYS }))
      setErrorHelpUrl(null)
      return
    }

    if (hasHealthNeeds && !healthConsent) {
      setError(t('Please confirm that your health-related details can be sent to Gemini.'))
      setErrorHelpUrl(null)
      return
    }

    setLoading(true)
    planRequest.current += 1
    setError('')
    setErrorHelpUrl(null)
    setPlan(null)
    setSavedTripId(null)
    setSaveError('')

    try {
      const response = await fetch('/api/vacation-plan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          origin: brief.origin?.name ?? '',
          dates: `${brief.departureDate} to ${brief.returnDate}`,
          duration,
          travelers: brief.travelers,
          budget,
          travelStyles: selectedStyles,
          interests: selectedInterests,
          needs,
          needFlags,
          healthConsent,
          language: locale,
        }),
      })
      const result = await response.json()

      if (!response.ok) {
        setError(result.error || t('We could not create your plan.'))
        setErrorHelpUrl(result.helpUrl || null)
        return
      }

      setPlanVersion((version) => version + 1)
      setPreviousDays({})
      planRequest.current += 1
      setPlan(result.plan as Plan)
      window.setTimeout(() => document.getElementById('your-trip')?.scrollIntoView({ behavior: 'smooth' }), 100)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : t('Something went wrong. Please try again.'))
      setErrorHelpUrl(null)
    } finally {
      setLoading(false)
    }
  }

  function replaceDay(index: number, day: Day) {
    setPlan((current) => current && { ...current, days: current.days.map((item, i) => i === index ? day : item) })
    setSavedTripId(null)
  }

  async function adjustDay(index: number, goal: string) {
    if (!plan) return ''
    const day = plan.days[index]
    const request = planRequest.current
    try {
      const response = await fetch('/api/adjust-day', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          goal,
          day,
          destination,
          cityEn: plan.location?.cityEn,
          countryEn: plan.location?.countryEn,
          otherPlaces: plan.days.flatMap((item, i) => i === index ? [] : item.activities.map((activity) => activity.place)),
          usedPhotos: [plan.cityPhoto, ...plan.days.flatMap((item) => item.photos ?? [])].flatMap((photo) => photo ? [photo.url] : []),
          travelers: brief.travelers,
          budget,
          travelStyles: selectedStyles,
          interests: selectedInterests,
          needs,
          needFlags,
          healthConsent,
          language: locale,
        }),
      })
      const result = await response.json()
      if (!response.ok) return result.error || t('Something went wrong. Please try again.')
      // A new trip may have been created while this request was running.
      if (planRequest.current !== request) return ''
      setPreviousDays((current) => ({ ...current, [index]: day }))
      replaceDay(index, result.day as Day)
      return ''
    } catch {
      return t('Something went wrong. Please try again.')
    }
  }

  function undoDay(index: number) {
    const day = previousDays[index]
    if (!day) return
    replaceDay(index, day)
    setPreviousDays((current) => Object.fromEntries(Object.entries(current).filter(([key]) => Number(key) !== index)))
  }

  async function saveTrip() {
    if (!plan) return
    setSaving(true)
    setSaveError('')
    try {
      const response = await fetch('/api/trips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          destination,
          brief,
          plan,
        }),
      })
      const result = await response.json()
      if (!response.ok) throw new Error(result.error || t('Could not save this trip.'))
      setSavedTripId(result.id as string)
    } catch (caught) {
      setSaveError(caught instanceof Error ? caught.message : t('Could not save this trip.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="premium-workspace" id="top">
      <header className="workspace-header">
        <a className="workspace-brand" href="#top" aria-label={t('travel AI home')}>
          <span className="brand-mark"><Plane size={16} /></span>
          <span>travel<span className="brand-ai">AI</span></span>
        </a>
        <nav id="primary-nav" className={menuOpen ? 'workspace-nav workspace-nav-open' : 'workspace-nav'} aria-label={t('Main navigation')}>
          <a href="#planner">{t('Trip designer')}</a>
          <a href="#your-trip">{t('Itinerary')}</a>
          <a href="#booking">{t('Booking hub')}</a>
          <a href="#travel-essentials">{t('Travel extras')}</a>
          <a href="#nearby">{t('Near me')}</a>
        </nav>
        <div className="workspace-header-actions">
          <span className="workspace-status"><span aria-hidden="true" /> {t('AI TRIP DESIGNER')}</span>
          <LanguageSwitcher />
          <PWAInstall />
          <AccountActions user={user} />
          <button className="workspace-mobile-menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? t('Close menu') : t('Open menu')} aria-expanded={menuOpen} aria-controls="primary-nav">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <section className="workspace-hero">
        <div className="workspace-hero-image" aria-hidden="true" />
        <div className="workspace-hero-shade" aria-hidden="true" />
        <div className="workspace-hero-content">
          <div className="workspace-hero-copy">
            <div>
              <p className="workspace-overline"><Sparkles size={14} /> {t('YOUR PERSONAL TRAVEL STUDIO')}</p>
              <h1>{t('The trip made for you, and for everyone who travels with you')}</h1>
              <p className="hero-subtitle">{t('Kids, a stroller, few walks, allergies: tell us what you need and get a day-by-day plan. Free.')}</p>
              <div className="hero-actions">
                <a className="hero-primary" href="#planner">{t('Create my trip')} <ArrowRight size={17} /></a>
                <a className="hero-secondary" href="/esempi/torino-bambini">{t('See an example')}</a>
              </div>
            </div>
            <div className="hero-assurance">
              <span className="assurance-icon"><Heart size={17} /></span>
              <span><strong>{t('Designed around you')}</strong><small>{t('Not another one-size-fits-all itinerary')}</small></span>
            </div>
          </div>
        </div>
      </section>

      <NearbyRecommendations />

      <main className="workspace-main" id="planner">
        <div className="workspace-section-title">
          <div><span className="section-step">{t('THE BRIEF')}</span><h2>{t('Tell us what feels like')} <em>{t('your kind of trip.')}</em></h2><p>{t('A few details help your AI travel designer find the right rhythm.')}</p></div>
          <span className="private-badge"><Check size={13} /> {t('PERSONALIZED')}</span>
        </div>
        <form className="workspace-form" onSubmit={createPlan}>
          <div className="form-card-heading">
            <span className="form-card-icon"><Compass size={18} /></span>
            <div><strong>{t('Your trip brief')}</strong><small>{t('All fields can be adjusted as your plans take shape.')}</small></div>
          </div>
          <TripBriefFields brief={brief} onChange={updateBrief} />
          <div className="form-divider" />
          <fieldset className="preference-group"><legend>{t('Your travel mood')}</legend><p>{t('Choose the feeling you want the trip to have.')}</p><div className="preference-chips">{travelStyles.map((style) => <button type="button" key={style} className={selectedStyles.includes(style) ? 'preference-chip is-selected' : 'preference-chip'} aria-pressed={selectedStyles.includes(style)} onClick={() => toggle(style, selectedStyles, setSelectedStyles)}>{selectedStyles.includes(style) && <Check size={13} />} {t(style)}</button>)}</div></fieldset>
          <fieldset className="preference-group"><legend>{t('What are you drawn to?')}</legend><p>{t("We'll give your priorities more room in the itinerary.")}</p><div className="preference-chips">{interests.map((interest) => <button type="button" key={interest} className={selectedInterests.includes(interest) ? 'preference-chip is-selected' : 'preference-chip'} aria-pressed={selectedInterests.includes(interest)} onClick={() => toggle(interest, selectedInterests, setSelectedInterests)}>{selectedInterests.includes(interest) && <Check size={13} />} {t(interest)}</button>)}</div></fieldset>
          <label className="premium-field needs-field"><span>{t('Anything else we should know?')} <small>{t('Accessibility, must-sees, pace, dietary needs…')}</small></span><textarea rows={3} maxLength={400} value={needs} onChange={(event) => setNeeds(event.target.value)} placeholder={t('The more we know, the more personal the plan.')} /></label>
          <fieldset className="preference-group"><legend>{t('Your needs (optional)')}</legend><div className="preference-chips">{needOptions.map(({ id, label }) => <button type="button" key={id} className={needFlags.includes(id) ? 'preference-chip is-selected' : 'preference-chip'} aria-pressed={needFlags.includes(id)} onClick={() => toggle(id, needFlags, setNeedFlags)}>{needFlags.includes(id) && <Check size={13} />} {t(label)}</button>)}</div>
            {hasHealthNeeds && <label className="flex items-start gap-3 text-sm text-muted-foreground"><input type="checkbox" className="mt-1" checked={healthConsent} onChange={(event) => setHealthConsent(event.target.checked)} /><span><small className="block">{t('These details can relate to health. We use them only to adapt pace, breaks and activities.')}</small>{t('I agree that these health-related details are sent to Google Gemini to adapt my plan.')}</span></label>}
          </fieldset>
          {error && <p className="workspace-error" role="alert">{error}{errorHelpUrl && <> <a href={errorHelpUrl} target="_blank" rel="noopener noreferrer">View Gemini setup or usage limits</a></>}</p>}
          <div className="form-submit-row">
            <div><span className="submit-spark"><Sparkles size={15} /></span><span><strong>{t('Your first draft, made for you.')}</strong><small>{t('Gemini free tier; quotas apply. Preferences are sent to Google.')}</small></span></div>
            <button className="workspace-submit" type="submit" disabled={loading} aria-busy={loading}>{loading ? <><span className="workspace-loader" /> {t('Designing your trip…')}</> : <>{t('Create my trip')} <ArrowRight size={17} /></>}</button>
          </div>
        </form>
      </main>

      {plan && <section className="workspace-results" id="your-trip" aria-label={t('Your itinerary')}>
        <div className="results-topline"><div><span className="section-step">{t('YOUR ITINERARY')}</span><span className="live-badge"><span aria-hidden="true" /> {t('PERSONALIZED PLAN')}</span></div><button className="edit-brief" type="button" onClick={() => document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' })}>{t('Edit trip brief')} <ArrowDown size={14} /></button></div>
        <div className="results-overview"><div className="results-overview-text"><p className="results-location"><MapPin size={14} />{destination}<span /> {duration} {t('DAYS')} <span /> {brief.travelers} {t('TRAVELERS')}</p><h2>{plan.headline}</h2><p className="results-description">{plan.overview}</p><div className="fit-note"><span><Heart size={17} /></span><div><strong>{t('Why this trip fits')}</strong><p>{plan.destinationFit}</p></div></div><p className="season-note"><CalendarDays size={15} />{plan.bestTimeNote}</p></div><TripPhotoFrame key={`overview-${planVersion}`} candidates={[plan.cityPhoto]} alt={`${destination} travel inspiration`} className="overview-photo" creditClassName="premium-photo-credit" eager fallback={<div className="premium-photo-fallback"><MapPin size={24} /><span>{destination}</span></div>}><span>{t('YOUR DESTINATION')}</span></TripPhotoFrame></div>

        <div className="results-section-heading"><div><span>{t('THE JOURNEY')}</span><h3>{t('Days with a sense of place')}</h3></div><p>{t('Thoughtful pacing, memorable stops, room to wander.')}</p></div>
        <div className="premium-day-list">{plan.days.map((day, index) => <article className="premium-day" key={`${planVersion}-${index}`}><TripPhotoFrame key={day.photos?.[0]?.url ?? 'none'} candidates={day.photos} alt={`${day.activities[0]?.place || day.title} in ${destination}`} className="premium-day-image" creditClassName="premium-photo-credit" eager={index < 2} fallback={<div className="premium-photo-fallback"><MapPin size={24} /><span>{destination}</span></div>}><span className="premium-day-count">{t('DAY {day}', { day: String(index + 1).padStart(2, '0') })}</span></TripPhotoFrame><div className="premium-day-body"><div className="premium-day-title"><div><span>{day.theme}</span><h4>{day.title}</h4></div><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${day.activities[0]?.place}, ${destination}`)}`} target="_blank" rel="noopener noreferrer" aria-label={t('View day {day} on Maps', { day: index + 1 })}><MapPin size={16} /></a></div><div className="premium-timeline">{day.activities.map((activity, i) => {
          const origin = i === 0 ? plan.stayAdvice.area : day.activities[i - 1].place

          return (
            <div className="premium-timeline-item" key={`${activity.time}-${i}`}>
              <span className="timeline-time">{activity.time}</span>
              <div>
                <strong>{activity.title}</strong>
                <p className="timeline-place">
                  <MapPin size={12} />
                  {activity.place}
                  <span>· {activity.duration}</span>
                </p>
                <p>{activity.details}</p>
                <div className="day-mobility">
                  <p><strong>{t('Getting there')}</strong> {activity.gettingThere}</p>
                  <a
                    href={directionsUrl(`${origin}, ${destination}`, `${activity.place}, ${destination}`)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t('Open route in Google Maps')} <ArrowRight size={13} />
                  </a>
                </div>
              </div>
            </div>
          )
        })}</div><DayAdjust onAdjust={(goal) => adjustDay(index, goal)} onUndo={previousDays[index] ? () => undoDay(index) : undefined} /></div></article>)}</div>

        <div className="results-section-heading"><div><span>{t('CURATED FOR YOUR TASTE')}</span><h3>{t('Good tables, local flavor')}</h3></div><Utensils size={20} /></div>
        <div className="premium-recommendations">{plan.restaurants.map((restaurant, index) => <article className="premium-rec-card" key={`${restaurant.name}-${index}`}><div className="rec-card-top"><span>{t('DINING · {number}', { number: `0${index + 1}` })}</span><span>{restaurant.priceLevel}</span></div><h4>{restaurant.name}</h4><p className="rec-detail">{restaurant.cuisine} <i /> {restaurant.area}</p><p>{restaurant.whyItFits}</p><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${restaurant.name} ${restaurant.area} ${destination}`)}`} target="_blank" rel="noopener noreferrer">{t('View on Maps')} <ArrowRight size={14} /></a></article>)}</div>

        <div className="results-section-heading"><div><span>{t('MAKE A DAY OF IT')}</span><h3>{t('Experiences beyond the city')}</h3></div><Compass size={20} /></div>
        <div className="premium-excursions">{plan.excursions.map((excursion, index) => <article className="premium-excursion" key={`${excursion.name}-${index}`}><span>0{index + 1} <i /> {excursion.duration} <i /> {excursion.effort} {t('EFFORT')}</span><h4>{excursion.name}</h4><p>{excursion.description}</p><a href={buildPartnerHref('klook', linkBrief, 'itinerario')} target="_blank" rel="sponsored noopener">{t('Find on Klook')} <ArrowRight size={14} /></a></article>)}</div>

        <div className="results-section-heading"><div><span>{t('THE DETAILS THAT MAKE IT WORK')}</span><h3>{t('A little practical magic')}</h3></div></div>
        <div className="premium-practical"><article><span className="practical-icon"><Hotel size={18} /></span><span className="practical-label">{t('YOUR HOME BASE')}</span><h4>{plan.stayAdvice.area}</h4><p>{plan.stayAdvice.reason}</p><small>{t('Best for:')} {plan.stayAdvice.style}</small></article><article><span className="practical-icon"><Plane size={18} /></span><span className="practical-label">{t('GETTING AROUND')}</span><h4>{t('Move at your own pace')}</h4><p>{plan.transportAdvice}</p></article><article className="premium-budget"><span className="practical-icon"><Wallet size={18} /></span><span className="practical-label">{t('BUDGET, WITHOUT SURPRISES')}</span><h4>{t('Estimated trip costs')}</h4><div>{plan.budgetBreakdown.map((item, index) => <p key={`${item.category}-${index}`}><span>{item.category}</span><strong>{item.estimate}</strong></p>)}</div><small>{plan.budgetNote}</small></article></div>

        <section className="travel-essentials" aria-labelledby="essentials-title">
          <div className="travel-essentials-heading">
            <div>
              <span className="section-step">{t('TRAVEL SMARTER')}</span>
              <h3 id="essentials-title">{t('Know before you go')}</h3>
              <p>{t('Practical notes to help the trip run smoothly.')}</p>
            </div>
          </div>

          <div className="travel-practical-grid">
            <article className="essential-card">
              <strong>{t('Getting around')}</strong>
              <p>{plan.travelEssentials.localTransport}</p>
            </article>
            <article className="essential-card">
              <strong>{t('Money & payments')}</strong>
              <p>{plan.travelEssentials.paymentAndCurrency}</p>
            </article>
            <article className="essential-card">
              <strong>{t('Connectivity')}</strong>
              <p>{plan.travelEssentials.connectivity}</p>
            </article>
            <article className="essential-card">
              <strong>{t('Safety')}</strong>
              <p>{plan.travelEssentials.safety}</p>
            </article>
            <article className="essential-card">
              <strong>{t('Accessibility')}</strong>
              <p>{plan.travelEssentials.accessibility}</p>
            </article>
            <article className="essential-card">
              <strong>{t('Book ahead')}</strong>
              <ul>{plan.travelEssentials.bookAhead.map((item, index) => <li key={`${item}-${index}`}>{item}</li>)}</ul>
            </article>
          </div>
          <p className="travel-extras-note">
            {t('AI-generated travel guidance is not live transit or safety data. Confirm current details with official local sources.')}
          </p>
        </section>

        <section className="flex flex-col gap-2 py-4" aria-label={t('Save trip')}>
          {user ? (
            savedTripId ? (
              <p role="status" className="text-sm text-muted-foreground">{t('Trip saved')} · <a className="underline" href={`/trips/${savedTripId}`}>{t('My trips')}</a></p>
            ) : (
              <button type="button" className="workspace-account-button self-start" onClick={saveTrip} disabled={saving}>{t('Save trip')}</button>
            )
          ) : (
            <p className="text-sm text-muted-foreground"><a className="underline" href="/sign-in">{t('Sign in to save this trip')}</a></p>
          )}
          {saveError && <p role="alert" className="workspace-error">{saveError}</p>}
        </section>
        <AffiliateCards brief={linkBrief} />
        <p className="premium-disclaimer">{t('AI-generated travel inspiration, not live booking data. Verify opening hours, accessibility, advisories and current costs with official sources.')}</p>
      </section>}
      <TripExtraLinks brief={linkBrief} />

      {!plan && (
        <section className="workspace-value-row"><article><span>01</span><div><strong>{t('Your pace, not a template')}</strong><p>{t('Build days around how you like to travel.')}</p></div></article><article><span>02</span><div><strong>{t('Places worth remembering')}</strong><p>{t('See the places and the story behind them.')}</p></div></article><article><span>03</span><div><strong>{t('Plan, then book with confidence')}</strong><p>{t('Keep recommendations and booking links together.')}</p></div></article></section>
      )}
      <SiteFooter />
    </div>
  )
}
