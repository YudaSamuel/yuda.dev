const istanbulDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Istanbul',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

/**
 * Build clock. YUDA_NOW (an ISO date) lets a build or test run pretend it is a
 * different day, to check that scheduled posts publish without breaking tests.
 * Only read at build/test time.
 */
function clock(): Date {
  const override = typeof process !== 'undefined' ? process.env?.YUDA_NOW : undefined
  return override ? new Date(override) : new Date()
}

/** Calendar day in Europe/Istanbul as 'YYYY-MM-DD'. */
export function todayInIstanbul(now: Date = clock()): string {
  return istanbulDate.format(now)
}

/**
 * A post is live when it is not a draft and its date is today or earlier (Istanbul).
 *
 * The date only decides at build time: content.config.ts leaves unpublished posts out
 * of the site entirely. In the browser every post that exists is live, whatever the
 * visitor's clock says; checking again there turned served pages into 404s.
 */
export function isPublished(post: { date: string | Date; draft?: boolean }, now?: Date): boolean {
  if (post.draft) return false
  if (!now && typeof window !== 'undefined') return true
  const day = typeof post.date === 'string' ? post.date.slice(0, 10) : post.date.toISOString().slice(0, 10)
  return day <= todayInIstanbul(now ?? clock())
}
