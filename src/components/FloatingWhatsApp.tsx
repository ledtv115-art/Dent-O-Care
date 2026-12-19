"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, CLINIC } from "@/data/clinic";

export function FloatingWhatsApp() {
  const href = buildWhatsAppUrl(
    `Hello ${CLINIC.fullName}, I would like to enquire about a dental appointment.`
  );

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.0, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.96 }}
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3.5 text-white shadow-[0_12px_32px_-6px_rgba(37,211,102,0.55)] transition-colors hover:bg-[#1FB858] focus:outline-none focus:ring-2 focus:ring-gold-champagne focus:ring-offset-2 sm:bottom-7 sm:right-7 sm:px-5"
    >
      <span className="absolute -inset-1 -z-10 rounded-full bg-[#25D366]/35 animate-ping [animation-duration:2.8s]" />
      <MessageCircle className="h-5 w-5 fill-white text-white" strokeWidth={1.8} />
      <span className="hidden font-nav text-xs font-semibold tracking-wide sm:inline">
        WhatsApp Us
      </span>
    </motion.a>
  );
}
