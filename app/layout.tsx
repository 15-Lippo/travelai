import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { cookies, headers } from 'next/headers'
import type { Metadata, Viewport } from 'next'
import { LocaleProvider } from '@/components/locale-provider'
import { resolveLocale } from '@/lib/i18n'
import './globals.css'
import './premium-workspace.css'
import './trip-brief.css'

export const metadata: Metadata = {
  title: "travelAI – Pianifica il tuo viaggio con l'AI",
  description: "Crea itinerari di viaggio personalizzati, giorno per giorno, con l'intelligenza artificiale. Completamente gratuito.",
  openGraph: {
    title: "travelAI – Pianifica il tuo viaggio con l'AI",
    description: "Crea itinerari di viaggio personalizzati, giorno per giorno, con l'intelligenza artificiale. Completamente gratuito.",
    siteName: 'travelAI',
    locale: 'it_IT',
    type: 'website',
  },
  generator: 'v0.app',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'travelAI',
    statusBarStyle: 'default',
  },
  icons: {
    apple: [{ url: '/travelai-pwa-icon.png', sizes: '1024x1024', type: 'image/png' }],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light',
  themeColor: '#f7f6f2',
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()])
  const initialLocale = resolveLocale(
    cookieStore.get('travelai-locale')?.value || requestHeaders.get('accept-language')?.split(',')[0],
  )

  return (
    <html lang={initialLocale} dir={initialLocale === 'ar' ? 'rtl' : 'ltr'}>
      <body className="antialiased">
        <LocaleProvider initialLocale={initialLocale}>{children}</LocaleProvider>
        <Script
          id="travelpayouts-loader"
          strategy="afterInteractive"
          {...({ nowprocket: '' } as Record<string, string>)}
          data-noptimize="1"
          data-cfasync="false"
          data-wpfc-render="false"
          seraph-accel-crit="1"
          data-no-defer="1"
          data-cmp-ab="2"
          dangerouslySetInnerHTML={{
            __html: `(function () {
  var script = document.createElement("script");
  script.async = 1;
  script.setAttribute("data-cmp-ab", "2");
  script.src = 'https://tp-em.com/NTk5NzE5.js?t=599719';
  document.head.appendChild(script);
})();`,
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
