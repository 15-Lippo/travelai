'use client'

import Link from 'next/link'
import { useLocale } from '@/components/locale-provider'

export function LegalLinks() {
  const { t } = useLocale()

  return (
    <nav className="legal-links" aria-label={t('Legal information')}>
      <Link href="/privacy">{t('Privacy policy')}</Link>
      <Link href="/cookie">{t('Cookie policy')}</Link>
      <Link href="/termini">{t('Terms')}</Link>
      <Link href="/contatti">{t('Contact')}</Link>
    </nav>
  )
}
