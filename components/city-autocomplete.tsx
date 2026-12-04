'use client'

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { useLocale } from '@/components/locale-provider'
import type { Place } from '@/lib/trip-brief'

type CityAutocompleteProps = {
  id: string
  label: string
  hint?: string
  placeholder: string
  icon: ReactNode
  required?: boolean
  value: Place | null
  onChange: (place: Place | null) => void
}

const SEARCH_DELAY_MS = 250

async function requestPlaces(term: string, placeLocale: 'it' | 'en') {
  const response = await fetch(`/api/places?term=${encodeURIComponent(term)}&locale=${placeLocale}`)
  if (!response.ok) return []

  const data = (await response.json()) as { places?: Place[] }
  return data.places ?? []
}

export function CityAutocomplete({ id, label, hint, placeholder, icon, required = false, value, onChange }: CityAutocompleteProps) {
  const { locale, t } = useLocale()
  const listboxId = `${id}-listbox`
  const [query, setQuery] = useState(value?.name ?? '')
  const [suggestions, setSuggestions] = useState<Place[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const searchTimer = useRef<number | undefined>(undefined)
  const latestTerm = useRef('')
  const latestQuery = useRef(query)

  useEffect(() => () => window.clearTimeout(searchTimer.current), [])

  const placeLocale = locale === 'en' ? 'en' : 'it'
  const hasSuggestions = isOpen && suggestions.length > 0

  function scheduleSearch(term: string) {
    window.clearTimeout(searchTimer.current)
    latestTerm.current = term

    if (term.length < 2) {
      setSuggestions([])
      setIsOpen(false)
      return
    }

    searchTimer.current = window.setTimeout(async () => {
      try {
        const places = await requestPlaces(term, placeLocale)
        if (latestTerm.current !== term) return
        setSuggestions(places)
        setActiveIndex(-1)
        setIsOpen(places.length > 0)
      } catch {
        if (latestTerm.current !== term) return
        setSuggestions([])
        setIsOpen(false)
      }
    }, SEARCH_DELAY_MS)
  }

  async function resolveEnglishName(place: Place) {
    try {
      const places = await requestPlaces(place.name, 'en')
      const english = places.find((item) => item.iata === place.iata)
      if (english && latestQuery.current === place.name) {
        onChange({ ...place, nameEn: english.name })
      }
    } catch {
      // The English name is optional: partner links fall back to the name shown in the field.
    }
  }

  function handleInputChange(text: string) {
    setQuery(text)
    latestQuery.current = text
    const trimmed = text.trim()
    onChange(trimmed ? { name: trimmed, country: '', iata: '' } : null)
    scheduleSearch(trimmed)
  }

  function selectPlace(place: Place) {
    window.clearTimeout(searchTimer.current)
    latestTerm.current = ''
    setQuery(place.name)
    latestQuery.current = place.name
    setSuggestions([])
    setIsOpen(false)
    setActiveIndex(-1)
    onChange(place)
    void resolveEnglishName(place)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Escape') {
      setIsOpen(false)
      setActiveIndex(-1)
      return
    }
    if (!hasSuggestions) return

    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => (index + 1) % suggestions.length)
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => (index <= 0 ? suggestions.length - 1 : index - 1))
      return
    }

    const isComposing = event.nativeEvent.isComposing || event.keyCode === 229
    if (event.key === 'Enter' && activeIndex >= 0 && !isComposing) {
      event.preventDefault()
      selectPlace(suggestions[activeIndex])
    }
  }

  return (
    <div className="premium-field city-field">
      <label htmlFor={id}>
        <span>
          {icon} {label}
          {hint && <small className="field-hint"> {hint}</small>}
        </span>
      </label>
      <div className="destination-input city-input">
        <input
          id={id}
          type="text"
          role="combobox"
          autoComplete="off"
          required={required}
          placeholder={placeholder}
          value={query}
          aria-autocomplete="list"
          aria-expanded={hasSuggestions}
          aria-controls={listboxId}
          aria-activedescendant={hasSuggestions && activeIndex >= 0 ? `${id}-option-${activeIndex}` : undefined}
          onChange={(event) => handleInputChange(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => setIsOpen(false)}
        />
      </div>
      {hasSuggestions && (
        <ul id={listboxId} role="listbox" aria-label={label} className="city-suggestions">
          {suggestions.map((place, index) => (
            <li
              key={`${place.iata}-${place.name}`}
              id={`${id}-option-${index}`}
              role="option"
              aria-selected={index === activeIndex}
              className="city-suggestion"
              onMouseDown={(event) => {
                event.preventDefault()
                selectPlace(place)
              }}
            >
              <span>{place.name}</span>
              <small>{[place.country, place.iata].filter(Boolean).join(' · ')}</small>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
