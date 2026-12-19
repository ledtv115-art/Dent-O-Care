"use client";

import React from "react";
import Image from "next/image";
import { Check, Info, MessageCircle } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { buildWhatsAppUrl, CLINIC, DOCTOR_PROFILE } from "@/data/clinic";

export function DoctorSection() {
  const consultationUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.fullName}, I would like to schedule a consultation with ${DOCTOR_PROFILE.name}.`
  );

  return (
    <section
      id="doctor"
      className="relative overflow-hidden bg-warmwhite py-20 sm:py-28 lg:py-32"
    >
      {/* Light Beige architectural panel on left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 hidden w-[36%] bg-beige/70 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait showcase */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -right-4 -top-4 hidden h-28 w-28 rounded-tr-[2rem] border-r-2 border-t-2 border-gold-champagne/60 sm:block"
              />
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] bg-beige shadow-elevated">
                <Image
                  src={DOCTOR_PROFILE.portrait}
                  alt={DOCTOR_PROFILE.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-teal-dark/70 via-teal-dark/20 to-transparent"
                />
                <div className="absolute inset-x-5 bottom-5 flex items-center justify-between text-warmwhite">
                  <div>
                    <p className="font-serif text-xl leading-none">
                      {DOCTOR_PROFILE.name}
                    </p>
                    <p className="mt-1 font-nav text-[11px] uppercase tracking-[0.18em] text-gold-light">
                      {CLINIC.brandName}
                    </p>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-center text-[11px] italic text-charcoal/55 lg:text-left">
                {DOCTOR_PROFILE.portraitNote}
              </p>
            </div>
          </Reveal>

          {/* Doctor details */}
          <div className="lg:col-span-7 lg:pl-6">
            <Reveal delay={0.1}>
              <p className="mb-3 flex items-center gap-3 font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                <span className="h-px w-8 bg-gold-champagne" />
                Meet Our Doctor
              </p>

              <h2 className="font-serif text-3xl leading-[1.15] text-teal-deep sm:text-5xl">
                {DOCTOR_PROFILE.name}
              </h2>

              <p className="mt-2 font-nav text-sm font-medium tracking-wide text-gold-dark">
                {DOCTOR_PROFILE.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-6 max-w-2xl text-base leading-[1.85] text-charcoal/85 sm:text-[17px]">
                {DOCTOR_PROFILE.intro}
              </p>

              {/* Calm commitment highlights */}
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {DOCTOR_PROFILE.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 rounded-2xl border border-beige bg-white/85 px-4 py-3 text-sm font-medium text-teal-deep shadow-soft"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-softmint text-teal-deep">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Transparent editable profile block */}
            <Reveal delay={0.28}>
              <div className="mt-7 flex items-start gap-3 rounded-2xl border border-gold-champagne/35 bg-beige/65 p-4 text-xs leading-relaxed text-charcoal/75">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                <p>{DOCTOR_PROFILE.editableDetailsNote}</p>
              </div>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href={consultationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-teal-deep px-7 py-3.5 font-nav text-sm font-semibold text-warmwhite shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-dark"
                >
                  <MessageCircle className="h-4 w-4 text-gold-light" />
                  Request a Consultation
                </a>

                <a
                  href="#appointment"
                  className="inline-flex items-center justify-center rounded-full border border-gold-champagne/60 px-6 py-3.5 font-nav text-sm font-semibold text-teal-deep transition-colors hover:bg-softmint"
                >
                  Appointment Form
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
