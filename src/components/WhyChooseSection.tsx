"use client";

import React from "react";
import Image from "next/image";
import {
  ClipboardCheck,
  HeartHandshake,
  ShieldCheck,
  Smile,
  Sparkles,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { WHY_CHOOSE_PILLARS } from "@/data/clinic";

const ICON_MAP = {
  HeartHandshake,
  ClipboardCheck,
  Sparkles,
  Smile,
  ShieldCheck,
} as const;

interface WhyChooseSectionProps {
  image: string;
}

export function WhyChooseSection({ image }: WhyChooseSectionProps) {
  return (
    <section className="relative overflow-hidden bg-softmint py-20 sm:py-28 lg:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-[400px] w-[400px] rounded-full bg-beige/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left heading & minimal pillars */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="mb-3 flex items-center gap-3 font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                <span className="h-px w-8 bg-gold-champagne" />
                Why Choose Dent O Care
              </p>

              <h2 className="text-balance font-serif text-3xl leading-[1.15] text-teal-deep sm:text-5xl">
                Gentle Principles Behind Every{" "}
                <span className="italic text-gold-dark">Visit.</span>
              </h2>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-charcoal/80">
                Our clinic focuses on the fundamentals that help patients feel
                truly cared for — calm attention, clear guidance and consistent
                dedication to everyday oral health.
              </p>
            </Reveal>

            <div className="mt-9 space-y-4">
              {WHY_CHOOSE_PILLARS.map((pillar, index) => {
                const Icon = ICON_MAP[pillar.icon];
                return (
                  <Reveal key={pillar.title} delay={0.07 * index} yOffset={16}>
                    <div className="group flex items-start gap-4 rounded-2xl border border-teal-deep/10 bg-warmwhite/90 p-5 shadow-soft transition-all duration-300 hover:border-gold-champagne/60 hover:bg-white">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-teal-deep text-gold-light transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" strokeWidth={1.7} />
                      </span>
                      <div>
                        <h3 className="font-serif text-[20px] leading-snug text-teal-deep">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-charcoal/80">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right tall visual */}
          <Reveal delay={0.15} className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-[2rem] border border-gold-champagne/50 sm:block"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] bg-beige shadow-elevated">
                <Image
                  src={image}
                  alt="Calm oral hygiene essentials and serene dental clinic aesthetic"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
