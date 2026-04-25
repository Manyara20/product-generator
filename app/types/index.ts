export type StoreTheme = "cabello" | "protouch";

export interface StoreConfig {
  id: StoreTheme;
  name: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  bgGradient: [string, string];
  badgeColor: string;
  fontStyle: "playful" | "modern";
  category: string;
  watermark: string | null;
}

export interface ProductData {
  name: string;
  price: string;
  currency: string;
  description: string;
  imageFile: File | null;
  imageUrl: string | null;
  store: StoreTheme;
  discount?: string;
  badge?: string;
}
