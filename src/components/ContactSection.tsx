"use client";

import React from "react";
import { MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { buildWhatsAppUrl, CLINIC } from "@/data/clinic";

export function ContactSection() {
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.fullName}, I would like directions and appointment information.`
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-beige/75 py-20 sm:py-28 lg:py-32"
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <Reveal>
            <p className="mb-3 inline-flex items-center gap-3 font-nav text-[11px] font-semibold uppercase tracking-[0.24em] text-gold-dark">
              <span className="h-px w-8 bg-gold-champagne" />
              Contact & Location
              <span className="h-px w-8 bg-gold-champagne" />
            </p>
            <h2 className="text-balance font-serif text-3xl leading-[1.15] text-teal-deep sm:text-5xl">
              Visit{" "}
              <span className="italic text-gold-dark">Dent O Care</span> in
              Ludhiana.
            </h2>
          </Reveal>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Contact details panel */}
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-[2rem] bg-teal-deep p-7 text-warmwhite shadow-elevated sm:p-9">
              <div>
                <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light">
                  {CLINIC.category}
                </p>
                <h3 className="mt-2 font-serif text-2xl leading-snug text-warmwhite sm:text-3xl">
                  {CLINIC.clinicName}
                </h3>
                <p className="mt-1 font-nav text-xs font-medium uppercase tracking-[0.22em] text-gold-light">
                  {CLINIC.brandName}
                </p>

                <div className="my-7 h-px w-full bg-white/15" />

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-light">
                      <MapPin className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                        Clinic Address
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-warmwhite/90">
                        {CLINIC.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-gold-light">
                      <Phone className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light">
                        Contact Number
                      </p>
                      <a
                        href={CLINIC.phoneHref}
                        className="mt-1 inline-block text-lg font-semibold text-warmwhite transition-colors hover:text-gold-light"
                      >
                        {CLINIC.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={CLINIC.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-champagne px-6 py-3.5 font-nav text-sm font-semibold text-teal-dark shadow-gold transition-all duration-300 hover:bg-gold-light"
                >
                  <Navigation className="h-4 w-4" />
                  Get Google Maps Directions
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 font-nav text-sm font-semibold text-warmwhite transition-colors hover:border-gold-light hover:bg-white/15"
                >
                  <MessageCircle className="h-4 w-4 text-[#25D366]" />
                  WhatsApp Appointment
                </a>
              </div>
            </div>
          </Reveal>

          {/* Embedded Google Map */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="relative h-[380px] w-full overflow-hidden rounded-[2rem] border border-beige bg-white shadow-card lg:h-full lg:min-h-[460px]">
              <iframe
                title={`Google Maps location of ${CLINIC.fullName}`}
                src={CLINIC.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full border-0"
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
