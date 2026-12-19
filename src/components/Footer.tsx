"use client";

import React from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import {
  ACTIVE_SERVICES,
  buildWhatsAppUrl,
  CLINIC,
  NAV_LINKS,
} from "@/data/clinic";

export function Footer() {
  const year = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.fullName}, I would like to enquire about an appointment.`
  );

  return (
    <footer className="bg-teal-dark text-warmwhite">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 lg:px-10 lg:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a href="#home" aria-label={CLINIC.fullName}>
              <BrandLogo variant="light" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-warmwhite/75">
              {CLINIC.tagline} Focused on oral health, comfort and welcoming
              dental consultations in Jamalpur, Ludhiana.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Dent O Care"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-warmwhite transition-colors hover:border-gold-champagne hover:bg-gold-champagne hover:text-teal-dark"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={CLINIC.phoneHref}
                aria-label="Call Dent O Care"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-warmwhite transition-colors hover:border-gold-champagne hover:bg-gold-champagne hover:text-teal-dark"
              >
                <Phone className="h-4 w-4" />
              </a>
              <a
                href={CLINIC.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Maps Directions"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 text-warmwhite transition-colors hover:border-gold-champagne hover:bg-gold-champagne hover:text-teal-dark"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h4 className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Quick Links
            </h4>
            <ul className="mt-5 space-y-3 text-sm text-warmwhite/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-gold-light"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#appointment"
                  className="transition-colors hover:text-gold-light"
                >
                  Book Appointment
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Dental Services
            </h4>
            <ul className="mt-5 space-y-2.5 text-sm text-warmwhite/80">
              {ACTIVE_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${CLINIC.fullName}, I would like to enquire about ${service.name}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-gold-light"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details */}
          <div className="lg:col-span-3">
            <h4 className="font-nav text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Contact Details
            </h4>
            <div className="mt-5 space-y-4 text-sm text-warmwhite/80">
              <p className="font-medium text-warmwhite">{CLINIC.fullName}</p>
              <a
                href={CLINIC.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 leading-relaxed transition-colors hover:text-gold-light"
              >
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-champagne" />
                <span>{CLINIC.address}</span>
              </a>
              <a
                href={CLINIC.phoneHref}
                className="flex items-center gap-2.5 font-medium text-warmwhite transition-colors hover:text-gold-light"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold-champagne" />
                <span>{CLINIC.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="gold-hairline mt-14 h-px w-full" />

        <div className="mt-6 flex flex-col items-center justify-between gap-3 text-center text-xs text-warmwhite/60 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {CLINIC.fullName}. All rights reserved.
          </p>
          <p>Jamalpur, Ludhiana, Punjab {CLINIC.postalCode}</p>
        </div>
      </div>
    </footer>
  );
}
