import chroma from 'chroma-js'

export function getDominant(colorHex: string): string {
  try {
    return chroma(colorHex).hex()
  } catch {
    return '#888888'
  }
}

export function complementary(colorHex: string): string[] {
  const c = chroma(colorHex)
  return [c.hex(), c.set('hsl.h', (c.get('hsl.h') + 180) % 360).hex()]
}

export function analogous(colorHex: string): string[] {
  const c = chroma(colorHex)
  return [c.set('hsl.h', (c.get('hsl.h') + 30) % 360).hex(), c.hex(), c.set('hsl.h', (c.get('hsl.h') + 330) % 360).hex()]
}

export function triadic(colorHex: string): string[] {
  const c = chroma(colorHex)
  return [c.hex(), c.set('hsl.h', (c.get('hsl.h') + 120) % 360).hex(), c.set('hsl.h', (c.get('hsl.h') + 240) % 360).hex()]
}