import { runInNewContext } from 'node:vm'
import { describe, expect, it } from 'vitest'
import { analyticsSnippet, setMeasurement } from '../../app/utils/analytics'

const ID = 'G-TEST123456'
const FLAG = `ga-disable-${ID}`

/** Runs the inline head snippet the way a browser would. */
function runSnippet(hostname: string, storage: { getItem: (k: string) => string | null }) {
  const win: any = { location: { hostname }, localStorage: storage, Date }
  win.window = win
  runInNewContext(analyticsSnippet(ID), win)
  return { win, calls: win.dataLayer.map((a: IArguments) => [...a]) as unknown[][] }
}
const saved = (value: string | null) => ({ getItem: () => value })

describe('analyticsSnippet', () => {
  it('measures every visitor of the live site, with ad features off', () => {
    const { win, calls } = runSnippet('yuda.dev', saved(null))
    expect(win[FLAG]).toBeUndefined()
    expect(calls.map((c) => c[0])).toEqual(['consent', 'js', 'config'])
    expect(calls[0]![2]).toEqual({ ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' })
    expect(calls[2]!.slice(1)).toEqual([ID, { allow_google_signals: false, allow_ad_personalization_signals: false }])
  })
  it('does not measure a visitor who switched it off', () => {
    expect(runSnippet('yuda.dev', saved('red')).win[FLAG]).toBe(true)
  })
  it('does not count local previews', () => {
    expect(runSnippet('localhost', saved(null)).win[FLAG]).toBe(true)
  })
  it('does not break the page when the browser blocks storage', () => {
    expect(() => runSnippet('yuda.dev', { getItem: () => { throw new Error('SecurityError') } })).not.toThrow()
  })
})

describe('setMeasurement', () => {
  function fakeWindow(hostname = 'yuda.dev', cookie = '') {
    const written: string[] = []
    const store: Record<string, string> = {}
    const win: any = {
      location: { hostname },
      localStorage: { setItem: (k: string, v: string) => { store[k] = v } },
      document: { get cookie() { return cookie }, set cookie(v: string) { written.push(v) } },
    }
    return { win, written, store }
  }
  it('off: stops measuring, remembers it and deletes only the Analytics cookies', () => {
    const { win, written, store } = fakeWindow('yuda.dev', '_ga=GA1.1.1; theme=dark; _ga_TEST123456=GS2; _gallery=1')
    setMeasurement(win, ID, false)
    expect(win[FLAG]).toBe(true)
    expect(store['cerez-tercihi']).toBe('red')
    expect(new Set(written.map((w) => w.split('=')[0]))).toEqual(new Set(['_ga', '_ga_TEST123456']))
    expect(written.every((w) => /max-age=0/i.test(w))).toBe(true)
    expect(written.some((w) => w.includes('domain=.yuda.dev'))).toBe(true)
  })
  it('on: measures again, but never on a local preview', () => {
    const live = fakeWindow(); setMeasurement(live.win, ID, false); setMeasurement(live.win, ID, true)
    expect(live.win[FLAG]).toBe(false)
    expect(live.store['cerez-tercihi']).toBe('kabul')
    const local = fakeWindow('localhost'); setMeasurement(local.win, ID, true)
    expect(local.win[FLAG]).toBe(true)
  })
  it('still stops measuring when storage is blocked', () => {
    const { win } = fakeWindow()
    Object.defineProperty(win, 'localStorage', { get() { throw new Error('SecurityError') } })
    setMeasurement(win, ID, false)
    expect(win[FLAG]).toBe(true)
  })
})
