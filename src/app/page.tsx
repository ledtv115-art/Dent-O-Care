import React from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { DoctorSection } from "@/components/DoctorSection";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { GallerySection } from "@/components/GallerySection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-warmwhite">
      <Navbar />
      <HeroSection heroImage="/images/hero-dental.jpg" />
      <AboutSection aboutImage="/images/about-clinic.jpg" />
      <ServicesSection />
      <DoctorSection />
      <WhyChooseSection image="/images/why-choose.jpg" />
      <GallerySection />
      <AppointmentSection />
      <ContactSection />
      <Footer />
      <FloatingWhatsApp />
    </main>
  );
}
