export interface StylePreferences {
  palette: string[]; // Preferred colors in hex
  dressCode: "casual" | "business-casual" | "formal" | "mixed";
  tempMin: number; // Minimum comfortable temperature
  tempMax: number; // Maximum comfortable temperature
  avoidColors?: string[]; // Colors to avoid
  preferredBrands?: string[];
  sustainabilityFocus?: boolean;
}

export interface User {
  uid: string;
  name: string;
  email: string;
  stylePrefs: StylePreferences;
  location?: {
    lat: number;
    lon: number;
    city: string;
  };
  onboardingCompleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}