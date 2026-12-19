"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown, Calendar, MapPin, Phone } from "lucide-react";
import { CLINIC } from "@/data/clinic";

interface HeroSectionProps {
  heroImage: string;
}

export function HeroSection({ heroImage }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[660px] h-[100svh] max-h-[980px] w-full flex-col justify-between overflow-hidden bg-teal-dark"
    >
      {/* Full-bleed cinematic background photograph */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={heroImage}
          alt={`${CLINIC.fullName} modern serene dental clinic interior`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Editorial deep-teal gradient veil for crisp legibility while keeping photography luminous */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#0B3533]/90 via-[#145B58]/70 to-[#145B58]/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#0B3533]/80 via-[#0B3533]/15 to-[#0B3533]/40"
      />

      {/* Top spacer for fixed header */}
      <div className="h-24 shrink-0 sm:h-28" />

      {/* Main editorial hero content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-gold-champagne/45 bg-white/10 px-4 py-1.5 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold-champagne" />
            <span className="font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light">
              {CLINIC.brandName} &middot; Ludhiana
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mb-3 font-nav text-xs font-medium uppercase tracking-[0.2em] text-warmwhite/85 sm:text-sm"
          >
            {CLINIC.clinicName}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="text-balance font-serif text-4xl leading-[1.08] tracking-[-0.01em] text-warmwhite sm:text-6xl lg:text-[68px]"
          >
            A Beautiful Smile Begins with{" "}
            <span className="italic text-gold-light">Great Care.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base font-light leading-relaxed text-warmwhite/90 sm:text-lg"
          >
            {CLINIC.tagline} Thoughtful, calm and welcoming dental consultations
            in Jamalpur, Ludhiana.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <a
              href="#appointment"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gold-champagne px-7 py-4 font-nav text-sm font-semibold tracking-wide text-teal-dark shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <Calendar className="h-4 w-4 transition-transform group-hover:scale-110" />
              Book an Appointment
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2.5 rounded-full border border-warmwhite/45 bg-white/10 px-7 py-4 font-nav text-sm font-semibold tracking-wide text-warmwhite backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-gold-light hover:bg-white/20"
            >
              Contact Our Clinic
            </a>
          </motion.div>
        </div>
      </div>

      {/* Bottom editorial info strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 border-t border-white/15 bg-[#0B3533]/55 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10 lg:pr-48">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 text-xs text-warmwhite/90 sm:text-[13px]">
            <a
              href={CLINIC.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-gold-light"
            >
              <MapPin className="h-4 w-4 shrink-0 text-gold-champagne" />
              <span>{CLINIC.shortAddress}</span>
            </a>

            <a
              href={CLINIC.phoneHref}
              className="inline-flex items-center gap-2 font-medium transition-colors hover:text-gold-light"
            >
              <Phone className="h-4 w-4 shrink-0 text-gold-champagne" />
              <span>{CLINIC.phoneDisplay}</span>
            </a>
          </div>

          <a
            href="#about"
            className="hidden items-center gap-2 font-nav text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light/90 transition-colors hover:text-warmwhite md:inline-flex"
          >
            Scroll to explore
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
