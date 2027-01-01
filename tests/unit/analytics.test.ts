import { describe, expect, it } from 'vitest'
import { readChoice, saveChoice, startAnalytics, stopAnalytics } from '../../app/utils/analytics'

const ID = 'G-TEST123456'

function fakeWindow(hostname = 'yuda.dev', cookie = '') {
  const scripts: { src: string; async: boolean }[] = []
  const written: string[] = []
  const win: any = {
    location: { hostname },
    document: {
      createElement: () => ({ src: '', async: false }),
      head: { append: (s: any) => scripts.push(s) },
      get cookie() { return cookie },
      set cookie(v: string) { written.push(v) },
    },
  }
  const calls = () => (win.dataLayer ?? []).map((a: IArguments) => [...a])
  return { win, scripts, written, calls }
}

describe('cookie choice', () => {
  const store = (value: string | null) => () => ({ getItem: () => value }) as unknown as Storage
  it('reads a saved choice and ignores anything else', () => {
    expect(readChoice(store('kabul'))).toBe('kabul')
    expect(readChoice(store('red'))).toBe('red')
    expect(readChoice(store(null))).toBeNull()
    expect(readChoice(store('evet'))).toBeNull()
  })
  it('survives a browser that blocks storage', () => {
    const blocked = () => { throw new Error('SecurityError') }
    expect(readChoice(blocked)).toBeNull()
    expect(() => saveChoice(blocked, 'red')).not.toThrow()
  })
})

describe('startAnalytics', () => {
  it('loads Google Analytics once, with every ad feature off', () => {
    const { win, scripts, calls } = fakeWindow()
    startAnalytics(win, ID)
    startAnalytics(win, ID)
    expect(scripts.map((s) => s.src)).toEqual([`https://www.googletagmanager.com/gtag/js?id=${ID}`])
    expect(scripts[0].async).toBe(true)
    expect(calls()[0]).toEqual(['consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'granted' }])
    expect(calls().filter((c: unknown[]) => c[0] === 'config')).toEqual([['config', ID, { allow_google_signals: false, allow_ad_personalization_signals: false }]])
  })
  it('never counts local previews or an empty id', () => {
    for (const [host, id] of [['localhost', ID], ['yuda.dev', '']]) {
      const { win, scripts } = fakeWindow(host)
      startAnalytics(win, id!)
      expect(scripts).toEqual([])
      expect(win.dataLayer).toBeUndefined()
    }
  })
})

describe('stopAnalytics', () => {
  it('turns measurement off and deletes only the Analytics cookies', () => {
    const { win, written } = fakeWindow('yuda.dev', '_ga=GA1.1.1; theme=dark; _ga_TEST123456=GS2; _gallery=1')
    startAnalytics(win, ID)
    stopAnalytics(win, ID)
    expect(win[`ga-disable-${ID}`]).toBe(true)
    expect(new Set(written.map((w) => w.split('=')[0]))).toEqual(new Set(['_ga', '_ga_TEST123456']))
    expect(written.every((w) => /max-age=0/i.test(w))).toBe(true)
    expect(written.some((w) => w.includes('domain=.yuda.dev'))).toBe(true)
  })
  it('measures again if the visitor changes their mind', () => {
    const { win, scripts } = fakeWindow()
    startAnalytics(win, ID); stopAnalytics(win, ID); startAnalytics(win, ID)
    expect(win[`ga-disable-${ID}`]).toBe(false)
    expect(scripts).toHaveLength(1)
  })
})
