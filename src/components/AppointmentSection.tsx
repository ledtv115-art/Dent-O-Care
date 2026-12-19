"use client";

import React, { useMemo, useState } from "react";
import { Calendar, CheckCircle2, MessageCircle, Phone, Send } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ACTIVE_SERVICES, buildWhatsAppUrl, CLINIC } from "@/data/clinic";

interface FormState {
  name: string;
  phone: string;
  date: string;
  concern: string;
  message: string;
}

export function AppointmentSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    date: "",
    concern: ACTIVE_SERVICES[0]?.name ?? "General Dental Consultation",
    message: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const todayStr = useMemo(() => {
    const now = new Date();
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, "0");
    const dd = String(now.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    const lines = [
      `Hello ${CLINIC.fullName},`,
      `I would like to request an appointment enquiry:`,
      ``,
      `*Patient Name:* ${form.name.trim()}`,
      `*Phone Number:* ${form.phone.trim()}`,
      `*Preferred Date:* ${form.date ? form.date : "Flexible / To be confirmed"}`,
      `*Dental Concern:* ${form.concern}`,
      form.message.trim() ? `*Message:* ${form.message.trim()}` : null,
      ``,
      `Thank you.`,
    ].filter((line): line is string => line !== null);

    const url = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const directWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${CLINIC.fullName}, I would like to book an appointment.`
  );

  return (
    <section
      id="appointment"
      className="relative overflow-hidden bg-warmwhite py-20 sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 h-[380px] w-[380px] rounded-full bg-softmint/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          {/* Left intro */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="mb-3 flex items-center gap-3 font-nav text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                <span className="h-px w-8 bg-gold-champagne" />
                Appointment Booking
              </p>

              <h2 className="text-balance font-serif text-3xl leading-[1.15] text-teal-deep sm:text-5xl">
                Plan Your Visit on{" "}
                <span className="italic text-gold-dark">WhatsApp.</span>
              </h2>

              <p className="mt-5 text-base leading-[1.8] text-charcoal/80">
                Share your preferred date and dental concern below. Submitting
                this form opens WhatsApp with your details neatly prepared so
                our clinic can respond promptly.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-beige bg-beige/60 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-deep text-gold-light">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                      Call Directly
                    </p>
                    <a
                      href={CLINIC.phoneHref}
                      className="mt-1 inline-block font-serif text-xl text-teal-deep transition-colors hover:text-gold-dark"
                    >
                      {CLINIC.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-beige bg-softmint/75 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#25D366] text-white">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="font-nav text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-deep">
                      Prefer Instant Chat?
                    </p>
                    <a
                      href={directWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-sm font-semibold text-teal-deep underline decoration-gold-champagne underline-offset-4 hover:text-gold-dark"
                    >
                      Open WhatsApp Enquiry
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right modern booking form */}
          <Reveal delay={0.12} className="lg:col-span-7">
            <div className="rounded-[2rem] border border-beige bg-white p-6 shadow-card sm:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="patient-name"
                      className="mb-2 block font-nav text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep"
                    >
                      Patient Name <span className="text-gold-dark">*</span>
                    </label>
                    <input
                      id="patient-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full rounded-2xl border border-beige bg-warmwhite px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-teal-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="patient-phone"
                      className="mb-2 block font-nav text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep"
                    >
                      Phone Number <span className="text-gold-dark">*</span>
                    </label>
                    <input
                      id="patient-phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full rounded-2xl border border-beige bg-warmwhite px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-teal-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="appointment-date"
                      className="mb-2 block font-nav text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep"
                    >
                      Preferred Appointment Date
                    </label>
                    <div className="relative">
                      <input
                        id="appointment-date"
                        name="date"
                        type="date"
                        min={todayStr}
                        value={form.date}
                        onChange={handleChange}
                        className="w-full rounded-2xl border border-beige bg-warmwhite px-4 py-3.5 text-sm text-charcoal transition-colors focus:border-teal-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                      />
                      <Calendar className="pointer-events-none absolute right-4 top-1/2 hidden h-4 w-4 -translate-y-1/2 text-gold-dark" />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="dental-concern"
                      className="mb-2 block font-nav text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep"
                    >
                      Dental Concern
                    </label>
                    <select
                      id="dental-concern"
                      name="concern"
                      value={form.concern}
                      onChange={handleChange}
                      className="w-full rounded-2xl border border-beige bg-warmwhite px-4 py-3.5 text-sm text-charcoal transition-colors focus:border-teal-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                    >
                      {ACTIVE_SERVICES.map((service) => (
                        <option key={service.id} value={service.name}>
                          {service.name}
                        </option>
                      ))}
                      <option value="Other / General Enquiry">
                        Other / General Enquiry
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="patient-message"
                    className="mb-2 block font-nav text-xs font-semibold uppercase tracking-[0.14em] text-teal-deep"
                  >
                    Message
                  </label>
                  <textarea
                    id="patient-message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share any questions or preferred time of day..."
                    className="w-full resize-none rounded-2xl border border-beige bg-warmwhite px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 transition-colors focus:border-teal-deep focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-deep/15"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700"
                  >
                    {error}
                  </p>
                )}

                {submittedUrl && (
                  <div className="flex items-start gap-3 rounded-2xl border border-teal-deep/20 bg-softmint p-4 text-xs text-teal-deep">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-deep" />
                    <div>
                      <p className="font-semibold">
                        Your WhatsApp enquiry is ready!
                      </p>
                      <p className="mt-0.5 text-charcoal/80">
                        If WhatsApp did not open automatically,{" "}
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-teal-deep underline decoration-gold-champagne underline-offset-2"
                        >
                          tap here to send your message
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gold-champagne px-8 py-4 font-nav text-sm font-semibold tracking-wide text-teal-dark shadow-gold transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light"
                >
                  <Send className="h-4 w-4" />
                  Send Enquiry on WhatsApp
                </button>

                <p className="text-center text-[11px] text-charcoal/55">
                  No online payment required. Clinic timings will be confirmed
                  directly over WhatsApp or phone.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
