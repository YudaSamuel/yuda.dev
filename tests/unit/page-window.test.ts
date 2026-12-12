import { describe, expect, it } from 'vitest'
import { pageWindow } from '../../app/utils/blog.ts'

describe('pageWindow', () => {
  it('lists every page when there are few', () => {
    expect(pageWindow(1, 2)).toEqual([1, 2])
    expect(pageWindow(3, 5)).toEqual([1, 2, 3, 4, 5])
  })
  it('keeps first, last and neighbours, with null for gaps', () => {
    expect(pageWindow(1, 12)).toEqual([1, 2, null, 12])
    expect(pageWindow(6, 12)).toEqual([1, null, 5, 6, 7, null, 12])
    expect(pageWindow(12, 12)).toEqual([1, null, 11, 12])
  })
  it('shows the page itself instead of a gap that hides only one page', () => {
    expect(pageWindow(4, 12)).toEqual([1, 2, 3, 4, 5, null, 12])
  })
})
