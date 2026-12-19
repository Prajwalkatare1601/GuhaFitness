"use client";

import {
  FormEvent,
  KeyboardEvent,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  MEMBERSHIP_PLANS,
  PERSONAL_TRAINING_PLANS,
  SPECIAL_PACKAGES,
} from "@/lib/gym-data";
import {
  FITNESS_GOALS,
  GENDER_OPTIONS,
  MemberRequestFormValues,
  RequestType,
  getTodayIsoDate,
  isValidDateString,
  isValidEmail,
  isValidTenDigitPhone,
  submitMemberRequest,
} from "@/lib/member-request";

interface RegistrationFormProps {
  defaultExpandedOptional?: boolean;
  defaultRequestType?: RequestType;
  heading?: string;
  subheading?: string;
  eyebrow?: string;
}

type ValidatableField =
  | "first_name"
  | "phone"
  | "email"
  | "dob"
  | "preferred_start_date"
  | "emergency_contact_phone";

type FieldErrors = Partial<Record<ValidatableField, string>>;

const INITIAL_VALUES: MemberRequestFormValues = {
  request_type: "membership",
  first_name: "",
  last_name: "",
  phone: "",
  email: "",
  gender: "",
  dob: "",
  address: "",
  goals: [],
  medical_notes: "",
  emergency_contact_name: "",
  emergency_contact_phone: "",
  emergency_contact_relation: "",
  preferred_plan_id: "",
  plan_interest_label: "",
  preferred_start_date: "",
  notes: "",
};

