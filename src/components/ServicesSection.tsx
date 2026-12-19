"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ACTIVE_SERVICES, buildWhatsAppUrl, CLINIC } from "@/data/clinic";

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-teal-deep py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle architectural radial champagne glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[520px] w-[520px] rounded-full bg-gold-champagne/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-[420px] w-[420px] rounded-full bg-teal-light/30 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section header */}
        <div className="mx-auto mb-14 max-w-2xl text-center sm:mb-16">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-3 font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-light">
              <span className="h-px w-8 bg-gold-champagne/70" />
              Our Dental Services
              <span className="h-px w-8 bg-gold-champagne/70" />
            </p>
            <h2 className="text-balance font-serif text-3xl leading-[1.15] text-warmwhite sm:text-5xl">
              Thoughtful Care for Every{" "}
              <span className="italic text-gold-light">Smile Need.</span>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-warmwhite/80 sm:text-base">
              Explore our dental care categories below and enquire directly on
              WhatsApp. This list is modular and easy for the clinic to tailor
              to the exact treatments offered.
            </p>
          </Reveal>
        </div>

        {/* Visual-first service cards grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {ACTIVE_SERVICES.map((service, index) => {
            const whatsappHref = buildWhatsAppUrl(
              `Hello ${CLINIC.fullName}, I would like to enquire about ${service.name} and available appointment timings.`
            );

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.14 }}
                transition={{
                  duration: 0.65,
                  delay: (index % 4) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-3xl bg-warmwhite shadow-elevated transition-all duration-500 hover:-translate-y-1.5"
              >
                {/* Dominant image area */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-beige">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-teal-dark/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-80"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-warmwhite/90 px-3 py-1 font-nav text-[10px] font-semibold tracking-[0.14em] text-teal-deep backdrop-blur-sm">
                    0{index + 1}
                  </span>
                </div>

                {/* Minimal refined content area */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="font-serif text-[21px] leading-snug text-teal-deep">
                    {service.name}
                  </h3>

                  <p className="mt-2.5 flex-1 text-[13.5px] leading-relaxed text-charcoal/80">
                    {service.shortDescription}
                  </p>

                  <div className="mt-5 pt-4 border-t border-beige">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-between rounded-full border border-teal-deep/15 bg-softmint/70 px-4 py-2.5 font-nav text-xs font-semibold text-teal-deep transition-all duration-300 hover:border-gold-champagne hover:bg-gold-champagne hover:text-teal-dark"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageCircle className="h-3.5 w-3.5" />
                        Enquire on WhatsApp
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Gentle note for clinic customization */}
        <Reveal delay={0.2}>
          <p className="mt-12 text-center font-nav text-xs text-warmwhite/65">
            * Suggested treatment categories shown above. Contact{" "}
            <a
              href={CLINIC.phoneHref}
              className="underline decoration-gold-champagne/60 underline-offset-4 transition-colors hover:text-gold-light"
            >
              {CLINIC.phoneDisplay}
            </a>{" "}
            to confirm specific services available during your visit.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
