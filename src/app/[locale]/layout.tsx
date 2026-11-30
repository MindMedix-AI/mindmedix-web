import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import { IBM_Plex_Mono } from 'next/font/google'
import { LanguageProvider } from '@/context/LanguageContext'
import SkipLink from '@/components/SkipLink'
import JsonLd from '@/components/JsonLd'
import CookieBanner from '@/components/CookieBanner'
import { buildMetadata } from '@/lib/seo'
import './globals.css'

const instrument = Inter({
  weight: ['300', '400', '500'],
  subsets: ['latin', 'latin-ext'],
  variable: '--font-inter',
  display: 'swap',
})

const plexMono = IBM_Plex_Mono({
  weight: ['400'],
  subsets: ['latin'],
  variable: '--font-ibm-plex-mono',
  display: 'swap',
})

const titles: Record<string, { title: string; description: string }> = {
  en: {
    title: 'Workforce Decision Intelligence for Hospitals | MindMedix AI',
    description:
      'MindMedix is developing an independent workforce decision-intelligence layer for hospitals, working alongside existing systems with human-led decisions.',
  },
  it: {
    title: 'Intelligenza decisionale per la forza lavoro ospedaliera | MindMedix AI',
    description:
      'MindMedix sta sviluppando un livello indipendente di decision intelligence della forza lavoro per gli ospedali, accanto ai sistemi esistenti e con decisioni guidate dall’uomo.',
  },
}

export function generateStaticParams() {
  return [
    { locale: 'en' },
    { locale: 'it' },
  ]
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const isEn = params.locale === 'en'
  const t = titles[isEn ? 'en' : 'it']

  return buildMetadata({
    title: t.title,
    description: t.description,
    path: '',
    locale: isEn ? 'en-US' : 'it-IT',
  })
}

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: { locale: string }
}) {
  const isEn = params.locale === 'en'

  return (
    <html lang={isEn ? 'en' : 'it'} className={`${instrument.variable} ${plexMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-void font-sans text-text antialiased">
        <LanguageProvider initialLocale={isEn ? 'en' : 'it'}>
          <SkipLink />
          <JsonLd locale={isEn ? 'en' : 'it'} />
          {children}
          <CookieBanner />
        </LanguageProvider>
      </body>
    </html>
  )
}

