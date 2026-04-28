"use client";

import { useState, useCallback } from "react";
import { ProductData, CustomStoreData } from "@/app/types";
import { storeConfigs, buildCustomConfig } from "@/app/lib/storeConfigs";
import ProductForm from "@/app/components/ProductForm";
import PosterPreview from "@/app/components/PosterPreview";
import CustomStoreForm from "@/app/components/CustomStoreForm";
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5999716102520219"
     crossOrigin="anonymous"></script>

const defaultProduct: ProductData = {
  name: "",
  price: "",
  currency: "KSh",
  description: "",
  imageFile: null,
  imageUrl: null,
  store: "cabello",
  discount: "",
  badge: "",
};

const defaultCustomStore: CustomStoreData = {
  storeName: "",
  category: "Kids",
  primaryColor: "#d022b8",
  tagline: "",
  logoFile: null,
  logoUrl: null,
};

export default function Home() {
  const [product, setProduct] = useState<ProductData>(defaultProduct);
  const [customStore, setCustomStore] = useState<CustomStoreData>(defaultCustomStore);
  const [isCustomMode, setIsCustomMode] = useState(false);
  const [prevStore, setPrevStore] = useState<"cabello" | "protouch">("cabello");
  const [triggerGenerate, setTriggerGenerate] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const config = isCustomMode
    ? buildCustomConfig(customStore)
    : storeConfigs[product.store];

  const isCabello = !isCustomMode && product.store === "cabello";
  const accent = config.primaryColor;

  const handleChange = useCallback((data: Partial<ProductData>) => {
    setProduct((prev) => ({ ...prev, ...data }));
  }, []);

  const handleCustomChange = useCallback((data: Partial<CustomStoreData>) => {
    setCustomStore((prev) => ({ ...prev, ...data }));
  }, []);

  function handleGenerate() {
    setIsGenerating(true);
    setTriggerGenerate((n) => n + 1);
  }

  function handleGenerateComplete() {
    setIsGenerating(false);
  }

  function enterCustomMode() {
    if (!isCustomMode) {
      setPrevStore(product.store as "cabello" | "protouch");
      setProduct((prev) => ({ ...prev, store: "custom" }));
      setIsCustomMode(true);
    }
  }

  function exitCustomMode() {
    setProduct((prev) => ({ ...prev, store: prevStore }));
    setIsCustomMode(false);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header
        className="border-b"
        style={{
          background: isCustomMode
            ? `linear-gradient(135deg, #0a0820 0%, #110d2a 60%, #07091a 100%)`
            : isCabello
            ? "linear-gradient(135deg, #0a0820 0%, #110d2a 60%, #07091a 100%)"
            : "linear-gradient(135deg, #0a0f1e 0%, #1e3a5f 100%)",
          borderColor: isCustomMode ? `${accent}40` : isCabello ? "#d022b840" : "#1e3a5f",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          {/* Title */}
          <div>
            <h1 className="text-2xl font-black tracking-tight text-white">
              {isCustomMode ? (
                <>
                  <span
                    style={{
                      background: `linear-gradient(90deg, ${accent}, ${accent}99)`,
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    {customStore.storeName || "Custom"}
                  </span>{" "}
                  <span className="text-white">Poster Studio</span>
                </>
              ) : isCabello ? (
                <>
                  <span
                    style={{
                      background: "linear-gradient(90deg, #2596be, #d022b8)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                    }}
                  >
                    Cabello
                  </span>{" "}
                  <span className="text-white">Poster Studio</span>
                </>
              ) : (
                <>
                  <span style={{ color: "#2596be" }}>Pro</span>
                  <span className="text-white">touch</span>
                  <span className="text-white"> Poster Studio</span>
                </>
              )}
            </h1>
            <p
              className="text-sm mt-0.5"
              style={{
                color: isCustomMode
                  ? `${accent}bb`
                  : isCabello
                  ? "rgba(208,34,184,0.75)"
                  : "rgba(148,209,235,0.7)",
              }}
            >
              {isCustomMode
                ? `Create beautiful posters for ${customStore.storeName || "your store"}`
                : isCabello
                ? "Create beautiful posters for your baby store"
                : "Generate sleek tech product posters"}
            </p>
          </div>

          {/* Right: category badge + Custom button */}
          <div className="flex items-center gap-3">
            {/* Category badge — hidden in custom mode */}
            {!isCustomMode && (
              isCabello ? (
                <div
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold"
                  style={{
                    background: "linear-gradient(135deg, rgba(37,150,190,0.15), rgba(208,34,184,0.15))",
                    border: "1.5px solid #d022b8",
                  }}
                >
                  <span style={{ fontSize: "15px" }}>✦</span>
                  <span
                    style={{
                      background: "linear-gradient(90deg, #2596be, #d022b8)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      fontStyle: "italic",
                      fontFamily: "Georgia, serif",
                      fontSize: "13px",
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                    }}
                  >
                    Baby &amp; Kids
                  </span>
                  <span style={{ fontSize: "15px", color: "#d022b8" }}>✦</span>
                </div>
              ) : (
                <div
                  className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold"
                  style={{
                    background: "rgba(37,150,190,0.15)",
                    color: "#2596be",
                    border: "1px solid #2596be30",
                  }}
                >
                  <span>💻</span>
                  <span>Laptops &amp; iPhones</span>
                </div>
              )
            )}

            {/* Custom mode toggle button */}
            {isCustomMode ? (
              <button
                onClick={exitCustomMode}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold border transition-all"
                style={{
                  background: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(255,255,255,0.2)",
                  color: "#ffffff",
                }}
              >
                ← Back to Stores
              </button>
            ) : (
              <button
                onClick={enterCustomMode}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all"
                style={{
                  background: "linear-gradient(135deg, rgba(208,34,184,0.2), rgba(37,150,190,0.2))",
                  border: "1.5px solid rgba(208,34,184,0.5)",
                  color: "#ffffff",
                }}
              >
                <span style={{ fontSize: "13px" }}>✦</span>
                Custom Poster
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 mb-5">
                {isCustomMode ? "Custom Store & Product" : "Product Details"}
              </h2>

              {/* Custom store config — only in custom mode */}
              {isCustomMode && (
                <CustomStoreForm data={customStore} onChange={handleCustomChange} />
              )}

              <ProductForm
                product={product}
                config={config}
                onChange={handleChange}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                showStoreSelector={!isCustomMode}
              />
            </div>
          </div>

          {/* Right: Preview */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
              <PosterPreview
                product={product}
                config={config}
                triggerGenerate={triggerGenerate}
                onGenerateComplete={handleGenerateComplete}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
