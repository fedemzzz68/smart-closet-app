import type { Garment } from '@/types/garment'
import type { OutfitProposal } from '@/types/outfit'
import { analogous, complementary, triadic } from './color'

type Context = { tempC: number; precipitation: number; wind: number; event: string; prefs?: any }

function daysSince(date?: any) {
  if (!date) return Infinity
  const d = date?.toDate ? date.toDate() : new Date(date)
  return (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24)
}

function garmentEligible(g: Garment, ctx: Context) {
  const notRecentlyWorn = daysSince(g.lastWornAt) >= 7
  const tempOk = (!g.season || g.season === 'all') || (ctx.tempC >= 8 && ctx.tempC <= 30)
  return notRecentlyWorn && tempOk
}

export function generateOutfitsLocally(garments: Garment[], ctx: Context): OutfitProposal[] {
  const eligible = garments.filter((g) => garmentEligible(g, ctx))
  const choose = (cat: Garment['category']) => eligible.filter((g) => g.category === cat)

  const tops = choose('top')
  const bottoms = choose('bottom')
  const outers = choose('outer')
  const shoes = choose('shoes')
  const accessories = choose('accessory')

  const proposals: OutfitProposal[] = []
  const combos = Math.min(3, tops.length * bottoms.length * Math.max(1, shoes.length))

  function pick<T>(arr: T[], i: number) { return arr[i % arr.length] }

  for (let i = 0; i < combos; i++) {
    const top = pick(tops, i)
    const bottom = pick(bottoms, i + 1)
    const shoe = shoes.length ? pick(shoes, i + 2) : undefined
    const outer = ctx.tempC < 16 && outers.length ? pick(outers, i + 3) : undefined
    const accessory = accessories.length ? pick(accessories, i + 4) : undefined

    const items = [top, bottom, outer, shoe, accessory].filter(Boolean) as Garment[]

    const base = top?.colorHex || bottom?.colorHex || '#888888'
    const palettes = [
      { theory: 'complementary', colors: complementary(base) },
      { theory: 'analogous', colors: analogous(base) },
      { theory: 'triadic', colors: triadic(base) },
    ]
    const palette = palettes[i % palettes.length]

    const colorScore = items.reduce((acc, g) => acc + (palette.colors.includes(g.colorHex) ? 1 : 0), 0)
    const variety = new Set(items.map((g) => g.material || g.brand)).size
    const score = 60 + colorScore * 10 + variety * 5 - (ctx.precipitation > 2 && shoe ? 5 : 0)

    proposals.push({
      items: items.map((g) => g.id!),
      rationale: `Balanced ${palette.theory} palette with weather-aware layering`,
      colorTheory: palette.theory,
      score,
    })
  }

  return proposals
}