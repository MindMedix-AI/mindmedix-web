'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useLanguage } from '@/context/LanguageContext'

type NavItem = { href: string; label: string }
type TopEntry =
  | { type: 'link'; href: string; label: string }
  | { type: 'dropdown'; key: string; label: string; items: NavItem[] }

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const pathname = usePathname()
  const { locale, setLocale } = useLanguage()
  const isEn = locale === 'en'
  const dark = !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpenMenu(null)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', onClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const t = (path: string) => `/${locale}${path}`

  const labels = isEn
    ? {
        platform: 'Platform',
        solutions: 'Solutions',
        forHospitals: 'For Hospitals',
        forAgencies: 'For Staffing Agencies',
        integrations: 'Integrations',
        research: 'Research & Evidence',
        company: 'Company',
        about: 'About MindMedix',
        team: 'Leadership',
        careers: 'Careers',
        security: 'Security & Privacy',
        faq: 'FAQ',
        contact: 'Contact',
        requestPilot: 'Founding Hospital Partnership',
        openMenu: 'Open menu',
        closeMenu: 'Close menu',
      }
    : {
        platform: 'Piattaforma',
        solutions: 'Soluzioni',
        forHospitals: 'Per gli ospedali',
        forAgencies: 'Agenzie per il lavoro',
        integrations: 'Integrazioni',
        research: 'Ricerca ed evidenze',
        company: 'Azienda',
        about: 'Chi siamo',
        team: 'Leadership',
        careers: 'Lavora con noi',
        security: 'Sicurezza e privacy',
        faq: 'FAQ',
        contact: 'Contatti',
        requestPilot: 'Partnership con gli ospedali fondatori',
        openMenu: 'Apri menu',
        closeMenu: 'Chiudi menu',
      }

  const groups: TopEntry[] = [
    { type: 'link', href: '/platform', label: labels.platform },
    {
      type: 'dropdown',
      key: 'solutions',
      label: labels.solutions,
      items: [
        { href: '/hospitals', label: labels.forHospitals },
        { href: '/staffing', label: labels.forAgencies },
      ],
    },
    { type: 'link', href: '/integrations', label: labels.integrations },
    { type: 'link', href: '/research', label: labels.research },
    {
      type: 'dropdown',
      key: 'company',
      label: labels.company,
      items: [
        { href: '/about', label: labels.about },
        { href: '/team', label: labels.team },
        { href: '/careers', label: labels.careers },
        { href: '/security', label: labels.security },
        { href: '/#faq', label: labels.faq },
        { href: '/contact', label: labels.contact },
      ],
    },
  ]

  const toggle = (key: string) => setOpenMenu((prev) => (prev === key ? null : key))

  const linkColor = dark ? 'text-paper/70 hover:text-paper' : 'text-ink-soft/70 hover:text-ink'
  const activeColor = dark ? 'text-paper' : 'text-ink'
  const dropdownPanel = dark
    ? 'bg-void-surface/95 border-line text-paper'
    : 'bg-paper/95 border-line-light text-ink'

  return (
    <>
      <header
        ref={navRef}
        className={`fixed inset-x-0 top-0 z-50 transition duration-slow ease-out ${
          scrolled ? 'border-b border-line-light bg-paper/80 backdrop-blur-md' : 'bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-6"
        >
          <Link href={t('/')} className="flex items-center" aria-label="MindMedix AI home">
            <span className={`font-sans text-2xl font-300 tracking-tight ${dark ? 'text-paper' : 'text-ink'}`}>MindMedix AI</span>
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            {groups.map((g) => {
              if (g.type === 'link') {
                const active = pathname === g.href || pathname === t(g.href)
                return (
                  <Link
                    key={g.href}
                    href={t(g.href)}
                    className={`text-sm font-medium transition duration-fast ease-out ${
                      active ? activeColor : linkColor
                    }`}
                  >
                    {g.label}
                  </Link>
                )
              }
              const isOpen = openMenu === g.key
              return (
                <div
                  key={g.key}
                  className="relative"
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={isOpen}
                    aria-controls={`nav-${g.key}`}
                    onClick={() => toggle(g.key)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        toggle(g.key)
                      }
                      if (e.key === 'Escape') setOpenMenu(null)
                    }}
                    className={`flex items-center gap-1 text-sm font-medium transition duration-fast ease-out ${linkColor}`}
                  >
                    {g.label}
                    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                      <path d="M3 4.5l3 3 3-3" />
                    </svg>
                  </button>
                  {isOpen && (
                    <div
                      id={`nav-${g.key}`}
                      role="menu"
                      className={`absolute left-0 top-full mt-3 min-w-[220px] rounded-card border p-2 shadow-lg backdrop-blur-md ${dropdownPanel}`}
                    >
                      {g.items.map((item) => (
                        <Link
                          key={item.href}
                          href={t(item.href)}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className={`block rounded-control px-4 py-2.5 text-sm transition duration-fast ease-out ${
                            dark ? 'text-paper/80 hover:bg-white/[0.06] hover:text-paper' : 'text-ink-soft/80 hover:bg-paper-warm hover:text-ink'
                          }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}

            <div
              role="group"
              aria-label={isEn ? 'Language' : 'Lingua'}
              className={`flex items-center gap-1 rounded-pill border px-1 py-1 ${
                dark ? 'border-white/20 bg-white/5' : 'border-line-light bg-paper-soft/60'
              }`}
            >
              <button
                type="button"
                onClick={() => setLocale('it')}
                aria-pressed={locale === 'it'}
                className={`rounded-pill px-2.5 py-1 text-xs font-medium transition duration-fast ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  locale === 'it' ? 'bg-paper text-ink' : dark ? 'text-paper/70 hover:text-paper' : 'text-ink-soft/70 hover:text-ink'
                }`}
              >
                IT
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`rounded-pill px-2.5 py-1 text-xs font-medium transition duration-fast ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${
                  locale === 'en' ? 'bg-paper text-ink' : dark ? 'text-paper/70 hover:text-paper' : 'text-ink-soft/70 hover:text-ink'
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href={t('/pilot')}
              className={`rounded-pill px-6 py-2.5 text-sm font-medium transition duration-fast ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 ${
                dark ? 'bg-paper text-ink hover:bg-paper-soft' : 'bg-ink text-paper hover:bg-ink-soft'
              }`}
            >
              {labels.requestPilot}
            </Link>
          </div>

          <div className="flex items-center gap-3 lg:hidden">
            <div className={`flex items-center gap-1 rounded-pill border px-1.5 py-1 ${
              dark ? 'border-white/20 bg-white/5' : 'border-line-light bg-paper-soft/60'
            }`}>
              <button
                type="button"
                onClick={() => setLocale('it')}
                aria-pressed={locale === 'it'}
                className={`rounded-pill px-3 py-1 text-sm font-medium transition duration-fast ease-out ${
                  locale === 'it' ? 'bg-paper text-ink' : dark ? 'text-paper/70' : 'text-ink-soft/70'
                }`}
              >
                IT
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                aria-pressed={locale === 'en'}
                className={`rounded-pill px-3 py-1 text-sm font-medium transition duration-fast ease-out ${
                  locale === 'en' ? 'bg-paper text-ink' : dark ? 'text-paper/70' : 'text-ink-soft/70'
                }`}
              >
                EN
              </button>
            </div>
            <button
              type="button"
              className={`inline-flex h-11 w-11 items-center justify-center rounded-full border ${
                dark ? 'border-white/30 text-paper' : 'border-line-light text-ink'
              }`}
              onClick={() => setMobileOpen(true)}
              aria-label={labels.openMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {mobileOpen && (
        <div id="mobile-menu" className="fixed inset-0 z-[60] bg-void lg:hidden" data-open="true">
          <div className="flex h-[72px] items-center justify-between border-b border-line px-6">
            <span className="font-sans text-2xl font-300 tracking-tight text-paper">MindMedix AI</span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={labels.closeMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line text-paper"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          <nav aria-label="Mobile" className="flex h-[calc(100dvh-72px)] flex-col overflow-y-auto px-6 py-8">
            <div className="flex flex-col">
              {groups.map((g) => {
                if (g.type === 'link') {
                  return (
                    <Link
                      key={g.href}
                      href={t(g.href)}
                      onClick={() => setMobileOpen(false)}
                      className="border-b border-line py-4 font-sans text-2xl font-300 tracking-tight text-paper"
                    >
                      {g.label}
                    </Link>
                  )
                }
                const expanded = mobileExpanded === g.key
                return (
                  <div key={g.key} className="border-b border-line">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : g.key)}
                      className="flex w-full items-center justify-between py-4 font-sans text-2xl font-300 tracking-tight text-paper"
                    >
                      {g.label}
                      <svg width="14" height="14" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" className={`transition ${expanded ? 'rotate-180' : ''}`} aria-hidden="true">
                        <path d="M3 4.5l3 3 3-3" />
                      </svg>
                    </button>
                    {expanded && (
                      <div className="flex flex-col gap-1 pb-4 pl-4">
                        {g.items.map((item) => (
                          <Link
                            key={item.href}
                            href={t(item.href)}
                            onClick={() => setMobileOpen(false)}
                            className="py-2 text-base text-text-muted hover:text-paper"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="flex flex-col gap-4 pt-8">
              <Link
                href={t('/pilot')}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-pill bg-paper px-8 py-4 text-center text-base font-medium text-ink"
              >
                {labels.requestPilot}
              </Link>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setLocale('it')}
                  aria-pressed={locale === 'it'}
                  className={`rounded-pill border px-4 py-2 text-sm font-medium ${locale === 'it' ? 'bg-paper text-ink' : 'border-line text-text-muted'}`}
                >
                  IT
                </button>
                <button
                  type="button"
                  onClick={() => setLocale('en')}
                  aria-pressed={locale === 'en'}
                  className={`rounded-pill border px-4 py-2 text-sm font-medium ${locale === 'en' ? 'bg-paper text-ink' : 'border-line text-text-muted'}`}
                >
                  EN
                </button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  )
}
