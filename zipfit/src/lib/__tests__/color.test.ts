import { complementary, analogous, triadic } from '@/lib/color'
import { describe, it, expect } from 'vitest'

describe('color', () => {
  it('complementary returns two colors', () => {
    const res = complementary('#ff0000')
    expect(res.length).toBe(2)
  })
  it('analogous returns three colors', () => {
    const res = analogous('#00ff00')
    expect(res.length).toBe(3)
  })
  it('triadic returns three colors', () => {
    const res = triadic('#0000ff')
    expect(res.length).toBe(3)
  })
})