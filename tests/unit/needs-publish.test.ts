import { describe, expect, it } from 'vitest'
import { duePosts, missingFrom } from '../../scripts/needs-publish.mjs'

const post = (slug: string, date: string, draft = false) =>
  ({ slug, raw: `---\ntitle: "x"\ndate: "${date}"\n${draft ? 'draft: true\n' : ''}---\n\nmetin` })
const noon = new Date('2027-01-02T09:00:00Z')

describe('duePosts', () => {
  it('lists posts whose Istanbul day has come, without drafts', () => {
    const posts = [post('eski', '2026-12-30'), post('bugun', '2027-01-02'), post('yarin', '2027-01-03'), post('taslak', '2026-01-01', true)]
    expect(duePosts(posts, noon)).toEqual(['eski', 'bugun'])
  })
  it('counts the new day from midnight in Istanbul, not in UTC', () => {
    expect(duePosts([post('yarin', '2027-01-03')], new Date('2027-01-02T21:17:00Z'))).toEqual(['yarin'])
  })
})

describe('missingFrom', () => {
  const sitemap = '<loc>https://yuda.dev/blog/eski/</loc>'
  it('names the due posts that are not live yet', () => {
    expect(missingFrom(['eski', 'bugun'], sitemap)).toEqual(['bugun'])
  })
  it('is empty once everything is live, so the run can stop', () => {
    expect(missingFrom(['eski'], sitemap)).toEqual([])
  })
  it('does not confuse a slug with a longer one', () => {
    expect(missingFrom(['iptv'], '<loc>https://yuda.dev/blog/iptv-nedir/</loc>')).toEqual(['iptv'])
  })
})
