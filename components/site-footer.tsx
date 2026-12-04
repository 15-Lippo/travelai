'use client'

import { Plane } from 'lucide-react'
import { LegalLinks } from '@/components/legal-links'
import { useLocale } from '@/components/locale-provider'

export function SiteFooter() {
  const { t } = useLocale()

  return (
    <footer className="workspace-footer site-footer">
      <div className="footer-brand">
        <span className="brand-mark"><Plane size={16} /></span>
        <span>travel AI</span>
      </div>
      <p>{t('Less searching. More somewhere wonderful.')}</p>
      <LegalLinks />
      <span>© 2026 travelAI</span>
    </footer>
  )
}
