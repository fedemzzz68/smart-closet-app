import * as functions from 'firebase-functions'
import * as admin from 'firebase-admin'
import chroma from 'chroma-js'

admin.initializeApp()
const db = admin.firestore()

function daysSince(date?: FirebaseFirestore.Timestamp | null) {
  if (!date) return Infinity
  return (Date.now() - date.toDate().getTime()) / (1000 * 60 * 60 * 24)
}

export const generateOutfit = functions.region('europe-west1').https.onCall(async (data, context) => {
  const uid = (data?.uid as string) || context.auth?.uid
  if (!uid) throw new functions.https.HttpsError('unauthenticated', 'Missing uid')

  const garmentsSnap = await db.collection('garments').where('ownerUid', '==', uid).get()
  const garments = garmentsSnap.docs.map((d) => ({ id: d.id, ...(d.data() as any) }))

  const tempC = data?.context?.tempC ?? 20
  const precipitation = data?.context?.precipitation ?? 0
  const wind = data?.context?.wind ?? 0

  const eligible = garments.filter((g) => daysSince(g.lastWornAt) >= 7)
  const tops = eligible.filter((g) => g.category === 'top')
  const bottoms = eligible.filter((g) => g.category === 'bottom')
  const outers = eligible.filter((g) => g.category === 'outer')
  const shoes = eligible.filter((g) => g.category === 'shoes')
  const accessories = eligible.filter((g) => g.category === 'accessory')

  function palette(base: string) {
    const c = chroma(base)
    const p = [
      { theory: 'complementary', colors: [c.hex(), c.set('hsl.h', (c.get('hsl.h') + 180) % 360).hex()] },
      { theory: 'analogous', colors: [c.set('hsl.h', (c.get('hsl.h') + 30) % 360).hex(), c.hex(), c.set('hsl.h', (c.get('hsl.h') + 330) % 360).hex()] },
      { theory: 'triadic', colors: [c.hex(), c.set('hsl.h', (c.get('hsl.h') + 120) % 360).hex(), c.set('hsl.h', (c.get('hsl.h') + 240) % 360).hex()] },
    ]
    return p
  }

  const proposals: any[] = []
  const combos = Math.min(3, tops.length * bottoms.length * Math.max(1, shoes.length))
  function pick<T>(arr: T[], i: number) { return arr[i % arr.length] }

  for (let i = 0; i < combos; i++) {
    const top = pick(tops, i)
    const bottom = pick(bottoms, i + 1)
    const shoe = shoes.length ? pick(shoes, i + 2) : undefined
    const outer = tempC < 16 && outers.length ? pick(outers, i + 3) : undefined
    const accessory = accessories.length ? pick(accessories, i + 4) : undefined

    const items = [top, bottom, outer, shoe, accessory].filter(Boolean)
    const base = top?.colorHex || bottom?.colorHex || '#888888'
    const palettes = palette(base)
    const pal = palettes[i % palettes.length]

    const colorScore = items.reduce((acc, g: any) => acc + (pal.colors.includes(g.colorHex) ? 1 : 0), 0)
    const variety = new Set(items.map((g: any) => g.material || g.brand)).size
    const score = 60 + colorScore * 10 + variety * 5 - (precipitation > 2 && shoe ? 5 : 0)

    proposals.push({
      items: items.map((g: any) => g.id),
      rationale: `Balanced ${pal.theory} palette with weather-aware layering`,
      colorTheory: pal.theory,
      score,
    })
  }

  // Persist proposals
  const batch = db.batch()
  proposals.forEach((p) => {
    const ref = db.collection('outfits').doc()
    batch.set(ref, {
      ownerUid: uid,
      items: p.items,
      weather: { temp: tempC, rain: precipitation, wind },
      score: p.score,
      explanation: p.rationale,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
    })
  })
  await batch.commit()

  return { proposals }
})

export const removeBackground = functions.region('europe-west1').https.onCall(async (data, context) => {
  // Optional: integrate remove.bg or similar
  return { imageURL: data.imageURL }
})