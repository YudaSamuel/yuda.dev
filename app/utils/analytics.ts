// Google Analytics 4. The owner chose to load it for every visitor without asking
// first; the privacy page says so and the footer lets visitors switch it off.
// Plain functions: nuxt.config.ts and the unit tests import them directly.

const CHOICE_KEY = 'cerez-tercihi' // 'red' = switched off
const LIVE_HOST = 'yuda.dev' // local previews must not count as visits

export const analyticsSrc = (id: string) => `https://www.googletagmanager.com/gtag/js?id=${id}`

/** Inline head script. Setting ga-disable-<id> first stops gtag.js from sending data or setting cookies. */
export const analyticsSnippet = (id: string) => `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
try{if(location.hostname!=='${LIVE_HOST}'||localStorage.getItem('${CHOICE_KEY}')==='red')window['ga-disable-${id}']=true}catch(e){}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${id}',{allow_google_signals:false,allow_ad_personalization_signals:false});`

type AnalyticsWindow = Pick<Window, 'location' | 'document' | 'localStorage'> & Record<string, any>

/** The visitor's switch: off also deletes the Analytics cookies. */
export function setMeasurement(win: AnalyticsWindow, id: string, on: boolean) {
  win[`ga-disable-${id}`] = !on || win.location.hostname !== LIVE_HOST
  try { win.localStorage.setItem(CHOICE_KEY, on ? 'kabul' : 'red') }
  catch {} // storage blocked: the switch still holds for this page view
  if (on) return
  const names = win.document.cookie.split(';').map((c) => c.split('=')[0]!.trim()).filter((n) => n === '_ga' || n.startsWith('_ga_'))
  for (const name of names) {
    for (const domain of ['', `; domain=.${win.location.hostname}`]) win.document.cookie = `${name}=; max-age=0; path=/${domain}`
  }
}
