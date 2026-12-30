import { describe, expect, it } from 'vitest'
import { fileExists, nodesOfType, readFile, readPage } from './helpers'

const ROUTES = ['/referanslar', '/hakkimizda', '/iletisim', '/sartlar', '/gizlilik']

describe('company and legal pages', () => {
  const pages = ROUTES.map((r) => [r, readPage(r)] as const)
  it('each has one h1, its own title and the right canonical', () => {
    const titles = new Set<string>()
    for (const [r, p] of pages) {
      expect(p.querySelectorAll('h1'), r).toHaveLength(1)
      titles.add(p.querySelector('title')!.text)
      expect(p.querySelector('link[rel="canonical"]')!.getAttribute('href'), r).toBe(`https://yuda.dev${r}/`)
    }
    expect(titles.size).toBe(ROUTES.length)
  })
})

describe('/sartlar', () => {
  it('carries the original terms', () => {
    const t = readPage('/sartlar').text
    expect(t).toContain('31 Ocak 2026')
    expect(t).toContain('9. İletişim')
  })
})

describe('/referanslar', () => {
  const page = readPage('/referanslar')
  it('links both bug bounty proofs', () => {
    expect(page.querySelector('a[href="https://www.philips.com/a-w/security/coordinated-vulnerability-disclosure/hall-of-honors.html"]')).not.toBeNull()
    expect(page.querySelector('a[href="https://www.youtube.com/watch?v=ikSVujJ8fp0"]')).not.toBeNull()
  })
  it('hotlinks no external images', () => {
    expect(page.querySelectorAll('img[src^="http"]')).toHaveLength(0)
  })
  it('hides the projects block while there are none', () => {
    expect(page.querySelector('#projeler')).toBeNull()
  })
})

describe('/iletisim', () => {
  const page = readPage('/iletisim')
  it('emits ContactPage and the business', () => {
    expect(nodesOfType(page, 'ContactPage').length + nodesOfType(page, 'WebPage').filter((n) => [].concat(n['@type']).includes('ContactPage')).length).toBeGreaterThan(0)
    expect(nodesOfType(page, 'ProfessionalService')).toHaveLength(1)
  })
  it('lists the email without a service-area card', () => {
    expect(page.text).not.toContain('Hizmet bölgesi')
    expect(page.querySelector('main a[href="mailto:contact@yuda.dev"]')).not.toBeNull()
  })
})

describe('/iletisim quote form without a Web3Forms key', () => {
  const form = readPage('/iletisim').querySelector('main form')!
  it('still offers the form, sending it by email instead of a dead end', () => {
    expect(form).not.toBeNull()
    expect(form.getAttribute('action')).toMatch(/^mailto:contact@yuda\.dev\?subject=/)
    expect(form.getAttribute('enctype')).toBe('text/plain')
    expect(form.querySelector('input[name="access_key"]')).toBeNull()
    for (const n of ['ad', 'iletisim', 'mesaj', 'kvkk']) expect(form.querySelector(`[name="${n}"]`)?.hasAttribute('required'), n).toBe(true)
    expect(form.text).toContain('E-postayla teklif iste')
  })
  it('no longer says the form is unavailable', () => {
    expect(readPage('/iletisim').text).not.toContain('kullanılamıyor')
  })
})

describe('/iletisim/tesekkurler (no-JS form success)', () => {
  const page = readPage('/iletisim/tesekkurler')
  it('confirms the message without needing JS', () => {
    expect(page.querySelector('h1')!.text).toContain('Teşekkürler')
  })
  it('is not indexed', () => {
    expect(page.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain('noindex')
  })
})

describe('"Yuda ne demek?" lives in the blog, not on /hakkimizda', () => {
  const post = readPage('/blog/yuda-ne-demek')
  const about = readPage('/hakkimizda')
  it('the post answers the question in its h1 and first paragraph, citing sources', () => {
    expect(post.querySelector('h1')!.text).toContain('Yuda Ne Demek')
    const body = post.querySelector('article') ?? post
    expect(body.text).toContain('Yüda')
    expect(body.text).toContain('övgü')
    expect(body.querySelectorAll('a[href^="https://"]').length).toBeGreaterThanOrEqual(2)
  })
  it('/hakkimizda only summarises and links the post, without competing FAQ markup', () => {
    expect(about.querySelectorAll('#yuda-ne-demek a').map((a) => a.getAttribute('href'))).toContain('/blog/yuda-ne-demek/')
    expect(about.querySelectorAll('h2').some((h) => h.text.includes('Yuda ne demek'))).toBe(false)
    expect(nodesOfType(about, 'FAQPage')).toHaveLength(0)
  })
})

describe('/hakkimizda', () => {
  it('emits AboutPage', () => {
    const page = readPage('/hakkimizda')
    expect(nodesOfType(page, 'AboutPage').length + nodesOfType(page, 'WebPage').filter((n) => [].concat(n['@type']).includes('AboutPage')).length).toBeGreaterThan(0)
  })
})

describe('404 and legacy URLs', () => {
  it('ships a Turkish 404.html that links the main sections', () => {
    expect(fileExists('404.html')).toBe(true)
    const html = readFile('404.html')
    expect(html).toContain('Sayfa bulunamadı')
    for (const href of ['/hizmetler/', '/urunler/', '/blog/']) expect(html).toContain(`href="${href}"`)
  })
  it('redirects /terms.html to /sartlar', () => {
    const t = readFile('terms.html')
    expect(t).toContain('url=/sartlar/')
    expect(t).toContain('<link rel="canonical" href="https://yuda.dev/sartlar/">')
    // noindex would tell Google to drop the old URL instead of passing it on to /sartlar/.
    expect(t).not.toContain('noindex')
  })
})
