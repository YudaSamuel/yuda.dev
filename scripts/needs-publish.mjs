// Scheduled runs only: is a post due today that is not on the live site yet?
// Prints needed=true|false (and writes it to GITHUB_OUTPUT), so the site is built
// and published once per new post instead of on every scheduled attempt.
// Runs before `npm ci`, so it uses nothing but Node.
import { appendFileSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { isPublished } from '../app/utils/publishing.ts'

const DIR = join('content', 'blog')
const SITE = 'https://yuda.dev'

export function duePosts(posts, now = new Date()) {
  return posts.filter(({ raw }) => {
    const fm = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? ''
    const date = fm.match(/^date:\s*"(\d{4}-\d{2}-\d{2})"/m)?.[1]
    return date && isPublished({ date, draft: /^draft:\s*true\s*$/m.test(fm) }, now)
  }).map((p) => p.slug)
}

export const missingFrom = (slugs, sitemap) => slugs.filter((s) => !sitemap.includes(`${SITE}/blog/${s}/<`))

async function main() {
  const posts = readdirSync(DIR).filter((f) => f.endsWith('.md'))
    .map((f) => ({ slug: f.replace(/\.md$/, ''), raw: readFileSync(join(DIR, f), 'utf8') }))
  let needed = true // If the live site cannot be read, publish: an extra build is harmless, a missed post is not.
  try {
    const res = await fetch(`${SITE}/sitemap.xml?t=${Date.now()}`, { signal: AbortSignal.timeout(20_000) })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const missing = missingFrom(duePosts(posts), await res.text())
    needed = missing.length > 0
    console.log(needed ? `Not live yet: ${missing.join(', ')}` : 'Every due post is already live.')
  }
  catch (e) {
    console.log(`Could not read the live sitemap (${e.message}); publishing to be safe.`)
  }
  console.log(`needed=${needed}`)
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `needed=${needed}\n`)
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
