"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  Navigation,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";
import {
  BUSINESS_INFO,
  MEMBERSHIP_PLANS,
  PERSONAL_TRAINING_PLANS,
  SPECIAL_PACKAGES,
  TRAINING_PROGRAMS,
} from "@/lib/gym-data";

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export default function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interest, setInterest] = useState("Membership: 1 Month");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const nameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onSelectEnquiry = (event: Event) => {
      const custom = event as CustomEvent<{ interest?: string }>;
      if (custom.detail?.interest) {
        setInterest(custom.detail.interest);
        setSubmitted(false);
      }
    };
    window.addEventListener("guha:select-enquiry", onSelectEnquiry);
    return () =>
      window.removeEventListener("guha:select-enquiry", onSelectEnquiry);
  }, []);

  const validateField = (field: keyof FieldErrors, value: string): string => {
    if (field === "name") {
      if (!value.trim()) return "Please enter your full name.";
      if (value.trim().length < 2)
        return "Name should be at least 2 characters.";
    }
    if (field === "phone") {
      const digits = value.replace(/\D/g, "");
      if (!value.trim()) return "Please enter your phone or WhatsApp number.";
      if (digits.length < 10)
        return "Enter a valid 10-digit phone number (e.g. +91 98XXX XXXXX).";
    }
    if (field === "email" && value.trim()) {
      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
      if (!valid)
        return "Enter an email address in the format name@example.com.";
    }
    return "";
  };

  const handleBlur = (field: keyof FieldErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err || undefined }));
    if (err) {
      setAnnouncement(err);
    }
  };

  const handleInput = (
    field: keyof FieldErrors,
    value: string,
    setter: (v: string) => void
  ) => {
    setter(value);
    if (touched[field] && errors[field]) {
      const err = validateField(field, value);
      setErrors((prev) => ({ ...prev, [field]: err || undefined }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      name: validateField("name", name) || undefined,
      phone: validateField("phone", phone) || undefined,
      email: validateField("email", email) || undefined,
    };

    setTouched({ name: true, phone: true, email: true });
    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      setAnnouncement(nextErrors.name);
      return;
    }
    if (nextErrors.phone) {
      phoneRef.current?.focus();
      setAnnouncement(nextErrors.phone);
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      setAnnouncement(nextErrors.email);
      return;
    }

    setSubmitted(true);
    setAnnouncement(
      `Enquiry received for ${name} regarding ${interest}. Our Talaghattapura desk will connect with you shortly.`
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 border-t border-white/10 bg-[#080808] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Polite Live Region for Accessible Status Announcements */}
        <div className="visually-hidden" aria-live="polite" role="status">
          {announcement}
        </div>

        {/* Section Header */}
        <div className="mb-16 border-b border-white/10 pb-8 lg:mb-20">
          <p className="font-mono-tech mb-4 text-xs tracking-[0.28em] text-accent uppercase">
            07 / Location &amp; Contact
          </p>
          <h2
            id="contact-heading"
            className="font-display text-[clamp(3rem,6.5vw,6.2rem)] font-extrabold leading-[0.86] tracking-[-0.025em] text-white uppercase"
          >
            STEP ONTO
            <span className="block text-[#A0A0A0]">THE FLOOR.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Address, Placeholders, Action Buttons & Map Embed Placeholder */}
          <div className="space-y-10 lg:col-span-6">
            <div>
              <h3 className="font-display text-3xl font-bold tracking-wide text-white uppercase">
                {BUSINESS_INFO.name}
              </h3>
              <address className="mt-4 space-y-1 text-base not-italic leading-relaxed text-[#D4D4D4]">
                {BUSINESS_INFO.addressLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </address>
            </div>

            {/* Contact Details & Timings */}
            <div className="grid grid-cols-1 gap-6 border-y border-white/10 py-7 sm:grid-cols-2">
              <div className="space-y-4">
                <div>
                  <p className="font-mono-tech flex items-center gap-2 text-[0.68rem] tracking-[0.22em] text-accent uppercase">
                    <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                    <span>Phone</span>
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="mt-2 inline-block text-base font-semibold text-white transition-colors hover:text-accent"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>

                <div>
                  <p className="font-mono-tech text-[0.68rem] tracking-[0.22em] text-accent uppercase">
                    Instagram
                  </p>
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-accent"
                  >
                    <span>@{BUSINESS_INFO.instagramHandle}</span>
                    <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div>
                <p className="font-mono-tech flex items-center gap-2 text-[0.68rem] tracking-[0.22em] text-accent uppercase">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>Convenient Timings</span>
                </p>
                <dl className="mt-2 space-y-2 text-sm">
                  <div>
                    <dt className="text-xs text-[#A0A0A0]">
                      {BUSINESS_INFO.timings.monSatLabel}
                    </dt>
                    <dd className="font-semibold text-white">
                      {BUSINESS_INFO.timings.monSatHours}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#A0A0A0]">
                      {BUSINESS_INFO.timings.sundayLabel}
                    </dt>
                    <dd className="font-semibold text-white">
                      {BUSINESS_INFO.timings.sundayHours}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Quick Action CTAs: WhatsApp & Directions */}
            <div className="flex flex-wrap gap-4">
              <a
                href={BUSINESS_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                className="group inline-flex min-h-12 items-center gap-3 bg-accent px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-accent-ink uppercase transition-all duration-300 hover:bg-white"
              >
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                <span>WhatsApp Enquiry</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={BUSINESS_INFO.googleMapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-magnetic="true"
                className="btn-wipe inline-flex min-h-12 items-center gap-3 border border-white/25 px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-white uppercase transition-colors duration-300 hover:border-accent hover:text-accent-ink"
              >
                <Navigation aria-hidden="true" className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Location Card */}
            <div className="bg-architectural-grid relative overflow-hidden border border-white/10 bg-[#151515] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono-tech inline-flex items-center gap-2 text-[0.65rem] tracking-[0.22em] text-accent uppercase">
                    <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
                    Kanakapura Main Road · Bengaluru
                  </span>
                  <p className="mt-3 text-sm font-semibold text-white">
                    #58/59, VISL Layout, Talaghattapura
                  </p>
                  <p className="mt-1 text-xs text-[#A0A0A0]">
                    Kanakapura Main Road, Bengaluru, Karnataka 560109
                  </p>
                </div>
                <span className="font-mono-tech border border-white/15 bg-[#080808] px-2.5 py-1 text-[0.6rem] tracking-widest text-accent uppercase">
                  7,700 SQ. FT.
                </span>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#A0A0A0]">
                <p>Biggest Warehouse Gym in Kanakapura Main Road.</p>
                <a
                  href={BUSINESS_INFO.googleMapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 font-mono-tech text-[0.68rem] tracking-[0.16em] text-accent underline underline-offset-4 uppercase hover:text-white"
                >
                  Open Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Accessible Membership & Visit Enquiry Form */}
          <div className="lg:col-span-6">
            <div className="bg-[#151515] p-7 sm:p-10">
              <p className="font-mono-tech text-[0.7rem] tracking-[0.24em] text-accent uppercase">
                Book a Studio Visit / Enquire
              </p>
              <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
                START YOUR TRANSFORMATION
              </h3>
              <p className="mt-2 text-sm text-[#A0A0A0]">
                Leave your details and preferred plan or program.
              </p>

              {submitted ? (
                <div className="mt-8 border border-accent/40 bg-[#080808] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-accent"
                    />
                    <div>
                      <h4 className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                        Enquiry Captured (Demo)
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#D4D4D4]">
                        Thank you, <strong className="text-white">{name}</strong>.
                        Your enquiry for{" "}
                        <strong className="text-accent">{interest}</strong>{" "}
                        is ready. Connect a form handler or CRM endpoint to send
                        live notifications.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setName("");
                          setPhone("");
                          setEmail("");
                          setMessage("");
                          setErrors({});
                          setTouched({});
                        }}
                        className="mt-5 border border-white/25 px-4 py-2 font-mono-tech text-[0.68rem] tracking-[0.18em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="mt-8 space-y-6"
                >
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                    >
                      Full Name <span aria-hidden="true" className="text-accent">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      value={name}
                      onChange={(e) =>
                        handleInput("name", e.target.value, setName)
                      }
                      onBlur={(e) => handleBlur("name", e.target.value)}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={
                        errors.name ? "enquiry-name-error" : undefined
                      }
                      className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${
                        errors.name
                          ? "user-invalid-fallback border-[#ff5a5f]"
                          : "border-white/20 focus:border-accent"
                      }`}
                      placeholder="Your name"
                    />
                    {errors.name && (
                      <p
                        id="enquiry-name-error"
                        className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                      >
                        <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Phone & Email Row */}
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                      >
                        Phone / WhatsApp{" "}
                        <span aria-hidden="true" className="text-accent">*</span>
                      </label>
                      <input
                        ref={phoneRef}
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        autoComplete="tel"
                        enterKeyHint="next"
                        value={phone}
                        onChange={(e) =>
                          handleInput("phone", e.target.value, setPhone)
                        }
                        onBlur={(e) => handleBlur("phone", e.target.value)}
                        aria-invalid={errors.phone ? "true" : "false"}
                        aria-describedby={
                          errors.phone ? "enquiry-phone-error" : undefined
                        }
                        className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${
                          errors.phone
                            ? "user-invalid-fallback border-[#ff5a5f]"
                            : "border-white/20 focus:border-accent"
                        }`}
                        placeholder="+91 98XXX XXXXX"
                      />
                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                      >
                        Email (Optional)
                      </label>
                      <input
                        ref={emailRef}
                        id="enquiry-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        autoCapitalize="none"
                        spellCheck={false}
                        enterKeyHint="next"
                        value={email}
                        onChange={(e) =>
                          handleInput("email", e.target.value, setEmail)
                        }
                        onBlur={(e) => handleBlur("email", e.target.value)}
                        aria-invalid={errors.email ? "true" : "false"}
                        aria-describedby={
                          errors.email ? "enquiry-email-error" : undefined
                        }
                        className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${
                          errors.email
                            ? "user-invalid-fallback border-[#ff5a5f]"
                            : "border-white/20 focus:border-accent"
                        }`}
                        placeholder="you@example.com"
                      />
                      {errors.email && (
                        <p
                          id="enquiry-email-error"
                          className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                        >
                          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Membership or Program Selection */}
                  <div>
                    <label
                      htmlFor="enquiry-interest"
                      className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                    >
                      Membership / Program Interest
                    </label>
                    <select
                      id="enquiry-interest"
                      name="interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white focus:border-accent"
                    >
                      <optgroup label="Membership Packages">
                        {MEMBERSHIP_PLANS.map((plan) => (
                          <option
                            key={plan.id}
                            value={`Membership: ${plan.tier}`}
                          >
                            {plan.tier} — {plan.price}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Personal Training">
                        {PERSONAL_TRAINING_PLANS.map((pt) => (
                          <option
                            key={pt.id}
                            value={`Personal Training: ${pt.sessions}`}
                          >
                            {pt.sessions} ({pt.price}/month)
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Special Packages">
                        {SPECIAL_PACKAGES.map((pkg) => (
                          <option key={pkg.id} value={pkg.title}>
                            {pkg.title} ({pkg.duration} — {pkg.price})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Training Programs">
                        {TRAINING_PROGRAMS.map((prog) => (
                          <option
                            key={prog.id}
                            value={`Program: ${prog.title}`}
                          >
                            {prog.title}
                          </option>
                        ))}
                      </optgroup>
                      <option value="Gym Tour & Consultation">
                        Gym Tour &amp; Consultation
                      </option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                    >
                      Goals or Preferred Visit Time
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
                      placeholder="Tell us your goals or when you plan to visit Talaghattapura..."
                    />
                  </div>

                  <button
                    type="submit"
                    data-magnetic="true"
                    className="group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-accent px-7 py-4 text-xs font-bold tracking-[0.22em] text-accent-ink uppercase transition-all duration-300 hover:bg-white"
                  >
                    <span>Submit Enquiry</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
