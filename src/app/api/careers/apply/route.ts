import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { getOpenJob } from '@/lib/careers'
import { MAX_CV_BYTES, validateApplication } from '@/lib/careers-validation'
import { hashIp, storeApplication } from '@/lib/application-store'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

const FROM_EMAIL = process.env.EMAIL_FROM || 'MindMedix AI <onboarding@resend.dev>'
const TO_EMAIL = process.env.CAREERS_EMAIL_TO || process.env.EMAIL_TO || 'careers@mindmedixai.health'

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000
const RATE_LIMIT_MAX = 5
const rateLimitStore = new Map<string, number[]>()

function isCrossOrigin(request: Request): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    const originHost = new URL(origin).host
    const requestHost = request.headers.get('x-forwarded-host') || request.headers.get('host')
    return Boolean(requestHost) && originHost !== requestHost
  } catch {
    return true
  }
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return request.headers.get('x-real-ip') || 'unknown'
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (rateLimitStore.get(ip) || []).filter(timestamp => now - timestamp < RATE_LIMIT_WINDOW_MS)

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent)
    return true
  }

  recent.push(now)
  rateLimitStore.set(ip, recent)

  if (rateLimitStore.size > 5000) {
    rateLimitStore.forEach((timestamps, key) => {
      if (timestamps.every(timestamp => now - timestamp >= RATE_LIMIT_WINDOW_MS)) {
        rateLimitStore.delete(key)
      }
    })
  }

  return false
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  }
  return text.replace(/[&<>"']/g, char => map[char])
}

function safeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 80) || 'cv'
}

export async function POST(request: Request) {
  if (isCrossOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const contentType = request.headers.get('content-type') || ''
  if (!contentType.includes('multipart/form-data')) {
    return NextResponse.json({ error: 'Expected multipart form data.' }, { status: 415 })
  }

  const contentLength = Number(request.headers.get('content-length') || 0)
  if (contentLength > MAX_CV_BYTES + 1024 * 1024) {
    return NextResponse.json({ error: 'The uploaded file is too large.' }, { status: 413 })
  }

  const ip = getClientIp(request)
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many applications submitted. Please try again later.' },
      { status: 429 }
    )
  }

  try {
    let form: FormData
    try {
      form = await request.formData()
    } catch {
      return NextResponse.json({ error: 'Invalid or oversized form submission.' }, { status: 413 })
    }

    if (form.get('website')) {
      return NextResponse.json({ success: true, id: 'bot_blocked' })
    }

    const validation = await validateApplication(form)
    if (!validation.ok) {
      return NextResponse.json({ error: validation.errors[0], errors: validation.errors }, { status: 400 })
    }

    const application = validation.data
    const isGeneral = application.jobSlug === 'general'
    const job = isGeneral ? null : getOpenJob(application.jobSlug, application.locale)

    if (!isGeneral && !job) {
      return NextResponse.json({ error: 'This role is no longer accepting applications.' }, { status: 400 })
    }

    const userAgent = request.headers.get('user-agent') || ''
    const stored = await storeApplication(application, {
      ipHash: hashIp(ip),
      userAgent,
    })

    const jobTitle = job?.title || 'General Application'
    let emailSent = false

    if (resend) {
      const cvBuffer = Buffer.from(await application.cv.arrayBuffer())
      const details = [
        ['Application ID', stored.id],
        ['Role', jobTitle],
        ['Name', application.name],
        ['Email', application.email],
        ['Phone', application.phone || '—'],
        ['Location', application.location || '—'],
        ['LinkedIn', application.linkedin || '—'],
        ['Portfolio', application.portfolio || '—'],
        ['Available from', application.startDate || '—'],
        ['Work authorization', application.workAuth || '—'],
        ['Language', application.locale.toUpperCase()],
        ['CV stored', stored.storage === 'blob' ? 'Vercel Private Blob' : stored.storage === 'local' ? 'Local (development)' : 'Not stored — attached to this email'],
        ['CV path', stored.cvPathname],
      ]

      const detailsHtml = details
        .map(([label, value]) => `<tr><td style="padding:4px 12px 4px 0;color:#64748b;">${escapeHtml(label)}</td><td style="padding:4px 0;">${escapeHtml(String(value))}</td></tr>`)
        .join('')

      const html = `
        <div style="font-family:Arial,sans-serif;line-height:1.5;color:#0f172a;">
          <h2 style="margin:0 0 16px;">New application — ${escapeHtml(jobTitle)}</h2>
          <table style="border-collapse:collapse;font-size:14px;">${detailsHtml}</table>
          <h3 style="margin:24px 0 8px;">Cover letter</h3>
          <p style="white-space:pre-wrap;margin:0;">${escapeHtml(application.coverLetter || '—')}</p>
          ${stored.cvSignedUrl ? `<p style="margin-top:24px;"><a href="${escapeHtml(stored.cvSignedUrl)}">Download CV (private link, expires in 7 days)</a></p>` : ''}
          <p style="margin-top:24px;color:#64748b;font-size:12px;">The CV is attached to this email. Application data is stored privately and must be deleted after the retention period.</p>
        </div>
      `

      const { error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        replyTo: application.email,
        subject: `[Careers] ${jobTitle} — ${application.name}`,
        html,
        attachments: [
          {
            filename: safeFilename(`CV-${application.name.replace(/\s+/g, '-')}.${application.cvExtension}`),
            content: cvBuffer,
          },
        ],
      })

      if (error) {
        console.error('Resend careers email error (application already stored):', error)
      } else {
        emailSent = true
      }
    } else {
      console.warn('RESEND_API_KEY not set — careers notification email was not sent.')
    }

    if (stored.storage === 'none' && !emailSent) {
      console.error('Application could not be stored or emailed:', stored.id)
      return NextResponse.json(
        { error: 'We could not process your application right now. Please email careers@mindmedixai.health.' },
        { status: 503 }
      )
    }

    return NextResponse.json({ success: true, id: stored.id })
  } catch (err) {
    console.error('Careers apply API error:', err)
    return NextResponse.json(
      { error: 'Failed to process application. Please try again.' },
      { status: 500 }
    )
  }
}
