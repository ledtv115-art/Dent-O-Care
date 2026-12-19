"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Heart, MapPin, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { CLINIC } from "@/data/clinic";

interface AboutSectionProps {
  aboutImage: string;
}

export function AboutSection({ aboutImage }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-warmwhite py-20 sm:py-28 lg:py-32"
    >
      {/* Delicate organic tint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[420px] rounded-full bg-softmint/70 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left visual showcase */}
          <Reveal className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Subtle champagne gold accent frame offset */}
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 hidden h-full w-full rounded-[2rem] border border-gold-champagne/45 sm:block"
              />

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-elevated">
                <Image
                  src={aboutImage}
                  alt={`Calm welcoming interior of ${CLINIC.fullName}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>

              {/* Floating Soft Mint brand card */}
              <div className="relative mt-5 rounded-2xl border border-beige bg-softmint/95 p-5 shadow-card backdrop-blur-md sm:absolute sm:-bottom-6 sm:-right-6 sm:mt-0 sm:max-w-[260px]">
                <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-deep text-gold-light">
                  <Heart className="h-4 w-4" />
                </div>
                <p className="font-serif text-lg leading-snug text-teal-deep">
                  Comfort-First Dentistry
                </p>
                <p className="mt-1 text-xs leading-relaxed text-charcoal/80">
                  Calm consultations tailored around everyday dental health and
                  gentle patient care.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right concise editorial text */}
          <div className="lg:col-span-6 lg:pl-6">
            <Reveal delay={0.1}>
              <p className="mb-3 flex items-center gap-3 font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                <span className="h-px w-8 bg-gold-champagne" />
                About the Clinic
              </p>

              <h2 className="text-balance font-serif text-3xl leading-[1.15] text-teal-deep sm:text-5xl">
                Welcoming Dental Care Built Around Your{" "}
                <span className="italic text-gold-dark">Comfort.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 text-base leading-[1.85] text-charcoal/85 sm:text-[17px]">
                Welcome to{" "}
                <strong className="font-semibold text-teal-deep">
                  {CLINIC.fullName}
                </strong>{" "}
                in Jamalpur, Ludhiana. We believe great dental care starts with
                listening attentively, creating a peaceful clinic atmosphere and
                helping every patient feel genuinely supported during their
                visit.
              </p>

              <p className="mt-4 text-base leading-[1.85] text-charcoal/80 sm:text-[17px]">
                Whether you are visiting for a routine checkup, oral hygiene
                guidance or a specific dental concern, our focus remains on
                thoughtful, personalised care that supports lasting dental
                health and confident smiles.
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-9 grid gap-4 border-t border-beige pt-8 sm:grid-cols-2">
                <a
                  href={CLINIC.phoneHref}
                  className="group flex items-start gap-3.5 rounded-2xl border border-beige bg-white/80 p-4 transition-all duration-300 hover:border-gold-champagne/60 hover:shadow-soft"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-softmint text-teal-deep transition-colors group-hover:bg-teal-deep group-hover:text-warmwhite">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      Direct Phone
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-teal-deep">
                      {CLINIC.phoneDisplay}
                    </p>
                  </div>
                </a>

                <a
                  href={CLINIC.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3.5 rounded-2xl border border-beige bg-white/80 p-4 transition-all duration-300 hover:border-gold-champagne/60 hover:shadow-soft"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-softmint text-teal-deep transition-colors group-hover:bg-teal-deep group-hover:text-warmwhite">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="inline-flex items-center gap-1 font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      Find Us
                      <ArrowUpRight className="h-3 w-3" />
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-teal-deep">
                      Jamalpur, Ludhiana
                    </p>
                  </div>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