export default function RegistrationForm({
  defaultExpandedOptional = false,
  defaultRequestType = "membership",
  eyebrow = "Join Membership / Book Free Trial",
  heading = "START YOUR TRANSFORMATION",
  subheading = "Choose a membership enquiry or book your complimentary 1-day warehouse trial.",
}: RegistrationFormProps) {
  const uid = useId();
  const [values, setValues] = useState<MemberRequestFormValues>({
    ...INITIAL_VALUES,
    request_type: defaultRequestType,
  });
  const [optionalOpen, setOptionalOpen] = useState(
    defaultExpandedOptional && defaultRequestType !== "trial"
  );
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<ValidatableField, boolean>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [indemnityAccepted, setIndemnityAccepted] = useState(false);

  const indemnityDialogRef = useRef<HTMLDialogElement | null>(null);
  const membershipTabRef = useRef<HTMLButtonElement | null>(null);
  const trialTabRef = useRef<HTMLButtonElement | null>(null);
  const firstNameRef = useRef<HTMLInputElement | null>(null);
  const phoneRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const dobRef = useRef<HTMLInputElement | null>(null);
  const startDateRef = useRef<HTMLInputElement | null>(null);
  const emergencyPhoneRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onSelectEnquiry = (event: Event) => {
      const custom = event as CustomEvent<{
        interest?: string;
        requestType?: RequestType;
      }>;
      if (custom.detail?.interest || custom.detail?.requestType) {
        setValues((prev) => ({
          ...prev,
          request_type: custom.detail.requestType ?? "membership",
          plan_interest_label:
            custom.detail.interest ?? prev.plan_interest_label,
        }));
        setSuccessMessage(null);
        setSubmitError(null);
      }
    };
    window.addEventListener("guha:select-enquiry", onSelectEnquiry);
    return () =>
      window.removeEventListener("guha:select-enquiry", onSelectEnquiry);
  }, []);

  const validateField = (
    field: ValidatableField,
    value: string
  ): string | undefined => {
    const trimmed = value.trim();

    if (field === "first_name") {
      if (!trimmed) return "First name is required.";
      if (trimmed.length < 2) return "First name must be at least 2 characters.";
      return undefined;
    }

    if (field === "phone") {
      if (!trimmed) return "Phone number is required.";
      if (!isValidTenDigitPhone(trimmed)) {
        return "Enter a valid 10-digit mobile number (e.g. 9876543210).";
      }
      return undefined;
    }

    if (field === "email") {
      if (trimmed && !isValidEmail(trimmed)) {
        return "Enter an email address in the format you@example.com.";
      }
      return undefined;
    }

    if (field === "dob") {
      if (!trimmed) return undefined;
      if (!isValidDateString(trimmed)) {
        return "Enter a valid date of birth.";
      }
      if (trimmed > getTodayIsoDate()) {
        return "Date of birth cannot be in the future.";
      }
      return undefined;
    }

    if (field === "preferred_start_date") {
      if (!trimmed) return undefined;
      if (!isValidDateString(trimmed)) {
        return "Enter a valid preferred start date.";
      }
      if (trimmed < getTodayIsoDate()) {
        return "Preferred start date cannot be in the past.";
      }
      return undefined;
    }

    if (field === "emergency_contact_phone") {
      if (trimmed && !isValidTenDigitPhone(trimmed)) {
        return "Enter a valid 10-digit emergency contact number.";
      }
      return undefined;
    }

    return undefined;
  };

  const handleFieldChange = (
    field: keyof MemberRequestFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setSubmitError(null);

    if (
      field === "first_name" ||
      field === "phone" ||
      field === "email" ||
      field === "dob" ||
      field === "preferred_start_date" ||
      field === "emergency_contact_phone"
    ) {
      if (touched[field] && errors[field]) {
        const nextErr = validateField(field, value);
        setErrors((prev) => ({ ...prev, [field]: nextErr }));
      }
    }
  };

  const handleFieldBlur = (field: ValidatableField, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: err }));
    if (err) {
      setAnnouncement(err);
    }
  };

  const toggleGoal = (goal: string) => {
    setValues((prev) => {
      const exists = prev.goals.includes(goal);
      return {
        ...prev,
        goals: exists
          ? prev.goals.filter((g) => g !== goal)
          : [...prev.goals, goal],
      };
    });
  };

  const selectTab = (type: RequestType) => {
    setValues((prev) => ({ ...prev, request_type: type }));
    setOptionalOpen(type === "trial" ? false : defaultExpandedOptional);
    setSubmitError(null);
    setSuccessMessage(null);
  };

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft" || e.key === "Home" || e.key === "End") {
      e.preventDefault();
      if (e.key === "Home") {
        selectTab("membership");
        membershipTabRef.current?.focus();
        return;
      }
      if (e.key === "End") {
        selectTab("trial");
        trialTabRef.current?.focus();
        return;
      }
      const next: RequestType =
        values.request_type === "membership" ? "trial" : "membership";
      selectTab(next);
      if (next === "membership") {
        membershipTabRef.current?.focus();
      } else {
        trialTabRef.current?.focus();
      }
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const nextErrors: FieldErrors = {
      first_name: validateField("first_name", values.first_name),
      phone: validateField("phone", values.phone),
      email: validateField("email", values.email),
      dob: validateField("dob", values.dob),
      preferred_start_date: validateField(
        "preferred_start_date",
        values.preferred_start_date
      ),
      emergency_contact_phone: validateField(
        "emergency_contact_phone",
        values.emergency_contact_phone
      ),
    };

    setTouched({
      first_name: true,
      phone: true,
      email: true,
      dob: true,
      preferred_start_date: true,
      emergency_contact_phone: true,
    });
    setErrors(nextErrors);

    const orderedInvalid: Array<{
      key: ValidatableField;
      ref: React.RefObject<HTMLInputElement | null>;
      inOptional?: boolean;
    }> = [
      { key: "first_name", ref: firstNameRef },
      { key: "phone", ref: phoneRef },
      { key: "email", ref: emailRef },
      {
        key: "preferred_start_date",
        ref: startDateRef,
        inOptional: values.request_type === "membership",
      },
      { key: "dob", ref: dobRef, inOptional: true },
      {
        key: "emergency_contact_phone",
        ref: emergencyPhoneRef,
        inOptional: true,
      },
    ];

    for (const item of orderedInvalid) {
      const msg = nextErrors[item.key];
      if (msg) {
        if (item.inOptional && !optionalOpen) {
          setOptionalOpen(true);
          requestAnimationFrame(() => item.ref.current?.focus());
        } else {
          item.ref.current?.focus();
        }
        setAnnouncement(msg);
        return;
      }
    }

    setIndemnityAccepted(false);
    setSubmitError(null);
    const dialog = indemnityDialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeIndemnityModal = () => {
    if (isSubmitting) return;
    const dialog = indemnityDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIndemnityAccepted(false);
  };

  const confirmAndSubmit = async () => {
    if (isSubmitting || !indemnityAccepted) return;

    setIsSubmitting(true);
    setSubmitError(null);
    setAnnouncement("Submitting your request...");

    const result = await submitMemberRequest(values);

    setIsSubmitting(false);

    const dialog = indemnityDialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIndemnityAccepted(false);

    if (result.ok) {
      setSuccessMessage(result.message);
      setAnnouncement(result.message);
    } else {
      setSubmitError(result.message);
      setAnnouncement(result.message);
    }
  };

  const resetForAnother = () => {
    setValues((prev) => ({
      ...INITIAL_VALUES,
      request_type: prev.request_type,
    }));
    setErrors({});
    setTouched({});
    setSubmitError(null);
    setSuccessMessage(null);
  };

  const isTrial = values.request_type === "trial";
  const todayIso = getTodayIsoDate();

  return (
    <div className="bg-[#151515] p-6 sm:p-10">
      <div className="visually-hidden" aria-live="polite" role="status">
        {announcement}
      </div>

      <p className="font-mono-tech text-[0.7rem] tracking-[0.24em] text-accent uppercase">
        {eyebrow}
      </p>
      <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white uppercase sm:text-4xl">
        {heading}
      </h3>
      <p className="mt-2 text-sm text-[#A0A0A0]">{subheading}</p>

      {successMessage ? (
        <div
          role="status"
          className="mt-8 border border-accent/50 bg-[#080808] p-6 sm:p-8"
        >
          <div className="flex items-start gap-3.5">
            <CheckCircle2
              aria-hidden="true"
              className="mt-0.5 h-6 w-6 shrink-0 text-accent"
            />
            <div>
              <h4 className="font-display text-2xl font-bold tracking-wide text-white uppercase sm:text-3xl">
                {isTrial ? "Free Trial Request Submitted" : "Membership Request Submitted"}
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-[#D4D4D4] sm:text-base">
                {successMessage}
              </p>
              {isTrial && (
                <p className="mt-3 inline-flex items-center gap-2 border border-accent/30 bg-[#151515] px-3 py-1.5 font-mono-tech text-[0.68rem] tracking-[0.14em] text-accent uppercase">
                  <Clock aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>1-Day Free Trial Requested</span>
                </p>
              )}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={resetForAnother}
                  className="border border-white/25 px-5 py-2.5 font-mono-tech text-xs tracking-[0.18em] text-white uppercase transition-colors hover:border-accent hover:text-accent"
                >
                  Submit Another Request
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Accessible Tab Switcher */}
          <div
            role="tablist"
            aria-label="Registration type"
            className="mt-7 grid grid-cols-2 border border-white/15 bg-[#080808]"
          >
            <button
              ref={membershipTabRef}
              type="button"
              role="tab"
              id={`${uid}-tab-membership`}
              aria-selected={!isTrial}
              tabIndex={!isTrial ? 0 : -1}
              onClick={() => selectTab("membership")}
              onKeyDown={handleTabKeyDown}
              className={`relative min-h-12 px-4 py-3 text-center font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                !isTrial
                  ? "bg-[#1c1c1c] text-accent after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-accent"
                  : "text-[#A0A0A0] hover:text-white"
              }`}
            >
              Join Membership
            </button>
            <button
              ref={trialTabRef}
              type="button"
              role="tab"
              id={`${uid}-tab-trial`}
              aria-selected={isTrial}
              tabIndex={isTrial ? 0 : -1}
              onClick={() => selectTab("trial")}
              onKeyDown={handleTabKeyDown}
              className={`relative min-h-12 border-l border-white/15 px-4 py-3 text-center font-mono-tech text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                isTrial
                  ? "bg-[#1c1c1c] text-accent after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-accent"
                  : "text-[#A0A0A0] hover:text-white"
              }`}
            >
              Book Free Trial
            </button>
          </div>

          {/* One-Day Free Trial Notice */}
          {isTrial && (
            <div className="mt-5 flex items-start gap-3 border border-accent/45 bg-[#080808] p-4">
              <Sparkles
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-accent"
              />
              <div>
                <p className="font-mono-tech text-xs font-bold tracking-[0.16em] text-accent uppercase">
                  1-Day Free Trial Pass
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#D4D4D4]">
                  Your complimentary free trial is valid for{" "}
                  <strong className="text-white">exactly 1 day</strong> of full
                  warehouse floor &amp; imported equipment access.
                </p>
              </div>
            </div>
          )}

          {/* API / Network Error Banner */}
          {submitError && (
            <div
              role="alert"
              className="mt-5 flex items-start gap-3 border border-[#ff5a5f]/70 bg-[#ff5a5f]/10 p-4 text-sm text-[#ffb4b6]"
            >
              <AlertCircle
                aria-hidden="true"
                className="mt-0.5 h-4 w-4 shrink-0 text-[#ff5a5f]"
              />
              <span>{submitError}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-labelledby={
              isTrial ? `${uid}-tab-trial` : `${uid}-tab-membership`
            }
            className="mt-6 space-y-5"
          >
            {/* First Name & Last Name */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${uid}-first-name`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  First Name <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <input
                  ref={firstNameRef}
                  id={`${uid}-first-name`}
                  name="first_name"
                  type="text"
                  required
                  autoComplete="given-name"
                  enterKeyHint="next"
                  value={values.first_name}
                  onChange={(e) =>
                    handleFieldChange("first_name", e.target.value)
                  }
                  onBlur={(e) => handleFieldBlur("first_name", e.target.value)}
                  aria-invalid={errors.first_name ? "true" : "false"}
                  aria-describedby={
                    errors.first_name ? `${uid}-first-name-error` : undefined
                  }
                  className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${
                    errors.first_name
                      ? "user-invalid-fallback border-[#ff5a5f]"
                      : "border-white/20 focus:border-accent"
                  }`}
                  placeholder="First name"
                />
                {errors.first_name && (
                  <p
                    id={`${uid}-first-name-error`}
                    className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                  >
                    <AlertCircle
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{errors.first_name}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${uid}-last-name`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Last Name
                </label>
                <input
                  id={`${uid}-last-name`}
                  name="last_name"
                  type="text"
                  autoComplete="family-name"
                  enterKeyHint="next"
                  value={values.last_name}
                  onChange={(e) =>
                    handleFieldChange("last_name", e.target.value)
                  }
                  className="guha-input min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
                  placeholder="Last name (optional)"
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor={`${uid}-phone`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Phone / WhatsApp{" "}
                  <span aria-hidden="true" className="text-accent">*</span>
                </label>
                <input
                  ref={phoneRef}
                  id={`${uid}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  autoComplete="tel"
                  enterKeyHint="next"
                  value={values.phone}
                  onChange={(e) => handleFieldChange("phone", e.target.value)}
                  onBlur={(e) => handleFieldBlur("phone", e.target.value)}
                  aria-invalid={errors.phone ? "true" : "false"}
                  aria-describedby={
                    errors.phone ? `${uid}-phone-error` : undefined
                  }
                  className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${
                    errors.phone
                      ? "user-invalid-fallback border-[#ff5a5f]"
                      : "border-white/20 focus:border-accent"
                  }`}
                  placeholder="10-digit mobile number"
                />
                {errors.phone && (
                  <p
                    id={`${uid}-phone-error`}
                    className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                  >
                    <AlertCircle
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{errors.phone}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${uid}-email`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Email
                </label>
                <input
                  ref={emailRef}
                  id={`${uid}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  enterKeyHint="next"
                  value={values.email}
                  onChange={(e) => handleFieldChange("email", e.target.value)}
                  onBlur={(e) => handleFieldBlur("email", e.target.value)}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={
                    errors.email ? `${uid}-email-error` : undefined
                  }
                  className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] ${
                    errors.email
                      ? "user-invalid-fallback border-[#ff5a5f]"
                      : "border-white/20 focus:border-accent"
                  }`}
                  placeholder="you@example.com (optional)"
                />
                {errors.email && (
                  <p
                    id={`${uid}-email-error`}
                    className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                  >
                    <AlertCircle
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Free Trial Preferred Start Date OR Membership Plan Interest */}
            {isTrial ? (
              <div>
                <label
                  htmlFor={`${uid}-start-date`}
                  className="mb-2 flex items-center gap-2 font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  <Calendar aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                  <span>Preferred Trial Date</span>
                </label>
                <input
                  ref={startDateRef}
                  id={`${uid}-start-date`}
                  name="preferred_start_date"
                  type="date"
                  min={todayIso}
                  value={values.preferred_start_date}
                  onChange={(e) =>
                    handleFieldChange("preferred_start_date", e.target.value)
                  }
                  onBlur={(e) =>
                    handleFieldBlur("preferred_start_date", e.target.value)
                  }
                  aria-invalid={errors.preferred_start_date ? "true" : "false"}
                  aria-describedby={
                    errors.preferred_start_date
                      ? `${uid}-start-date-error`
                      : undefined
                  }
                  className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white ${
                    errors.preferred_start_date
                      ? "user-invalid-fallback border-[#ff5a5f]"
                      : "border-white/20 focus:border-accent"
                  }`}
                />
                {errors.preferred_start_date && (
                  <p
                    id={`${uid}-start-date-error`}
                    className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                  >
                    <AlertCircle
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0"
                    />
                    <span>{errors.preferred_start_date}</span>
                  </p>
                )}
              </div>
            ) : (
              <div>
                <label
                  htmlFor={`${uid}-plan-interest`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Preferred Plan (Optional)
                </label>
                <select
                  id={`${uid}-plan-interest`}
                  name="plan_interest_label"
                  value={values.plan_interest_label}
                  onChange={(e) =>
                    handleFieldChange("plan_interest_label", e.target.value)
                  }
                  className="min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white focus:border-accent"
                >
                  <option value="">No preference / Discuss at gym</option>
                  <optgroup label="Membership Packages">
                    {MEMBERSHIP_PLANS.map((plan) => (
                      <option key={plan.id} value={`Membership: ${plan.tier}`}>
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
                  <optgroup label="Day Pass">
                    {SPECIAL_PACKAGES.filter((pkg) => pkg.id === "day-pass").map(
                      (pkg) => (
                        <option key={pkg.id} value={pkg.title}>
                          {pkg.title} ({pkg.duration} — {pkg.price})
                        </option>
                      )
                    )}
                  </optgroup>
                </select>
              </div>
            )}

            {/* Toggle for Optional Details (Always collapsible on Trial; collapsed on home page, expanded on /register Membership) */}
            {(!defaultExpandedOptional || isTrial) && (
              <div className="border-t border-white/10 pt-4">
                <button
                  type="button"
                  aria-expanded={optionalOpen}
                  aria-controls={`${uid}-optional-panel`}
                  onClick={() => setOptionalOpen((prev) => !prev)}
                  className="flex min-h-11 w-full items-center justify-between border border-white/15 bg-[#080808] px-4 py-2.5 font-mono-tech text-xs tracking-[0.16em] text-[#D4D4D4] uppercase transition-colors hover:border-accent/60 hover:text-white"
                >
                  <span>
                    {optionalOpen
                      ? "Hide Optional Profile & Health Details"
                      : isTrial
                        ? "Add Optional Profile & Health Details"
                        : "Add Optional Profile, Goals & Emergency Details"}
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-accent transition-transform duration-200 ${
                      optionalOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
              </div>
            )}

            {/* Optional Details Section */}
            <div
              id={`${uid}-optional-panel`}
              hidden={!optionalOpen}
              className="space-y-5 border-t border-white/10 pt-5"
            >
              {/* Preferred Start Date for Membership + Gender + DOB */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {!isTrial && (
                  <div>
                    <label
                      htmlFor={`${uid}-start-date-membership`}
                      className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                    >
                      Preferred Start Date
                    </label>
                    <input
                      ref={startDateRef}
                      id={`${uid}-start-date-membership`}
                      name="preferred_start_date"
                      type="date"
                      min={todayIso}
                      value={values.preferred_start_date}
                      onChange={(e) =>
                        handleFieldChange(
                          "preferred_start_date",
                          e.target.value
                        )
                      }
                      onBlur={(e) =>
                        handleFieldBlur("preferred_start_date", e.target.value)
                      }
                      aria-invalid={
                        errors.preferred_start_date ? "true" : "false"
                      }
                      aria-describedby={
                        errors.preferred_start_date
                          ? `${uid}-start-date-membership-error`
                          : undefined
                      }
                      className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white ${
                        errors.preferred_start_date
                          ? "user-invalid-fallback border-[#ff5a5f]"
                          : "border-white/20 focus:border-accent"
                      }`}
                    />
                    {errors.preferred_start_date && (
                      <p
                        id={`${uid}-start-date-membership-error`}
                        className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                      >
                        <AlertCircle
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                        <span>{errors.preferred_start_date}</span>
                      </p>
                    )}
                  </div>
                )}

                <div>
                  <label
                    htmlFor={`${uid}-gender`}
                    className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                  >
                    Gender
                  </label>
                  <select
                    id={`${uid}-gender`}
                    name="gender"
                    value={values.gender}
                    onChange={(e) =>
                      handleFieldChange("gender", e.target.value)
                    }
                    className="min-h-12 w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white focus:border-accent"
                  >
                    {GENDER_OPTIONS.map((opt) => (
                      <option key={opt.value || "empty"} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor={`${uid}-dob`}
                    className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                  >
                    Date of Birth
                  </label>
                  <input
                    ref={dobRef}
                    id={`${uid}-dob`}
                    name="dob"
                    type="date"
                    max={todayIso}
                    value={values.dob}
                    onChange={(e) => handleFieldChange("dob", e.target.value)}
                    onBlur={(e) => handleFieldBlur("dob", e.target.value)}
                    aria-invalid={errors.dob ? "true" : "false"}
                    aria-describedby={
                      errors.dob ? `${uid}-dob-error` : undefined
                    }
                    className={`guha-input min-h-12 w-full border bg-[#080808] px-4 py-3 text-base text-white ${
                      errors.dob
                        ? "user-invalid-fallback border-[#ff5a5f]"
                        : "border-white/20 focus:border-accent"
                    }`}
                  />
                  {errors.dob && (
                    <p
                      id={`${uid}-dob-error`}
                      className="mt-2 flex items-center gap-2 text-xs text-[#ff8a8e]"
                    >
                      <AlertCircle
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0"
                      />
                      <span>{errors.dob}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor={`${uid}-address`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Address
                </label>
                <textarea
                  id={`${uid}-address`}
                  name="address"
                  rows={2}
                  autoComplete="street-address"
                  value={values.address}
                  onChange={(e) => handleFieldChange("address", e.target.value)}
                  className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
                  placeholder="Street, locality, Bengaluru"
                />
              </div>

              {/* Fitness Goals (Multi-Select — Membership only) */}
              {!isTrial && (
                <fieldset>
                  <legend className="mb-3 font-mono-tech text-xs tracking-[0.18em] text-white uppercase">
                    Fitness Goals (Select all that apply)
                  </legend>
                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {FITNESS_GOALS.map((goal) => {
                      const checked = values.goals.includes(goal);
                      const goalId = `${uid}-goal-${goal
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")}`;
                      return (
                        <label
                          key={goal}
                          htmlFor={goalId}
                          className={`flex min-h-11 cursor-pointer items-center gap-3 border px-3.5 py-2.5 text-sm transition-colors ${
                            checked
                              ? "border-accent/70 bg-[#080808] text-white"
                              : "border-white/15 bg-[#080808]/60 text-[#D4D4D4] hover:border-white/30"
                          }`}
                        >
                          <input
                            id={goalId}
                            type="checkbox"
                            name="goals"
                            value={goal}
                            checked={checked}
                            onChange={() => toggleGoal(goal)}
                            className="h-4 w-4 shrink-0 accent-[var(--accent)]"
                          />
                          <span>{goal}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>
              )}

              {/* Medical Notes */}
              <div>
                <label
                  htmlFor={`${uid}-medical-notes`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Medical Notes / Injuries
                </label>
                <textarea
                  id={`${uid}-medical-notes`}
                  name="medical_notes"
                  rows={2}
                  value={values.medical_notes}
                  onChange={(e) =>
                    handleFieldChange("medical_notes", e.target.value)
                  }
                  className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
                  placeholder="Any injuries, conditions, or trainer considerations (optional)"
                />
              </div>

              {/* Emergency Contact */}
              <fieldset className="space-y-4 border border-white/10 bg-[#080808]/60 p-4">
                <legend className="px-2 font-mono-tech text-[0.7rem] tracking-[0.18em] text-accent uppercase">
                  Emergency Contact (Optional)
                </legend>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor={`${uid}-ec-name`}
                      className="mb-1.5 block font-mono-tech text-[0.68rem] tracking-[0.14em] text-[#D4D4D4] uppercase"
                    >
                      Contact Name
                    </label>
                    <input
                      id={`${uid}-ec-name`}
                      name="emergency_contact_name"
                      type="text"
                      value={values.emergency_contact_name}
                      onChange={(e) =>
                        handleFieldChange(
                          "emergency_contact_name",
                          e.target.value
                        )
                      }
                      className="guha-input min-h-11 w-full border border-white/20 bg-[#080808] px-3 py-2 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
                      placeholder="Full name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-ec-phone`}
                      className="mb-1.5 block font-mono-tech text-[0.68rem] tracking-[0.14em] text-[#D4D4D4] uppercase"
                    >
                      Contact Phone
                    </label>
                    <input
                      ref={emergencyPhoneRef}
                      id={`${uid}-ec-phone`}
                      name="emergency_contact_phone"
                      type="tel"
                      inputMode="tel"
                      value={values.emergency_contact_phone}
                      onChange={(e) =>
                        handleFieldChange(
                          "emergency_contact_phone",
                          e.target.value
                        )
                      }
                      onBlur={(e) =>
                        handleFieldBlur(
                          "emergency_contact_phone",
                          e.target.value
                        )
                      }
                      aria-invalid={
                        errors.emergency_contact_phone ? "true" : "false"
                      }
                      aria-describedby={
                        errors.emergency_contact_phone
                          ? `${uid}-ec-phone-error`
                          : undefined
                      }
                      className={`guha-input min-h-11 w-full border bg-[#080808] px-3 py-2 text-base text-white placeholder:text-[#6B6B6B] ${
                        errors.emergency_contact_phone
                          ? "user-invalid-fallback border-[#ff5a5f]"
                          : "border-white/20 focus:border-accent"
                      }`}
                      placeholder="10-digit phone"
                    />
                    {errors.emergency_contact_phone && (
                      <p
                        id={`${uid}-ec-phone-error`}
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-[#ff8a8e]"
                      >
                        <AlertCircle
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        />
                        <span>{errors.emergency_contact_phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${uid}-ec-relation`}
                      className="mb-1.5 block font-mono-tech text-[0.68rem] tracking-[0.14em] text-[#D4D4D4] uppercase"
                    >
                      Relation
                    </label>
                    <input
                      id={`${uid}-ec-relation`}
                      name="emergency_contact_relation"
                      type="text"
                      value={values.emergency_contact_relation}
                      onChange={(e) =>
                        handleFieldChange(
                          "emergency_contact_relation",
                          e.target.value
                        )
                      }
                      className="guha-input min-h-11 w-full border border-white/20 bg-[#080808] px-3 py-2 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
                      placeholder="e.g. Spouse, Parent"
                    />
                  </div>
                </div>
              </fieldset>

              {/* Additional Notes */}
              <div>
                <label
                  htmlFor={`${uid}-notes`}
                  className="mb-2 block font-mono-tech text-xs tracking-[0.18em] text-white uppercase"
                >
                  Additional Notes
                </label>
                <textarea
                  id={`${uid}-notes`}
                  name="notes"
                  rows={3}
                  value={values.notes}
                  onChange={(e) => handleFieldChange("notes", e.target.value)}
                  className="w-full border border-white/20 bg-[#080808] px-4 py-3 text-base text-white placeholder:text-[#6B6B6B] focus:border-accent"
                  placeholder="Preferred training time, questions, or anything else you'd like us to know..."
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              data-magnetic="true"
              className="group inline-flex min-h-13 w-full items-center justify-center gap-3 bg-accent px-7 py-4 text-xs font-bold tracking-[0.22em] text-accent-ink uppercase transition-all duration-300 hover:bg-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    aria-hidden="true"
                    className="h-4 w-4 animate-spin"
                  />
                  <span>Submitting...</span>
                </>
              ) : (
                <>
                  <span>
                    {isTrial
                      ? "Book 1-Day Free Trial"
                      : "Submit Membership Request"}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </>
              )}
            </button>
          </form>
        </>
      )}

      {/* Indemnity & Terms Consent Modal */}
      <dialog
        ref={indemnityDialogRef}
        data-lenis-prevent
        aria-labelledby={`${uid}-indemnity-title`}
        onCancel={(e) => {
          if (isSubmitting) {
            e.preventDefault();
          } else {
            setIndemnityAccepted(false);
          }
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-2xl border border-white/20 bg-[#151515] p-0 text-white shadow-2xl backdrop:bg-[#080808]/85 backdrop:backdrop-blur-sm"
      >
        <div className="flex max-h-[85dvh] flex-col">
          <div className="flex items-start justify-between gap-4 border-b border-white/10 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <ShieldCheck
                aria-hidden="true"
                className="h-5 w-5 shrink-0 text-accent"
              />
              <div>
                <p className="font-mono-tech text-[0.65rem] tracking-[0.22em] text-accent uppercase">
                  Mandatory Declaration
                </p>
                <h4
                  id={`${uid}-indemnity-title`}
                  className="font-display mt-0.5 text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl"
                >
                  Indemnity &amp; Terms
                </h4>
              </div>
            </div>
            <button
              type="button"
              onClick={closeIndemnityModal}
              disabled={isSubmitting}
              aria-label="Go back to registration form"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 bg-[#080808] text-[#A0A0A0] transition-colors hover:border-accent hover:text-white disabled:opacity-50"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>

          <div
            data-lenis-prevent
            className="space-y-4 overflow-y-auto overscroll-contain px-6 py-5 text-sm leading-relaxed text-[#D4D4D4] sm:px-8"
          >
            <p>
              I hereby declare that I am voluntarily participating in the
              fitness programs and training activities at Guha Fitness. I confirm
              that I am physically fit and do not have any medical condition
              that prevents me from performing exercise or physical activity.
            </p>
            <p>
              I understand that activities such as weight training, functional
              training, HIIT, and combat sports may involve risk of injury. I
              agree to follow all gym rules and the instructions given by
              trainers and staff.
            </p>
            <p>
              I take full responsibility for my health and safety while using
              the facilities at Guha Fitness. The gym management, trainers, and
              staff will not be responsible for any injury, accident, loss, or
              damage that may occur during my workout or while using gym
              equipment.
            </p>
            <p>
              I agree to inform the gym management if I have any medical
              condition, injury, or health issue before starting training.
            </p>

            <div className="border-t border-white/10 pt-4">
              <p className="font-mono-tech text-xs font-bold tracking-[0.18em] text-accent uppercase">
                TERMS &amp; CONDITIONS
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[#D4D4D4]">
                <li>Membership fees are non-refundable and non-transferable.</li>
                <li>Members are responsible for their personal belongings.</li>
                <li>
                  Management is not responsible for injuries during workouts.
                </li>
                <li>
                  Membership may be cancelled for violation of gym rules.
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 bg-[#080808] px-6 py-5 sm:px-8">
            <label
              htmlFor={`${uid}-indemnity-consent`}
              className="flex cursor-pointer items-start gap-3 text-sm text-white"
            >
              <input
                id={`${uid}-indemnity-consent`}
                type="checkbox"
                checked={indemnityAccepted}
                onChange={(e) => setIndemnityAccepted(e.target.checked)}
                disabled={isSubmitting}
                className="mt-0.5 h-4 w-4 shrink-0 accent-[var(--accent)]"
              />
              <span>
                I have read, understood, and consent to the above Indemnity
                Declaration and Terms &amp; Conditions.
              </span>
            </label>

            <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeIndemnityModal}
                disabled={isSubmitting}
                className="inline-flex min-h-11 items-center justify-center border border-white/25 px-6 py-2.5 font-mono-tech text-xs font-semibold tracking-[0.18em] text-white uppercase transition-colors hover:border-white hover:bg-white/5 disabled:opacity-50"
              >
                Go Back
              </button>
              <button
                type="button"
                onClick={confirmAndSubmit}
                disabled={!indemnityAccepted || isSubmitting}
                className="inline-flex min-h-11 items-center justify-center gap-2 bg-accent px-6 py-2.5 font-mono-tech text-xs font-bold tracking-[0.18em] text-accent-ink uppercase transition-all hover:bg-white disabled:cursor-not-allowed disabled:opacity-45"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      aria-hidden="true"
                      className="h-4 w-4 animate-spin"
                    />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>I Consent &amp; Submit</span>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
