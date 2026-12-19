import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CLINIC } from "@/data/clinic";

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-dm-serif",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#145B58",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
  ),
  title: `${CLINIC.fullName} | Jamalpur, Ludhiana`,
  description:
    "Dr. Pallavi Chaudhary Dental Clinic – Dent O Care in Jamalpur, Ludhiana, Punjab. Personalised dental care focused on oral health, patient comfort and welcoming consultations. Enquire via WhatsApp or call +91 70179 79905.",
  keywords: [
    "Dr. Pallavi Chaudhary Dental Clinic",
    "Dent O Care",
    "Dent O Care Ludhiana",
    "Dental Clinic Jamalpur Ludhiana",
    "Dental Clinic Bhamian Road",
    "Dentist in Jamalpur Ludhiana",
    "Dental Consultation Ludhiana",
    "Teeth Cleaning Ludhiana",
    "Root Canal Treatment Ludhiana",
    "Dental Care Punjab 141003",
  ],
  authors: [{ name: CLINIC.fullName }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${CLINIC.fullName} | Ludhiana`,
    description:
      "A Beautiful Smile Begins with Great Care. Personalised dental care at Dent O Care, Jamalpur, Ludhiana, Punjab.",
    siteName: CLINIC.brandName,
    images: [
      {
        url: "/images/hero-dental.jpg",
        width: 1600,
        height: 900,
        alt: `${CLINIC.fullName} welcoming dental clinic`,
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC.fullName,
  alternateName: CLINIC.brandName,
  telephone: CLINIC.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Trikona Park, Onkar Vihar, Bhamian Road, Ahluwalia Colony, Jamalpur",
    addressLocality: "Ludhiana",
    addressRegion: "Punjab",
    postalCode: "141003",
    addressCountry: "IN",
  },
  description:
    "Dr. Pallavi Chaudhary Dental Clinic – Dent O Care offers personalised dental care focused on oral hygiene, patient comfort and thoughtful consultations in Jamalpur, Ludhiana.",
  url: CLINIC.whatsappBaseUrl,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSerifDisplay.variable} ${manrope.variable} ${plusJakartaSans.variable}`}
    >
      <body className="font-sans bg-warmwhite text-charcoal antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
