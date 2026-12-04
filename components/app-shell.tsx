import Link from 'next/link'
import { headers } from 'next/headers'
import type { ReactNode } from 'react'
import { auth } from '@/lib/auth'
import { AccountActions } from '@/components/account-actions'
import { SiteFooter } from '@/components/site-footer'

export async function AppShell({ children }: { children: ReactNode }) {
  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user ? { name: session.user.name, email: session.user.email } : null

  return (
    <div className="premium-workspace flex min-h-dvh flex-col">
      <header className="workspace-header flex flex-wrap items-center justify-between gap-3 px-4 py-3">
        <Link href="/" className="font-serif text-lg text-foreground">
          travelAI
        </Link>
        <nav aria-label="Principale" className="flex items-center gap-4 text-sm text-muted-foreground">
          <Link href="/trips" className="hover:text-foreground">I miei viaggi</Link>
          <Link href="/esempi/torino-bambini" className="hover:text-foreground">Esempi</Link>
        </nav>
        <AccountActions user={user} />
      </header>
      <main id="main" className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
        {children}
      </main>
      <SiteFooter />
    </div>
  )
}
