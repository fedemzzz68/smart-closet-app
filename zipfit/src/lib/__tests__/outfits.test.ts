import { generateOutfitsLocally } from '@/lib/outfits'
import { describe, it, expect } from 'vitest'

const baseGarments = [
  { id: 't1', ownerUid: 'u', name: 'Tee', category: 'top', colorHex: '#ffffff' },
  { id: 'b1', ownerUid: 'u', name: 'Jeans', category: 'bottom', colorHex: '#0000ff' },
  { id: 's1', ownerUid: 'u', name: 'Sneakers', category: 'shoes', colorHex: '#000000' },
]

describe('outfits', () => {
  it('generates at least one proposal', () => {
    const res = generateOutfitsLocally(baseGarments as any, { tempC: 20, precipitation: 0, wind: 1, event: 'daily' })
    expect(res.length).toBeGreaterThan(0)
  })
})