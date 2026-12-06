import { del, list } from '@vercel/blob'

const RETENTION_DAYS = Number(process.env.CAREERS_RETENTION_DAYS || 180)
const APPLY = process.argv.includes('--apply')
const PREFIX = 'applications/'

if (!Number.isFinite(RETENTION_DAYS) || RETENTION_DAYS < 1) {
  console.error('CAREERS_RETENTION_DAYS must be a positive number.')
  process.exit(1)
}

if (!process.env.BLOB_READ_WRITE_TOKEN && !process.env.BLOB_STORE_ID) {
  console.error('Connect a Blob store or set BLOB_READ_WRITE_TOKEN before running this script.')
  process.exit(1)
}

const cutoff = Date.now() - RETENTION_DAYS * 24 * 60 * 60 * 1000
const expired = []
let cursor

do {
  const page = await list({
    prefix: PREFIX,
    cursor,
    limit: 1000,
    token: process.env.BLOB_READ_WRITE_TOKEN,
  })
  cursor = page.cursor
  for (const blob of page.blobs) {
    if (new Date(blob.uploadedAt).getTime() < cutoff) expired.push(blob)
  }
} while (cursor)

if (expired.length === 0) {
  console.log(`No applications older than ${RETENTION_DAYS} days.`)
  process.exit(0)
}

console.log(`Found ${expired.length} expired blob(s) older than ${RETENTION_DAYS} days:`)
for (const blob of expired) {
  console.log(`- ${blob.pathname} (${new Date(blob.uploadedAt).toISOString()})`)
}

if (!APPLY) {
  console.log('\nDry run only. Re-run with --apply to delete these blobs.')
  process.exit(0)
}

await del(expired.map(blob => blob.url), {
  token: process.env.BLOB_READ_WRITE_TOKEN,
})
console.log(`Deleted ${expired.length} expired blob(s).`)
