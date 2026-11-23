import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { put } from '@vercel/blob'
import fs from 'fs/promises'
import path from 'path'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null

const FROM_EMAIL = process.env.EMAIL_FROM || 'MindMedix AI <onboarding@resend.dev>'
const TO_EMAIL = process.env.EMAIL_TO || 'contact@mindmedixai.health'

const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000
const RATE_LIMIT_MAX = 10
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
  const recent = (rateLimitStore.get(ip) || []).filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS)

  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitStore.set(ip, recent)
    return true
  }

  recent.push(now)
  rateLimitStore.set(ip, recent)

  if (rateLimitStore.size > 5000) {
    rateLimitStore.forEach((timestamps, key) => {
      if (timestamps.every((timestamp) => now - timestamp >= RATE_LIMIT_WINDOW_MS)) {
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
  return text.replace(/[&<>"']/g, (m) => map[m])
}

async function storeContact(data: {
  name: string
  email: string
  organization?: string
  interest?: string
  message?: string
}): Promise<{ id: string; storage: 'blob' | 'local' | 'none' }> {
  const id = crypto.randomUUID()
  const now = new Date().toISOString()
  const pathname = `contacts/${now.slice(0, 10)}/${id}.json`
  const record = { id, name: data.name, email: data.email, organization: data.organization, interest: data.interest, message: data.message, submittedAt: now }

  const hasBlobStore = Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID)
  if (hasBlobStore) {
    try {
      await put(pathname, JSON.stringify(record), {
        access: 'private',
        addRandomSuffix: false,
        contentType: 'application/json',
        token: process.env.BLOB_READ_WRITE_TOKEN,
      })
      return { id, storage: 'blob' }
    } catch (err) {
      console.error('Blob storage failed, attempting local fallback:', err)
    }
  }

  if (!process.env.VERCEL) {
    try {
      const dir = path.join(process.cwd(), 'data', 'contacts')
      await fs.mkdir(dir, { recursive: true })
      await fs.writeFile(path.join(dir, `${id}.json`), JSON.stringify(record, null, 2))
      return { id, storage: 'local' }
    } catch (err) {
      console.error('Local storage fallback failed:', err)
    }
  }

  return { id, storage: 'none' }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, organization, interest, message, website } = body

    if (isCrossOrigin(request)) {
      return NextResponse.json({ error: 'Cross-origin request blocked' }, { status: 403 })
    }

    if (isRateLimited(getClientIp(request))) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 })
    }

    // 🛡️ Honeypot check: If the hidden 'website' field is filled, it's a bot.
    if (website) {
      console.warn('Bot submission detected via honeypot.')
      return NextResponse.json({ success: true, id: 'bot_blocked' })
    }

    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 })
    }

    const stored = await storeContact({ name, email, organization, interest, message })
    const interestLabels: Record<string, string> = {
      pilot: 'Hospital pilot program',
      partnership: 'Strategic partnership',
      investment: 'Investment / Funding',
      paper: 'Validation Paper Request',
      other: 'General inquiry',
    }

    let emailSent = false
    let emailError: unknown = null

    if (resend) {
      const html = `
        <h2>New Contact Form Submission</h2>
        <p><strong>ID:</strong> ${stored.id}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Organization:</strong> ${escapeHtml(organization || '—')}</p>
        <p><strong>Interest:</strong> ${escapeHtml(interestLabels[interest || 'other'] || interest || 'General inquiry')}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message || '—').replace(/\n/g, '<br>')}</p>
        <hr>
        <p><small>Sent from mindmedixai.health · Stored via ${stored.storage === 'blob' ? 'Vercel Blob' : stored.storage === 'local' ? 'local filesystem (development)' : 'no durable store configured'}</small></p>
      `

      const { error } = await resend.emails.send({
        from: FROM_EMAIL,
        to: TO_EMAIL,
        replyTo: email,
        subject: `[MindMedix AI] ${interestLabels[interest || 'other'] || 'Contact'} - ${name}`,
        html,
      })

      emailSent = !error
      emailError = error
    }

    if (!emailSent && stored.storage === 'none') {
      return NextResponse.json(
        { error: 'We could not store or deliver your message. Please email contact@mindmedixai.health directly.' },
        { status: 503 }
      )
    }

    if (emailError) {
      console.error('Resend email error (contact was stored):', emailError)
    }

    return NextResponse.json({ success: true, id: stored.id })
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json({ error: 'Failed to process submission' }, { status: 500 })
  }
}
