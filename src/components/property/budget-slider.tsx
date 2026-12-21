"use client";

import { useState } from "react";

const SLIDER_MIN = 0;
const SLIDER_MAX = 100_000_000;
const STEP = 500_000;

function formatMAD(value: number) {
  if (value >= SLIDER_MAX) return "100M DH+";
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(value % 1_000_000 === 0 ? 0 : 1)}M DH`;
  return `${new Intl.NumberFormat("fr-FR").format(value)} DH`;
}

export function BudgetSlider({
  defaultMinPrice,
  defaultMaxPrice,
}: {
  defaultMinPrice?: number;
  defaultMaxPrice?: number;
}) {
  const [minPrice, setMinPrice] = useState(defaultMinPrice ?? SLIDER_MIN);
  const [maxPrice, setMaxPrice] = useState(defaultMaxPrice ?? SLIDER_MAX);

  const minPercent = ((minPrice - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;
  const maxPercent = ((maxPrice - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100;
  const minOnTop = minPrice > SLIDER_MAX - STEP * 2;

  const thumbClass =
    "absolute inset-x-0 top-1/2 h-1.5 w-full -translate-y-1/2 appearance-none bg-transparent " +
    "[&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 " +
    "[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full " +
    "[&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-brass-accent [&::-webkit-slider-thumb]:bg-white " +
    "[&::-webkit-slider-thumb]:shadow [&::-webkit-slider-thumb]:cursor-pointer " +
    "[&::-moz-range-thumb]:pointer-events-auto [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 " +
    "[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-2 [&::-moz-range-thumb]:border-brass-accent " +
    "[&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:cursor-pointer pointer-events-none";

  return (
    <div className="flex flex-col justify-center gap-2 rounded-sm bg-stone-sand/60 px-3.5 py-2.5">
      <div className="flex items-center justify-between text-xs text-charcoal-soft">
        <span>Budget</span>
        <span className="font-medium text-charcoal">
          {formatMAD(minPrice)} – {formatMAD(maxPrice)}
        </span>
      </div>

      <div className="relative h-5">
        <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-border" />
        <div
          className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-espresso-deep"
          style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
        />
        <input
          type="range"
          aria-label="Prix minimum"
          min={SLIDER_MIN}
          max={SLIDER_MAX}
          step={STEP}
          value={minPrice}
          onChange={(e) => setMinPrice(Math.min(Number(e.target.value), maxPrice))}
          className={thumbClass}
          style={{ zIndex: minOnTop ? 4 : 3 }}
        />
        <input
          type="range"
          aria-label="Prix maximum"
          min={SLIDER_MIN}
          max={SLIDER_MAX}
          step={STEP}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Math.max(Number(e.target.value), minPrice))}
          className={thumbClass}
          style={{ zIndex: minOnTop ? 3 : 4 }}
        />
      </div>

      <input type="hidden" name="minPrice" value={minPrice > SLIDER_MIN ? minPrice : ""} />
      <input type="hidden" name="maxPrice" value={maxPrice < SLIDER_MAX ? maxPrice : ""} />
    </div>
  );
}
