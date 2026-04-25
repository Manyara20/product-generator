"use client";

import { useRef } from "react";
import Image from "next/image";
import { CustomStoreData } from "@/app/types";

interface Props {
  data: CustomStoreData;
  onChange: (data: Partial<CustomStoreData>) => void;
}

const PRESET_COLORS = [
  "#d022b8", "#2596be", "#a01b88", "#7c3aed",
  "#0ea5e9", "#22c55e", "#f97316", "#ef4444",
  "#f59e0b", "#1e293b",
];

const CATEGORIES = ["Kids", "Laptops & iPhones", "Fashion", "Electronics", "Food & Drinks","Beauty","Automotive","Jewelry","Furniture", "Other"];

export default function CustomStoreForm({ data, onChange }: Props) {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const p = data.primaryColor || "#d022b8";

  function handleLogoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    onChange({ logoFile: file, logoUrl: URL.createObjectURL(file) });
  }

  return (
    <div className="space-y-5 pb-5 border-b border-gray-100 mb-5">
      <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Store Settings</h3>

      {/* Store name */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">Store Name</label>
        <input
          type="text"
          value={data.storeName}
          onChange={(e) => onChange({ storeName: e.target.value })}
          placeholder="e.g. My Boutique"
          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none transition-all"
          onFocus={(e) => { e.currentTarget.style.borderColor = p; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
        />
      </div>

      {/* Category */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">Category</label>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => onChange({ category: cat })}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border-2 transition-all"
              style={
                data.category === cat
                  ? { borderColor: p, background: `${p}18`, color: p }
                  : { borderColor: "#e5e7eb", color: "#6b7280" }
              }
            >
              {cat}
            </button>
          ))}
        </div>
        {data.category === "Other" && (
          <input
            type="text"
            placeholder="Custom category…"
            className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none transition-all mt-2"
            onFocus={(e) => { e.currentTarget.style.borderColor = p; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
            onChange={(e) => onChange({ category: e.target.value })}
          />
        )}
      </div>

      {/* Tagline */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">
          Tagline <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={data.tagline}
          onChange={(e) => onChange({ tagline: e.target.value })}
          placeholder="e.g. Quality you can trust."
          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none transition-all"
          onFocus={(e) => { e.currentTarget.style.borderColor = p; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
        />
      </div>

      {/* Primary color */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">Primary Color</label>
        <div className="flex items-center gap-3">
          {/* Color picker input */}
          <label className="relative cursor-pointer">
            <div
              className="w-10 h-10 rounded-lg border-2 border-white shadow-md ring-2 ring-gray-200"
              style={{ background: p }}
            />
            <input
              type="color"
              value={p}
              onChange={(e) => onChange({ primaryColor: e.target.value })}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
            />
          </label>
          {/* Presets */}
          <div className="flex flex-wrap gap-2">
            {PRESET_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => onChange({ primaryColor: color })}
                className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
                style={{
                  background: color,
                  borderColor: data.primaryColor === color ? "#ffffff" : color,
                  boxShadow: data.primaryColor === color ? `0 0 0 2px ${color}` : "none",
                }}
                title={color}
              />
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-400">Click the square to pick any color, or choose a preset.</p>
      </div>

      {/* Logo upload */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">
          Store Logo <span className="text-gray-400 font-normal">(defaults to logo.png)</span>
        </label>
        <div
          className="relative rounded-xl border-2 border-dashed cursor-pointer transition-all overflow-hidden group"
          style={{ borderColor: data.logoUrl ? p : "#d1d5db" }}
          onClick={() => logoInputRef.current?.click()}
        >
          {data.logoUrl ? (
            <div className="relative w-full h-28 flex items-center justify-center bg-gray-50">
              <Image
                src={data.logoUrl}
                alt="Store logo"
                fill
                className="object-contain p-4"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-xs font-medium">Click to change</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-6 gap-1.5">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: `${p}20` }}
              >
                <svg className="w-5 h-5" style={{ color: p }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-xs text-gray-500">Upload custom logo</p>
              <p className="text-xs text-gray-400">PNG, JPG, SVG · Using logo.png if skipped</p>
            </div>
          )}
        </div>
        <input
          ref={logoInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleLogoChange}
        />
        {data.logoUrl && (
          <button
            type="button"
            className="text-xs text-gray-400 hover:text-red-400 transition-colors"
            onClick={() => onChange({ logoFile: null, logoUrl: null })}
          >
            Remove logo (use default)
          </button>
        )}
      </div>
    </div>
  );
}
