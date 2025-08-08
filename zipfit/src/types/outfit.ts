export interface OutfitDocument {
  id?: string
  ownerUid: string
  items: string[]
  weather: { temp: number; rain: number; wind: number }
  score: number
  explanation: string
  createdAt?: any
}

export interface OutfitProposal {
  items: string[]
  rationale: string
  colorTheory: string
  score: number
}