"use client";

import { StoreTheme } from "@/app/types";
import { storeConfigs } from "@/app/lib/storeConfigs";

interface Props {
  selected: StoreTheme;
  onChange: (theme: StoreTheme) => void;
}

export default function StoreSelector({ selected, onChange }: Props) {
  const stores = Object.values(storeConfigs);

  return (
    <div className="space-y-2">
      <label className="block text-sm font-semibold text-gray-700">Select Store</label>
      <div className="grid grid-cols-2 gap-3">
        {stores.map((store) => {
          const isCabello = store.id === "cabello";
          const isSelected = selected === store.id;
          return (
            <button
              key={store.id}
              type="button"
              onClick={() => onChange(store.id)}
              className={`relative p-4 rounded-xl border-2 transition-all duration-200 text-left overflow-hidden ${
                isSelected
                  ? isCabello
                    ? "border-orange-400 shadow-lg shadow-orange-100"
                    : "border-[#2596be] shadow-lg shadow-blue-100"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              {/* Background accent */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  background: isCabello
                    ? "linear-gradient(135deg, #f97316, #fbbf24)"
                    : "linear-gradient(135deg, #2596be, #0ea5e9)",
                }}
              />
              <div className="relative">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-lg">{isCabello ? "🧸" : "💻"}</span>
                  <span
                    className="font-bold text-sm"
                    style={{ color: isCabello ? "#c2410c" : "#2596be" }}
                  >
                    {isCabello ? "CABELLO" : "PROTOUCH"}
                  </span>
                  {isSelected && (
                    <span
                      className="ml-auto w-4 h-4 rounded-full flex items-center justify-center"
                      style={{
                        background: isCabello ? "#f97316" : "#2596be",
                      }}
                    >
                      <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500">{store.tagline}</p>
                <p className="text-xs text-gray-400 mt-0.5">{store.category}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
