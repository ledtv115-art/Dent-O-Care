"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { GALLERY_ITEMS } from "@/data/clinic";

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, closeLightbox, showPrev, showNext]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-teal-deep py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[720px] -translate-x-1/2 rounded-full bg-gold-champagne/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-3 font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
              <span className="h-px w-8 bg-gold-champagne/70" />
              Dental Care Gallery
              <span className="h-px w-8 bg-gold-champagne/70" />
            </p>
            <h2 className="text-balance font-serif text-3xl leading-[1.15] text-warmwhite sm:text-5xl">
              A Glimpse Into Calm,{" "}
              <span className="italic text-gold-light">Modern Care.</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-warmwhite/80 sm:text-base">
              Representative dental photography reflecting the welcoming,
              hygienic atmosphere envisioned at Dent O Care.
            </p>
          </Reveal>
        </div>

        {/* Curated editorial bento grid */}
        <div className="grid auto-rows-[240px] grid-cols-1 gap-5 sm:grid-cols-2 lg:auto-rows-[260px] lg:grid-cols-12">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClasses =
              idx === 0
                ? "sm:col-span-2 lg:col-span-7 lg:row-span-1"
                : idx === 1
                ? "lg:col-span-5 lg:row-span-2"
                : idx === 2
                ? "lg:col-span-3 lg:row-span-1"
                : idx === 3
                ? "lg:col-span-4 lg:row-span-1"
                : "sm:col-span-2 lg:col-span-12 lg:h-[300px]";

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                aria-label={`View ${item.caption} in full screen`}
                className={`group relative overflow-hidden rounded-3xl bg-teal-dark text-left shadow-elevated focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne ${spanClasses}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={
                    idx === 0 || idx === 4
                      ? "(max-width: 1024px) 100vw, 75vw"
                      : "(max-width: 1024px) 50vw, 38vw"
                  }
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle editorial gradient overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B3533]/85 via-[#0B3533]/20 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90"
                />

                <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 text-warmwhite opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-5 bottom-5 flex flex-col">
                  <span className="font-nav text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                    {item.category}
                  </span>
                  <span className="mt-1 font-serif text-xl text-warmwhite sm:text-2xl">
                    {item.caption}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#082423]/95 p-4 backdrop-blur-lg sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery viewer"
              className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-warmwhite transition-colors hover:bg-gold-champagne hover:text-teal-dark"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-warmwhite transition-colors hover:bg-gold-champagne hover:text-teal-dark sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-warmwhite transition-colors hover:bg-gold-champagne hover:text-teal-dark sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-4xl flex-col items-center"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-white/15 bg-teal-dark shadow-2xl">
                <Image
                  src={activeItem.src}
                  alt={activeItem.alt}
                  fill
                  sizes="90vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 text-center text-warmwhite">
                <p className="font-nav text-[11px] uppercase tracking-[0.2em] text-gold-light">
                  {activeItem.category} &middot; {activeIndex + 1} /{" "}
                  {GALLERY_ITEMS.length}
                </p>
                <p className="mt-1 font-serif text-2xl">{activeItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
