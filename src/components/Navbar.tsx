"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CLINIC, NAV_LINKS } from "@/data/clinic";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 w-full max-w-full transition-all duration-500 ${
        scrolled
          ? "glass-nav border-b border-beige py-3 shadow-soft"
          : "bg-gradient-to-b from-teal-dark/65 via-teal-dark/25 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
        <a
          href="#home"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-champagne rounded-xl"
          aria-label={`${CLINIC.fullName} Home`}
        >
          <BrandLogo variant={scrolled ? "dark" : "light"} />
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative font-nav text-[13.5px] font-medium tracking-[0.02em] transition-colors ${
                scrolled
                  ? "text-charcoal hover:text-teal-deep"
                  : "text-warmwhite/95 hover:text-gold-light"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-[1.5px] w-0 transition-all duration-300 group-hover:w-full ${
                  scrolled ? "bg-gold-champagne" : "bg-gold-light"
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={CLINIC.phoneHref}
            className={`inline-flex items-center gap-2 font-nav text-xs font-semibold tracking-wide transition-colors ${
              scrolled
                ? "text-teal-deep hover:text-gold-dark"
                : "text-warmwhite/95 hover:text-gold-light"
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-gold-champagne" />
            {CLINIC.phoneDisplay}
          </a>

          <a
            href="#appointment"
            className="inline-flex items-center justify-center rounded-full bg-gold-champagne px-5 py-2.5 font-nav text-[13px] font-semibold tracking-wide text-teal-dark shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
          >
            Book Appointment
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
            scrolled
              ? "border-beige bg-white text-teal-deep"
              : "border-white/30 bg-white/10 text-warmwhite backdrop-blur-md"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile slide-down drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-beige bg-warmwhite/95 backdrop-blur-xl lg:hidden"
          >
            <nav
              aria-label="Mobile navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-6 py-6"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-nav text-[15px] font-medium text-charcoal transition-colors hover:bg-softmint hover:text-teal-deep"
                >
                  {link.label}
                </a>
              ))}

              <div className="my-3 h-px w-full bg-beige" />

              <a
                href={CLINIC.phoneHref}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 rounded-xl px-4 py-3 font-nav text-sm font-semibold text-teal-deep hover:bg-softmint"
              >
                <Phone className="h-4 w-4 text-gold-champagne" />
                {CLINIC.phoneDisplay}
              </a>

              <a
                href="#appointment"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-full bg-gold-champagne px-6 py-3.5 font-nav text-sm font-semibold text-teal-dark shadow-gold transition-colors hover:bg-gold-light"
              >
                Book an Appointment
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
