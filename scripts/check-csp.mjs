// Fails when the inline script in dist/index.html no longer matches the hash pinned in vercel.json. Run after `npm run build`.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'

const html = readFileSync('dist/index.html', 'utf8')
const policy = readFileSync('vercel.json', 'utf8')
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => `sha256-${createHash('sha256').update(match[1]).digest('base64')}`)
const missing = inline.filter((hash) => !policy.includes(hash))
if (missing.length > 0) {
  console.error(`vercel.json does not allow this inline script. Replace the old hash with: ${missing.join(', ')}`)
  process.exit(1)
}
console.log('CSP hash matches.')
