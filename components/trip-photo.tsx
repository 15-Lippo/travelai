'use client'

import { useState, type ReactNode } from 'react'
import { useLocale } from '@/components/locale-provider'
import type { TripPhoto } from '@/lib/trip-plan'

type TripPhotoFrameProps = {
  /** Photos in order of preference. A failed load moves on to the next one. */
  candidates: (TripPhoto | null | undefined)[]
  alt: string
  className: string
  creditClassName: string
  fallback: ReactNode
  eager?: boolean
  children?: ReactNode
}

export function TripPhotoFrame({ candidates, alt, className, creditClassName, fallback, eager = false, children }: TripPhotoFrameProps) {
  const { t } = useLocale()
  const [failedCount, setFailedCount] = useState(0)
  const photos = candidates.filter((photo): photo is TripPhoto => Boolean(photo))
  const photo = photos[failedCount]

  return (
    <div className={className}>
      {photo ? (
        <>
          <img
            src={photo.url}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            onError={() => setFailedCount((count) => count + 1)}
          />
          <a className={creditClassName} href={photo.sourceUrl} target="_blank" rel="noopener noreferrer">
            {t('Photo via Wikimedia Commons')}: {photo.author} · {photo.license}
          </a>
        </>
      ) : fallback}
      {children}
    </div>
  )
}
