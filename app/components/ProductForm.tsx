"use client";

import { useRef } from "react";
import { ProductData, StoreConfig, StoreTheme } from "@/app/types";
import StoreSelector from "./StoreSelector";
import Image from "next/image";

interface Props {
  product: ProductData;
  config: StoreConfig;
  onChange: (data: Partial<ProductData>) => void;
  onGenerate: () => void;
  isGenerating: boolean;
  showStoreSelector?: boolean;
}

export default function ProductForm({ product, config, onChange, onGenerate, isGenerating, showStoreSelector = true }: Props) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isCabello = config.id === "cabello";
  const isCustom = config.id === "custom";
  const accent = config.primaryColor;

  function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onChange({ imageFile: file, imageUrl: url });
  }

  function handleStoreChange(theme: StoreTheme) {
    onChange({ store: theme });
  }

  const currencies = ["KSh", "USD", "$", "€", "£", "AED", "NGN"];

  return (
    <div className="space-y-5">
      {showStoreSelector && (
        <StoreSelector selected={product.store} onChange={handleStoreChange} />
      )}

      {/* Product image upload */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">Product Image</label>
        <div
          className="relative rounded-xl border-2 border-dashed cursor-pointer transition-all duration-200 overflow-hidden group"
          style={{ borderColor: product.imageUrl ? accent : "#d1d5db" }}
          onClick={() => fileInputRef.current?.click()}
        >
          {product.imageUrl ? (
            <div className="relative w-full h-48">
              <Image
                src={product.imageUrl}
                alt="Product preview"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white text-sm font-medium">Click to change</span>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-10 gap-2">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ background: `${accent}20` }}
              >
                <svg className="w-6 h-6" style={{ color: accent }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <p className="text-sm text-gray-500">Click to upload product image</p>
              <p className="text-xs text-gray-400">PNG, JPG, WEBP supported</p>
            </div>
          )}
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />
      </div>

      {/* Product name */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">Product Name</label>
        <input
          type="text"
          value={product.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder={isCabello ? "e.g. Baby Romper Set" : isCustom ? "e.g. Product Name" : "e.g. iPhone 15 Pro Max"}
          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 transition-all"
          style={{ "--tw-ring-color": `${accent}50` } as React.CSSProperties}
          onFocus={(e) => { e.currentTarget.style.borderColor = accent; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
        />
      </div>

      {/* Price + Currency */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">Price</label>
        <div className="flex gap-2">
          <select
            value={product.currency}
            onChange={(e) => onChange({ currency: e.target.value })}
            className="px-3 py-2.5 rounded-lg border border-gray-200 text-sm bg-white focus:outline-none"
            style={{ borderColor: "#e5e7eb" }}
          >
            {currencies.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          <input
            type="text"
            value={product.price}
            onChange={(e) => onChange({ price: e.target.value })}
            placeholder="1,999"
            className="flex-1 px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none transition-all"
            onFocus={(e) => { e.currentTarget.style.borderColor = accent; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
          />
        </div>
      </div>

      {/* Discount */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">
          Discount % <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={product.discount ?? ""}
          onChange={(e) => onChange({ discount: e.target.value })}
          placeholder="e.g. 20"
          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none transition-all"
          onFocus={(e) => { e.currentTarget.style.borderColor = accent; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
        />
      </div>

      {/* Badge */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">
          Badge Label <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          value={product.badge ?? ""}
          onChange={(e) => onChange({ badge: e.target.value })}
          placeholder={isCabello ? "e.g. NEW ARRIVAL" : isCustom ? "e.g. FEATURED" : "e.g. HOT DEAL"}
          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none transition-all"
          onFocus={(e) => { e.currentTarget.style.borderColor = accent; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
        />
      </div>

      {/* Description */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-gray-700">Product Description</label>
        <textarea
          value={product.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder={
            isCabello
              ? "e.g. Super soft organic cotton romper, perfect for babies 0-3 months. Machine washable."
              : isCustom
              ? "e.g. Describe your product here…"
              : "e.g. 6.7\" Super Retina XDR display, A17 Pro chip, 48MP camera system, titanium design."
          }
          rows={4}
          className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm focus:outline-none transition-all resize-none"
          onFocus={(e) => { e.currentTarget.style.borderColor = accent; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = "#e5e7eb"; }}
        />
      </div>

      {/* Generate button */}
      <button
        onClick={onGenerate}
        disabled={isGenerating}
        className="w-full py-3.5 rounded-xl font-bold text-white text-base transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
        style={{
          background: isGenerating
            ? "#9ca3af"
            : `linear-gradient(135deg, ${accent}, ${accent}cc)`,
          boxShadow: isGenerating ? "none" : `0 4px 20px ${accent}50`,
        }}
      >
        {isGenerating ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"/>
            </svg>
            Generating...
          </span>
        ) : (
          `Generate ${config.name} Poster`
        )}
      </button>
    </div>
  );
}
