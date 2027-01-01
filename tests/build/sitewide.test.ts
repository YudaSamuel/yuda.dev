import { describe, expect, it } from 'vitest'
import { listRoutes, readFile, readPage, routeToFile } from './helpers'

// Redirect stubs for moved URLs are not pages; they are tested on their own.
const routes = listRoutes().filter((r) => !r.startsWith('/__') && !/http-equiv="refresh"/.test(readFile(routeToFile(r))))
const pages = routes.map((r) => ({ route: r, page: readPage(r), html: readFile(routeToFile(r)) }))

describe('sitewide', () => {
  it('generated a reasonable number of pages', () => {
    expect(routes.length).toBeGreaterThanOrEqual(19)
  })

  for (const { route, page, html } of pages) {
    describe(route, () => {
      it('has exactly one h1', () => {
        expect(page.querySelectorAll('h1')).toHaveLength(1)
      })
      it('has a title ≤ 60 and description ≤ 155 chars', () => {
        const title = page.querySelector('title')?.text ?? ''
        const desc = page.querySelector('meta[name="description"]')?.getAttribute('content') ?? ''
        expect(title.length, title).toBeGreaterThan(0)
        expect(title.length, title).toBeLessThanOrEqual(60)
        expect(desc.length, desc).toBeGreaterThan(0)
        expect(desc.length, desc).toBeLessThanOrEqual(155)
      })
      it('has a canonical with trailing slash', () => {
        const expected = route === '/' ? 'https://yuda.dev/' : `https://yuda.dev${route}/`
        expect(page.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(expected)
      })
      it('gives every image an alt attribute', () => {
        for (const img of page.querySelectorAll('img')) expect(img.hasAttribute('alt'), img.getAttribute('src')!).toBe(true)
      })
      it('loads nothing from CDNs and never emits an empty telephone', () => {
        expect(html).not.toContain('cdn.tailwindcss.com')
        expect(html).not.toContain('unpkg.com')
        expect(html).not.toContain('"telephone":""')
      })
      it('has valid JSON-LD', () => {
        for (const s of page.querySelectorAll('script[type="application/ld+json"]')) expect(() => JSON.parse(s.textContent)).not.toThrow()
      })
      it('has no unresolved component placeholders', () => {
        expect(html).not.toMatch(/<(QuoteForm|ProductCard|PostCard|Pagination|AuthorBox)[\s>]/)
      })
      it('links internal pages with a trailing slash (GitHub Pages would 301 otherwise)', () => {
        const bad = page.querySelectorAll('a[href^="/"]')
          .map((a) => a.getAttribute('href')!)
          .filter((h) => !/[?#]/.test(h) && !/\.[a-z0-9]+$/i.test(h) && !h.endsWith('/'))
        expect(bad).toEqual([])
      })
      it('opens external links safely', () => {
        for (const a of page.querySelectorAll('a[target="_blank"]')) expect(a.getAttribute('rel') ?? '', a.getAttribute('href')!).toContain('noopener')
      })
    })
  }

  it('uses unique titles and descriptions across pages', () => {
    const titles = pages.map((p) => p.page.querySelector('title')?.text)
    const descs = pages.map((p) => p.page.querySelector('meta[name="description"]')?.getAttribute('content'))
    const dupes = (xs: (string | undefined)[]) => xs.filter((x, i) => xs.indexOf(x) !== i)
    expect(dupes(titles)).toEqual([])
    expect(dupes(descs)).toEqual([])
  })
})

describe('no city targeting', () => {
  // The owner asked for the site to stop targeting Antalya: no page names it.
  it('never mentions Antalya on any built page or feed', () => {
    expect(readFile('blog/rss.xml')).not.toMatch(/antalya/i)
    const offenders = pages.filter((p) => /antalya/i.test(p.html.replace(/antalya-web-sitesi-yaptirmak/g, ''))).map((p) => p.route)
    expect(offenders).toEqual([])
  })
  it('keeps the old blog URL working with a redirect', () => {
    const t = readFile('blog/antalya-web-sitesi-yaptirmak/index.html')
    expect(t).toContain('url=/blog/web-sitesi-yaptirmak/')
    expect(t).toContain('<link rel="canonical" href="https://yuda.dev/blog/web-sitesi-yaptirmak/">')
  })
})

describe('analytics', () => {
  const src = 'https://www.googletagmanager.com/gtag/js?id=G-TG7H08GL86'
  it('has the Google tag exactly once in the HTML of every page, without blocking it', () => {
    const offenders = pages.filter(({ page, html }) => {
      const tags = page.querySelectorAll('script[src*="googletagmanager"]')
      return tags.length !== 1 || tags[0]!.getAttribute('src') !== src || !tags[0]!.hasAttribute('async') || (html.match(/gtag\(\s*['"`]config['"`],\s*['"`]G-TG7H08GL86['"`]/g) ?? []).length !== 1
    }).map((p) => p.route)
    expect(offenders).toEqual([])
  })
  it('lets visitors switch measurement off from every footer', () => {
    const missing = pages.filter((p) => !p.page.querySelectorAll('footer button').some((b) => b.text.trim() === 'Çerez tercihleri')).map((p) => p.route)
    expect(missing).toEqual([])
  })
  it('tells visitors on the privacy page that it loads without asking', () => {
    const t = readPage('/gizlilik').querySelector('main')!.text
    for (const s of ['Google Analytics', '_ga', 'otomatik olarak yüklenir', 'onay istenmez']) expect(t).toContain(s)
    expect(t).not.toMatch(/kabul ederseniz|kabul ettiyseniz|açık rızanızla|çerez kullanmaz/i)
  })
})
