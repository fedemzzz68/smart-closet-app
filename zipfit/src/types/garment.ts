export type GarmentCategory = 'top' | 'bottom' | 'outer' | 'shoes' | 'accessory'

export interface Garment {
  id?: string
  ownerUid: string
  name: string
  category: GarmentCategory
  colorHex: string
  season?: 'all' | 'spring' | 'summer' | 'autumn' | 'winter'
  material?: string
  brand?: string
  occasions?: string[]
  imageURL?: string
  lastWornAt?: any
  wearsCount?: number
  createdAt?: any
}