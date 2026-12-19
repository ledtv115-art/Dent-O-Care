/**
 * Central editable data file for Dr. Pallavi Chaudhary Dental Clinic – Dent O Care.
 *
 * Clinics can easily add, edit, or remove services, gallery items, or update
 * Dr. Pallavi Chaudhary's verified qualifications and photo directly in this file.
 */

export const CLINIC = {
  clinicName: "Dr. Pallavi Chaudhary Dental Clinic",
  brandName: "Dent O Care",
  fullName: "Dr. Pallavi Chaudhary Dental Clinic – Dent O Care",
  category: "Dental Clinic",
  tagline: "Personalised Dental Care for Healthier, Happier Smiles.",
  doctorName: "Dr. Pallavi Chaudhary",
  doctorRole: "Lead Dentist",
  city: "Ludhiana",
  state: "Punjab",
  postalCode: "141003",
  address:
    "Trikona Park, Onkar Vihar, Bhamian Road, Ahluwalia Colony, Jamalpur, Ludhiana, Punjab 141003",
  shortAddress: "Trikona Park, Onkar Vihar, Jamalpur, Ludhiana",
  phoneDisplay: "+91 70179 79905",
  phoneHref: "tel:+917017979905",
  whatsappNumber: "917017979905",
  whatsappBaseUrl: "https://wa.me/917017979905",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "Trikona Park, Onkar Vihar, Bhamian Road, Ahluwalia Colony, Jamalpur, Ludhiana, Punjab 141003"
    ),
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent(
      "Trikona Park, Onkar Vihar, Bhamian Road, Ahluwalia Colony, Jamalpur, Ludhiana, Punjab 141003"
    ) +
    "&t=&z=15&ie=UTF8&iwloc=&output=embed",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `${CLINIC.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Doctor", href: "#doctor" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export interface DentalService {
  id: string;
  name: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  enabled: boolean; // Set to false to easily hide a service not offered by the clinic
}

/**
 * Suggested dental service categories.
 * Toggle `enabled: false` or remove any entry that the clinic does not offer.
 */
export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "general-consultation",
    name: "General Dental Consultation",
    shortDescription:
      "A thorough oral checkup and personalised discussion to understand your dental concerns and plan everyday care.",
    image: "/images/service-consultation.jpg",
    imageAlt: "Dentist gently consulting with a smiling patient at Dent O Care",
    enabled: true,
  },
  {
    id: "teeth-cleaning-polishing",
    name: "Teeth Cleaning & Polishing",
    shortDescription:
      "Gentle professional cleaning focused on oral hygiene, plaque removal and keeping your teeth fresh and healthy.",
    image: "/images/service-cleaning.jpg",
    imageAlt: "Oral hygiene care and gentle teeth cleaning setting",
    enabled: true,
  },
  {
    id: "tooth-filling",
    name: "Tooth Filling",
    shortDescription:
      "Restorative fillings thoughtfully matched to your natural teeth to help repair cavities and protect tooth structure.",
    image: "/images/service-filling.jpg",
    imageAlt: "Tooth shade guide and restorative dental care tools",
    enabled: true,
  },
  {
    id: "root-canal-treatment",
    name: "Root Canal Treatment",
    shortDescription:
      "Careful treatment aimed at relieving tooth discomfort and preserving your natural tooth with patient comfort in mind.",
    image: "/images/service-root-canal.jpg",
    imageAlt: "Calm modern dental suite prepared for gentle root canal care",
    enabled: true,
  },
  {
    id: "braces-teeth-alignment",
    name: "Braces & Teeth Alignment",
    shortDescription:
      "Consultation and guidance for orthodontic options to help gradually improve tooth alignment and bite comfort.",
    image: "/images/service-braces.jpg",
    imageAlt: "Clear orthodontic aligners styled on natural stone",
    enabled: true,
  },
  {
    id: "dental-implants",
    name: "Dental Implants",
    shortDescription:
      "Consultation for tooth replacement options designed to support comfortable chewing and a natural-looking smile.",
    image: "/images/service-implants.jpg",
    imageAlt: "Minimal ceramic dental crown model on stone pedestal",
    enabled: true,
  },
  {
    id: "tooth-extraction",
    name: "Tooth Extraction",
    shortDescription:
      "Attentive, gentle removal of damaged or problematic teeth with clear aftercare guidance for a calm recovery.",
    image: "/images/service-extraction.jpg",
    imageAlt: "Peaceful modern treatment chair in a sunlit dental room",
    enabled: true,
  },
  {
    id: "cosmetic-dentistry",
    name: "Cosmetic Dentistry",
    shortDescription:
      "Personalised smile care consultations exploring gentle ways to refresh the appearance of your natural smile.",
    image: "/images/service-cosmetic.jpg",
    imageAlt: "Close-up of a natural confident smile in warm daylight",
    enabled: true,
  },
];

export const ACTIVE_SERVICES = DENTAL_SERVICES.filter((s) => s.enabled);

export const WHY_CHOOSE_PILLARS = [
  {
    title: "Patient-Focused Dental Care",
    description:
      "Every visit revolves around listening carefully, answering questions clearly and respecting your comfort.",
    icon: "HeartHandshake" as const,
  },
  {
    title: "Personalised Consultation",
    description:
      "Unrushed conversations tailored to your individual dental needs, routine and long-term oral wellness.",
    icon: "ClipboardCheck" as const,
  },
  {
    title: "Focus on Oral Hygiene",
    description:
      "Clean, well-maintained clinical surroundings and a thoughtful emphasis on everyday preventive habits.",
    icon: "Sparkles" as const,
  },
  {
    title: "Comfortable Patient Experience",
    description:
      "A calm, welcoming clinic atmosphere designed to help every visitor feel relaxed and reassured.",
    icon: "Smile" as const,
  },
  {
    title: "Attention to Dental Health",
    description:
      "Steady, attentive care aimed at supporting the strength, function and appearance of your natural teeth.",
    icon: "ShieldCheck" as const,
  },
];

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  span: "wide" | "tall" | "standard";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "clinic-interior",
    src: "/images/gallery-interior.jpg",
    alt: "Serene arched hallway inside a modern dental clinic",
    caption: "Calm Clinic Interiors",
    category: "Atmosphere",
    span: "wide",
  },
  {
    id: "oral-hygiene",
    src: "/images/gallery-hygiene.jpg",
    alt: "Clean stainless dental mirrors prepared on a hygienic tray",
    caption: "Oral Hygiene Care",
    category: "Cleanliness",
    span: "tall",
  },
  {
    id: "dental-consultation",
    src: "/images/gallery-consultation.jpg",
    alt: "Warm sunlit consultation corner with deep teal chairs",
    caption: "Personalised Consultation",
    category: "Consultation",
    span: "standard",
  },
  {
    id: "treatment-room",
    src: "/images/gallery-treatment.jpg",
    alt: "Modern sunlit dental treatment environment",
    caption: "Treatment Environment",
    category: "Clinic Space",
    span: "standard",
  },
  {
    id: "smile-care",
    src: "/images/gallery-smile.jpg",
    alt: "Warm candid portrait of relaxed smiling visitors in soft daylight",
    caption: "Comfort & Smile Care",
    category: "Patient Comfort",
    span: "standard",
  },
];

/**
 * Editable doctor profile details.
 * Leave verified credentials blank until supplied by the clinic.
 */
export const DOCTOR_PROFILE = {
  name: "Dr. Pallavi Chaudhary",
  subtitle: "Dr. Pallavi Chaudhary Dental Clinic – Dent O Care",
  portrait: "/images/doctor-portrait.jpg",
  portraitAlt: "Portrait area for Dr. Pallavi Chaudhary at Dent O Care",
  portraitNote:
    "Editorial preview portrait — replace with Dr. Pallavi Chaudhary's official clinic photograph.",
  intro:
    "At Dent O Care, Dr. Pallavi Chaudhary leads each patient interaction with calm attentiveness, clear communication and a genuine commitment to everyday oral health. Every appointment is approached thoughtfully so patients feel heard, comfortable and informed about their care options.",
  editableDetailsNote:
    "Verified degrees, registrations, clinical specialisations and years of experience can be added here once provided by the clinic.",
  highlights: [
    "Dedicated Dental Consultation",
    "Warm, Patient-First Approach",
    "Clear Guidance & Care Planning",
  ],
} as const;
