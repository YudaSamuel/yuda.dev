// Google Analytics 4, loaded only after the visitor says yes. Plain functions, so
// unit tests can run them with a fake window.

export type CookieChoice = 'kabul' | 'red'

const CHOICE_KEY = 'cerez-tercihi'
const LIVE_HOST = 'yuda.dev' // local previews must not count as visits

// The storage is passed as a function: reading window.localStorage itself throws
// in browsers that block site data.
export function readChoice(storage: () => Storage): CookieChoice | null {
  try {
    const value = storage().getItem(CHOICE_KEY)
    return value === 'kabul' || value === 'red' ? value : null
  }
  catch { return null }
}

export function saveChoice(storage: () => Storage, choice: CookieChoice) {
  try { storage().setItem(CHOICE_KEY, choice) }
  catch {}
}

type AnalyticsWindow = Pick<Window, 'location' | 'document'> & Record<string, any>

export function startAnalytics(win: AnalyticsWindow, id: string) {
  if (!id || win.location.hostname !== LIVE_HOST) return
  win[`ga-disable-${id}`] = false
  if (win.gtag) return // already loaded; the visitor switched it back on

  win.dataLayer = win.dataLayer || []
  // gtag.js only understands `arguments` objects, not arrays.
  win.gtag = function () { win.dataLayer.push(arguments) }
  win.gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
  win.gtag('js', new Date())
  win.gtag('config', id, { allow_google_signals: false, allow_ad_personalization_signals: false })

  const script = win.document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`
  win.document.head.append(script)
}

export function stopAnalytics(win: AnalyticsWindow, id: string) {
  win[`ga-disable-${id}`] = true
  const names = win.document.cookie.split(';').map((c) => c.split('=')[0]!.trim()).filter((n) => n === '_ga' || n.startsWith('_ga_'))
  for (const name of names) {
    for (const domain of ['', `; domain=.${win.location.hostname}`]) win.document.cookie = `${name}=; max-age=0; path=/${domain}`
  }
}
