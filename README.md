# Dr. Pallavi Chaudhary Dental Clinic – Dent O Care

A premium, modern, responsive dental clinic website built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide Icons**.

## Clinic Details
- **Clinic:** Dr. Pallavi Chaudhary Dental Clinic – Dent O Care
- **Address:** Trikona Park, Onkar Vihar, Bhamian Road, Ahluwalia Colony, Jamalpur, Ludhiana, Punjab 141003
- **Phone / WhatsApp:** +91 70179 79905

## Running Locally
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

To build for production:
```bash
npm run build
npm start
```

## Easy Clinic Customisation
All editable clinic content is centralised in **`src/data/clinic.ts`**:
1. **Add / Remove Dental Services:** Set `enabled: false` on any entry inside `DENTAL_SERVICES` (or remove it) to hide services not offered by the clinic.
2. **Update Doctor Information:** Edit `DOCTOR_PROFILE` to add verified qualifications, registrations, specialisations, and years of experience once confirmed.
3. **Replace Photographs:** Drop your official clinic photos into `public/images/` using the same filenames (especially `doctor-portrait.jpg`, `hero-dental.jpg`, `about-clinic.jpg`, and gallery photos).

> **Note:** Representative dental photography and an editorial preview portrait are currently used. Replace `public/images/doctor-portrait.jpg` with Dr. Pallavi Chaudhary's official photograph before publishing live.
