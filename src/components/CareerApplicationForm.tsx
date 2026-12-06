'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { translations, type Locale } from '@/lib/translations'

const MAX_CV_BYTES = 4 * 1024 * 1024
const ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx']

const inputClass =
  'w-full px-4 py-3 rounded-lg bg-void border border-white/10 text-white placeholder-text-faint focus:outline-none focus:border-white/30 transition'

export default function CareerApplicationForm({
  locale,
  jobSlug,
  jobTitle,
}: {
  locale: Locale
  jobSlug: string
  jobTitle?: string
}) {
  const t = translations[locale].careers.form
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const prefix = jobSlug.replace(/[^a-z0-9-]/gi, '-')

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    setError(null)
    if (!file) {
      setFileName(null)
      return
    }

    const extension = file.name.split('.').pop()?.toLowerCase() || ''
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setError(t.fileType)
      setFileName(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    if (file.size > MAX_CV_BYTES) {
      setError(t.fileTooLarge)
      setFileName(null)
      if (fileInputRef.current) fileInputRef.current.value = ''
      return
    }

    setFileName(file.name)
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const formData = new FormData(event.currentTarget)
      formData.set('jobSlug', jobSlug)
      formData.set('locale', locale)
      formData.set('consent', formData.get('consent') ? 'true' : 'false')

      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || t.error)

      setSubmitted(true)
      formRef.current?.reset()
      setFileName(null)
    } catch (err) {
      setError(err instanceof Error ? err.message : t.error)
    } finally {
      setLoading(false)
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
          <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-semibold text-white mb-3">{t.successTitle}</h3>
        <p className="text-text-muted max-w-md mx-auto">{t.successDesc}</p>
      </div>
    )
  }

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8 space-y-6"
    >
      <div>
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider mb-1">{t.applyFor}</p>
        <h3 className="text-xl font-semibold text-white">{jobTitle || t.generalRole}</h3>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor={`${prefix}-name`} className="block text-sm font-medium text-text-muted mb-2">
            {t.name} <span className="text-text">*</span>
          </label>
          <input
            id={`${prefix}-name`}
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            className={inputClass}
            placeholder={t.namePlaceholder}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-email`} className="block text-sm font-medium text-text-muted mb-2">
            {t.email} <span className="text-text">*</span>
          </label>
          <input
            id={`${prefix}-email`}
            name="email"
            type="email"
            required
            maxLength={254}
            autoComplete="email"
            className={inputClass}
            placeholder={t.emailPlaceholder}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-phone`} className="block text-sm font-medium text-text-muted mb-2">
            {t.phone}
          </label>
          <input
            id={`${prefix}-phone`}
            name="phone"
            type="tel"
            maxLength={30}
            autoComplete="tel"
            className={inputClass}
            placeholder={t.phonePlaceholder}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-location`} className="block text-sm font-medium text-text-muted mb-2">
            {t.location}
          </label>
          <input
            id={`${prefix}-location`}
            name="location"
            type="text"
            maxLength={120}
            autoComplete="address-level2"
            className={inputClass}
            placeholder={t.locationPlaceholder}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-linkedin`} className="block text-sm font-medium text-text-muted mb-2">
            {t.linkedin}
          </label>
          <input
            id={`${prefix}-linkedin`}
            name="linkedin"
            type="text"
            inputMode="url"
            maxLength={300}
            className={inputClass}
            placeholder={t.linkedinPlaceholder}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-portfolio`} className="block text-sm font-medium text-text-muted mb-2">
            {t.portfolio}
          </label>
          <input
            id={`${prefix}-portfolio`}
            name="portfolio"
            type="text"
            inputMode="url"
            maxLength={300}
            className={inputClass}
            placeholder={t.portfolioPlaceholder}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-startDate`} className="block text-sm font-medium text-text-muted mb-2">
            {t.startDate}
          </label>
          <input
            id={`${prefix}-startDate`}
            name="startDate"
            type="text"
            maxLength={40}
            className={inputClass}
            placeholder={t.startDatePlaceholder}
          />
        </div>

        <div>
          <label htmlFor={`${prefix}-workAuth`} className="block text-sm font-medium text-text-muted mb-2">
            {t.workAuth}
          </label>
          <input
            id={`${prefix}-workAuth`}
            name="workAuth"
            type="text"
            maxLength={300}
            className={inputClass}
            placeholder={t.workAuthPlaceholder}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${prefix}-cv`} className="block text-sm font-medium text-text-muted mb-2">
          {t.cv} <span className="text-text">*</span>
        </label>
        <input
          ref={fileInputRef}
          id={`${prefix}-cv`}
          name="cv"
          type="file"
          required
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFileChange}
          className="block w-full text-sm text-text-muted file:mr-4 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-white/10 file:text-text hover:file:bg-white/20 file:cursor-pointer transition"
        />
        <p className="text-xs text-text-faint mt-2">{t.cvHint}</p>
        {fileName && (
          <p className="text-xs text-text-muted mt-1">
            {t.cvSelected}: <span className="text-text-muted">{fileName}</span>
          </p>
        )}
      </div>

      <div>
        <label htmlFor={`${prefix}-coverLetter`} className="block text-sm font-medium text-text-muted mb-2">
          {t.coverLetter}
        </label>
        <textarea
          id={`${prefix}-coverLetter`}
          name="coverLetter"
          rows={5}
          maxLength={5000}
          className={`${inputClass} resize-none`}
          placeholder={t.coverLetterPlaceholder}
        />
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${prefix}-website`}>Website</label>
        <input id={`${prefix}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-start gap-3">
        <input
          id={`${prefix}-consent`}
          name="consent"
          type="checkbox"
          required
          value="on"
          className="mt-1 h-4 w-4 rounded border-white/20 bg-void accent-white focus:ring-white/40"
        />
        <label htmlFor={`${prefix}-consent`} className="text-xs text-text-muted leading-relaxed">
          {t.consent}
          <Link href={`/${locale}/privacy`} className="text-text hover:underline">
            {t.consentLink}
          </Link>
          .
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm text-red-400 bg-red-500/10 rounded-lg px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-4 text-base font-medium bg-paper text-ink rounded-lg hover:bg-paper-soft transition disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {loading ? t.submitting : t.submit}
      </button>
    </form>
  )
}
