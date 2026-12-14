import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { jsonLd, nodesOfType, readFile, readPage } from './helpers'

describe('home page SEO', () => {
  const page = readPage('/')
  it('has the exact home title', () => {
    expect(page.querySelector('title')?.text).toBe('Antalya Yazılım ve Web Tasarım Hizmeti | Yuda')
  })
  it('has canonical https://yuda.dev/', () => {
    expect(page.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe('https://yuda.dev/')
  })
  it('keeps Turkish characters in og:title', () => {
    expect(page.querySelector('meta[property="og:title"]')?.getAttribute('content')).toContain('Yazılım')
  })
  it('sets og:locale tr_TR and twitter card', () => {
    expect(page.querySelector('meta[property="og:locale"]')?.getAttribute('content')).toBe('tr_TR')
    expect(page.querySelector('meta[name="twitter:card"]')?.getAttribute('content')).toBe('summary_large_image')
  })
  it('has og:image', () => {
    expect(page.querySelector('meta[property="og:image"]')?.getAttribute('content')).toMatch(/^https:\/\/yuda\.dev\//)
  })
  it('emits Organization, WebSite and ProfessionalService', () => {
    expect(nodesOfType(page, 'Organization').length).toBeGreaterThan(0)
    expect(nodesOfType(page, 'WebSite').length).toBeGreaterThan(0)
    expect(nodesOfType(page, 'ProfessionalService').length).toBe(1)
  })
  it('has no SearchAction', () => {
    expect(JSON.stringify(jsonLd(page))).not.toContain('SearchAction')
  })
  it('omits telephone while phone is empty', () => {
    expect(nodesOfType(page, 'ProfessionalService')[0].telephone).toBeUndefined()
  })
})

describe('OG images', () => {
  const tpl = readFileSync('app/components/OgImage/YudaOg.satori.vue', 'utf8')
  const cfg = readFileSync('nuxt.config.ts', 'utf8')
  it('render with fonts that include Turkish glyphs (latin-ext)', () => {
    expect(tpl).toMatch(/font-family:\s*'?Outfit/)
    expect(cfg).toMatch(/fontSubsets:\s*\[[^\]]*'latin-ext'/)
  })
  it('use the red brand, not the rejected teal', () => {
    expect(tpl).not.toMatch(/#042f2e|#5eead4|#0f766e|#14b8a6/i)
    expect(tpl).toMatch(/#ff3131/i)
  })
  it('are generated PNGs on blog and product pages too', () => {
    for (const r of ['/blog/antalya-web-sitesi-yaptirmak', '/urunler/proxy-chain']) {
      expect(readPage(r).querySelector('meta[property="og:image"]')?.getAttribute('content'), r).toMatch(/^https:\/\/yuda\.dev\/_og\/.+\.png$/)
    }
  })
})

describe('security.txt (RFC 9116)', () => {
  it('publishes a contact and a future expiry date', () => {
    const t = readFile('.well-known/security.txt')
    expect(t).toMatch(/^Contact: mailto:contact@yuda\.dev$/m)
    expect(t).toMatch(/^Canonical: https:\/\/yuda\.dev\/\.well-known\/security\.txt$/m)
    const expires = t.match(/^Expires: (.+)$/m)?.[1]
    expect(expires).toBeTruthy()
    const ms = new Date(expires!).getTime() - Date.now()
    expect(ms, 'Expires must be in the future').toBeGreaterThan(30 * 24 * 3600 * 1000)
    expect(ms, 'RFC 9116: keep Expires within a year').toBeLessThan(366 * 24 * 3600 * 1000)
  })
})

describe('robots.txt and sitemap', () => {
  const robots = readFile('robots.txt')
  it('points to the sitemap', () => {
    expect(robots).toContain('Sitemap: https://yuda.dev/sitemap.xml')
  })
  it('allows AI search bots', () => {
    expect(robots).toMatch(/User-agent: OAI-SearchBot[\s\S]*?Allow: \//)
    expect(robots).toMatch(/User-agent: PerplexityBot[\s\S]*?Allow: \//)
  })
  it('sitemap has no XSLT stylesheet and leaves out noindex pages', () => {
    const sm = readFile('sitemap.xml')
    expect(sm).not.toContain('<?xml-stylesheet')
    expect(sm).not.toContain('/iletisim/tesekkurler/')
    expect(sm).toContain('/iletisim/')
  })
  it('sitemap lists the home page', () => {
    expect(readFile('sitemap.xml')).toContain('<loc>https://yuda.dev/</loc>')
  })
})
