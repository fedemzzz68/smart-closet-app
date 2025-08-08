export type GarmentCategory = "top" | "bottom" | "outer" | "shoes" | "accessory";
export type Season = "spring" | "summer" | "autumn" | "winter" | "all";
export type Occasion = "casual" | "work" | "formal" | "sport" | "party" | "beach";

export interface Garment {
  id: string;
  ownerUid: string;
  name: string;
  category: GarmentCategory;
  colorHex: string;
  season: Season[];
  material?: string;
  brand?: string;
  occasions: Occasion[];
  imageURL?: string;
  lastWornAt?: Date;
  wearsCount: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface GarmentFilters {
  category?: GarmentCategory;
  season?: Season;
  occasion?: Occasion;
  color?: string;
  searchTerm?: string;
}