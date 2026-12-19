"use client";

import React from "react";

interface BrandLogoProps {
  variant?: "dark" | "light";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "dark",
  showSubtitle = true,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Minimal bespoke geometric tooth & smile arc emblem */}
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-colors ${
          isLight
            ? "border-gold-champagne/40 bg-white/10"
            : "border-gold-champagne/40 bg-teal-deep"
        }`}
        aria-hidden="true"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M16 4.5C12.2 4.5 9.8 6.4 8.2 8.1C6.8 9.6 6.2 12.1 7.1 15.6C7.9 18.8 9.1 23.8 10.6 26.2C11.4 27.4 12.8 27.2 13.4 25.8L15 21.8C15.4 20.9 16.6 20.9 17 21.8L18.6 25.8C19.2 27.2 20.6 27.4 21.4 26.2C22.9 23.8 24.1 18.8 24.9 15.6C25.8 12.1 25.2 9.6 23.8 8.1C22.2 6.4 19.8 4.5 16 4.5Z"
            stroke="#FAFAF7"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.8 12.8C13.1 14.3 14.5 14.9 16 14.9C17.5 14.9 18.9 14.3 20.2 12.8"
            stroke="#C5A46D"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </span>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif text-[22px] tracking-[0.01em] ${
            isLight ? "text-warmwhite" : "text-teal-deep"
          }`}
        >
          Dent O Care
        </span>
        {showSubtitle && (
          <span
            className={`mt-1 font-nav text-[10px] font-medium uppercase tracking-[0.18em] ${
              isLight ? "text-gold-light" : "text-gold-dark"
            }`}
          >
            Dr. Pallavi Chaudhary
          </span>
        )}
      </div>
    </div>
  );
}
