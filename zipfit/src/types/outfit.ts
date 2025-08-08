export interface Weather {
  temp: number; // Celsius
  feelsLike: number;
  humidity: number;
  rain: boolean;
  wind: number; // km/h
  description: string;
  icon: string;
}

export interface OutfitItem {
  garmentId: string;
  category: string;
}

export interface Outfit {
  id: string;
  ownerUid: string;
  items: OutfitItem[];
  weather: Weather;
  score: number; // 0-100
  explanation: string;
  colorTheory?: string;
  occasion?: string;
  createdAt: Date;
  isLiked?: boolean;
  isWorn?: boolean;
}

export interface OutfitProposal {
  items: string[]; // garmentIds
  rationale: string;
  colorTheory: string;
  score: number;
}