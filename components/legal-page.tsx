import Link from 'next/link'
import type { ReactNode } from 'react'
import { Plane } from 'lucide-react'
import { SiteFooter } from '@/components/site-footer'

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="legal-shell">
      <header className="legal-header">
        <Link className="workspace-brand" href="/" aria-label="travelAI, pagina iniziale">
          <span className="brand-mark"><Plane size={16} /></span>
          <span>travel<span className="brand-ai">AI</span></span>
        </Link>
      </header>
      <main className="legal-main">
        <h1>{title}</h1>
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}

/** Visible placeholder for data the owner must fill in before publishing. */
export function LegalPlaceholder({ children }: { children: ReactNode }) {
  return <mark className="legal-placeholder">{children}</mark>
}
