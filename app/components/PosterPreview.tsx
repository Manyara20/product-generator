"use client";

import { useEffect, useRef, useState } from "react";
import { ProductData, StoreConfig } from "@/app/types";
import { generatePoster } from "@/app/lib/posterGenerator";

interface Props {
  product: ProductData;
  config: StoreConfig;
  triggerGenerate: number;
  onGenerateComplete: () => void;
}

export default function PosterPreview({ product, config, triggerGenerate, onGenerateComplete }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hasGenerated, setHasGenerated] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const isCabello = config.id === "cabello";
  const isCustom = config.id === "custom";
  const accent = (isCabello || isCustom) ? config.primaryColor : "#2596be";

  useEffect(() => {
    if (triggerGenerate === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    setIsGenerating(true);
    generatePoster(canvas, product, config)
      .then(() => {
        setHasGenerated(true);
        setIsGenerating(false);
        onGenerateComplete();
      })
      .catch(() => {
        setIsGenerating(false);
        onGenerateComplete();
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [triggerGenerate]);

  function handleDownload() {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    const name = (product.name || "product").toLowerCase().replace(/\s+/g, "-");
    link.download = `${product.store}-${name}-poster.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-gray-800">Poster Preview</h2>
        {hasGenerated && (
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-white text-sm font-semibold transition-all"
            style={{
              background: isCustom
                ? `linear-gradient(135deg, ${accent}, ${accent}bb)`
                : isCabello
                ? "linear-gradient(135deg, #2596be, #d022b8)"
                : "linear-gradient(135deg, #2596be, #0ea5e9)",
              boxShadow: `0 2px 12px ${accent}40`,
            }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Download PNG
          </button>
        )}
      </div>

      <div
        className="relative rounded-2xl overflow-hidden border"
        style={{ borderColor: hasGenerated ? `${accent}40` : "#e5e7eb" }}
      >
        {/* Placeholder when not yet generated */}
        {!hasGenerated && !isGenerating && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center z-10"
            style={{
              background:
                isCabello || isCustom
                  ? `linear-gradient(135deg, ${accent}15, ${accent}30)`
                  : "linear-gradient(135deg, #0f172a, #1e3a5f)",
            }}
          >
            <div
              className="w-20 h-20 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: `${accent}20` }}
            >
              <svg
                className="w-10 h-10"
                style={{ color: accent }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <p className="font-bold text-base" style={{ color: accent }}>
              Your poster appears here
            </p>
            <p
              className="text-sm mt-1"
              style={{ color: isCabello || isCustom ? "#6b7280" : "rgba(148,209,235,0.7)" }}
            >
              Fill in the form and click Generate
            </p>
          </div>
        )}

        {/* Spinner overlay while generating */}
        {isGenerating && (
          <div className="absolute inset-0 flex items-center justify-center z-20 bg-white/50 backdrop-blur-sm">
            <div
              className="w-12 h-12 rounded-full border-4 border-t-transparent animate-spin"
              style={{ borderColor: `${accent}40`, borderTopColor: accent }}
            />
          </div>
        )}

        <canvas
          ref={canvasRef}
          className="w-full h-auto block"
          style={{ display: hasGenerated ? "block" : "none" }}
        />

        {/* Placeholder canvas size */}
        {!hasGenerated && (
          <div className="w-full" style={{ paddingBottom: "133.33%" }} />
        )}
      </div>

      {hasGenerated && (
        <p className="text-xs text-center text-gray-400">
          900 × 1200 px · PNG · Ready to share
        </p>
      )}
    </div>
  );
}
