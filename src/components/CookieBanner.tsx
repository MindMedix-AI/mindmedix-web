'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useLanguage } from '@/context/LanguageContext'

const messages = {
  it: {
    text: 'Utilizziamo cookie essenziali per il funzionamento del sito. Continuando la navigazione accetti la nostra',
    privacy: 'Informativa sulla Privacy',
    accept: 'Accetta',
    reject: 'Rifiuta',
  },
  en: {
    text: 'We use essential cookies for site functionality. By continuing you accept our',
    privacy: 'Privacy Policy',
    accept: 'Accept',
    reject: 'Reject',
  },
}

const STORAGE_KEY = 'mindmedix-cookie-consent'

export default function CookieBanner() {
  const { locale } = useLanguage()
  const [visible, setVisible] = useState(false)
  const [decided, setDecided] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const consent = localStorage.getItem(STORAGE_KEY)
    if (consent) {
      setDecided(true)
    } else {
      setVisible(true)
    }
  }, [])

  const handleDecision = (value: 'accepted' | 'rejected') => {
    localStorage.setItem(STORAGE_KEY, value)
    setDecided(true)
    setVisible(false)
  }

  if (decided || !visible) return null

  const m = messages[locale]

  return (
    <div
      role="dialog"
      aria-label={locale === 'it' ? 'Consenso cookie' : 'Cookie consent'}
      className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6 bg-void-surface border-t border-line-strong shadow-lg"
    >
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <p className="flex-1 text-sm text-text-muted">
          {m.text}{' '}
          <Link href={`/${locale}/privacy`} className="text-accent-bright hover:underline">
            {m.privacy}
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            onClick={() => handleDecision('accepted')}
            className="px-6 py-2.5 text-sm font-medium bg-paper text-ink rounded-pill hover:bg-paper-soft transition"
          >
            {m.accept}
          </button>
          <button
            onClick={() => handleDecision('rejected')}
            className="px-6 py-2.5 text-sm font-medium border border-line-strong text-text rounded-pill hover:border-line-stronger hover:bg-white/[0.03] transition"
          >
            {m.reject}
          </button>
        </div>
      </div>
    </div>
  )
}
