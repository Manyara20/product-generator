import { StoreConfig, CustomStoreData } from "@/app/types";

export const storeConfigs: Record<string, StoreConfig> = {
  cabello: {
    id: "cabello",
    name: "Cabello Kids",
    tagline: "Soft. Safe. Beautiful.",
    primaryColor: "#d022b8",
    secondaryColor: "#a01b88",
    accentColor: "#2596be",
    bgGradient: ["#0e0a20", "#080e1c"],
    badgeColor: "#d022b8",
    fontStyle: "playful",
    category: "Kids",
    watermark: "/cabello.jpg",
  },
  protouch: {
    id: "protouch",
    name: "Protouch",
    tagline: "Tech That Moves You.",
    primaryColor: "#2596be",
    secondaryColor: "#e0f2fe",
    accentColor: "#0ea5e9",
    bgGradient: ["#0f172a", "#1e3a5f"],
    badgeColor: "#2596be",
    fontStyle: "modern",
    category: "Laptops & iPhones",
    watermark: null,
  },
};

export function buildCustomConfig(data: CustomStoreData): StoreConfig {
  const primary = data.primaryColor || "#d022b8";
  return {
    id: "custom",
    name: data.storeName || "My Store",
    tagline: data.tagline || "Quality. Style. Value.",
    primaryColor: primary,
    secondaryColor: primary,
    accentColor: primary,
    bgGradient: ["#ffffff", "#f8f8ff"],
    badgeColor: primary,
    fontStyle: "playful",
    category: data.category || "Products",
    watermark: null,
    logoUrl: data.logoUrl ?? "/logo.png",
  };
}
