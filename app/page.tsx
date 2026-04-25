"use client";

import { useState, useCallback } from "react";
import { ProductData } from "@/app/types";
import ProductForm from "@/app/components/ProductForm";
import PosterPreview from "@/app/components/PosterPreview";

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

export default function Home() {
  const [product, setProduct] = useState<ProductData>(defaultProduct);
  const [triggerGenerate, setTriggerGenerate] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleChange = useCallback((data: Partial<ProductData>) => {
    setProduct((prev) => ({ ...prev, ...data }));
  }, []);

  function handleGenerate() {
    setIsGenerating(true);
    setTriggerGenerate((n) => n + 1);
  }

  function handleGenerateComplete() {
    setIsGenerating(false);
  }

  const isCabello = product.store === "cabello";

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header
        className="border-b"
        style={{
          background: isCabello
            ? "linear-gradient(135deg, #0a0820 0%, #110d2a 60%, #07091a 100%)"
            : "linear-gradient(135deg, #0a0f1e 0%, #1e3a5f 100%)",
          borderColor: isCabello ? "#d022b840" : "#1e3a5f",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <h1
              className="text-2xl font-black tracking-tight"
              style={{ color: "#ffffff" }}
            >
              {isCabello ? (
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
                  <span style={{ color: "#ffffff" }}>Poster Studio</span>
                </>
              ) : (
                <>
                  <span style={{ color: "#2596be" }}>Pro</span>
                  <span className="text-white">touch</span> Poster Studio
                </>
              )}
            </h1>
            <p
              className="text-sm mt-0.5"
              style={{ color: isCabello ? "rgba(208,34,184,0.75)" : "rgba(148,209,235,0.7)" }}
            >
              {isCabello
                ? "Create beautiful posters for your baby store"
                : "Generate sleek tech product posters"}
            </p>
          </div>

          {/* Baby & Kids badge — stylish kids style */}
          {isCabello ? (
            <div
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold"
              style={{
                background: "linear-gradient(135deg, rgba(37,150,190,0.15), rgba(208,34,184,0.15))",
                border: "1.5px solid #d022b8",
                color: "transparent",
                backgroundClip: "unset",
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
          )}
        </div>
      </header>

      {/* Main layout */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
              <h2 className="text-base font-bold text-gray-800 mb-5">Product Details</h2>
              <ProductForm
                product={product}
                onChange={handleChange}
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
              />
            </div>
          </div>

          {/* Right: Preview */}
          <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-6">
              <PosterPreview
                product={product}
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
