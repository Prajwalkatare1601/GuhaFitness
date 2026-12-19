export type RequestType = "membership" | "trial";

export const SUBMIT_MEMBER_REQUEST_URL =
  "https://ihozibniosrmupujveht.supabase.co/functions/v1/submit-member-request";

export const GENDER_OPTIONS = [
  { value: "", label: "Select gender (optional)" },
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" },
  { value: "prefer_not_to_say", label: "Prefer not to say" },
] as const;

export const FITNESS_GOALS = [
  "Weight Loss / Fat Loss",
  "Muscle Gain & Hypertrophy",
  "Strength & Conditioning",
  "Hyrox / CrossFit",
  "HIIT & Endurance",
  "Personal Transformation",
  "General Fitness & Mobility",
] as const;

export interface MemberRequestFormValues {
  request_type: RequestType;
  first_name: string;
  last_name: string;
  phone: string;
  email: string;
  gender: string;
  dob: string;
  address: string;
  goals: string[];
  medical_notes: string;
  emergency_contact_name: string;
  emergency_contact_phone: string;
  emergency_contact_relation: string;
  preferred_plan_id: string;
  plan_interest_label: string;
  preferred_start_date: string;
  notes: string;
}

export interface MemberRequestPayload {
  request_type: RequestType;
  first_name: string;
  phone: string;
  gym_id: string;
  source: "website";
  requested_trial_days?: 1;
  last_name?: string;
  email?: string;
  gender?: string;
  dob?: string;
  address?: string;
  goals?: string[];
  medical_notes?: string;
  emergency_contact_name?: string;
  emergency_contact_phone?: string;
  emergency_contact_relation?: string;
  preferred_plan_id?: string;
  preferred_start_date?: string;
  notes?: string;
}

export type SubmissionResult =
  | { ok: true; status: 201; message: string; data?: unknown }
  | {
      ok: false;
      status: number | "network" | "config";
      message: string;
    };

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export function isValidUuid(value: string): boolean {
  return UUID_REGEX.test(value.trim());
}

/**
 * Normalizes Indian / general phone input to digits and strips leading country code (91) or trunk 0
 * when present so 10-digit mobile numbers validate cleanly.
 */
export function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith("0")) {
    return digits.slice(1);
  }
  return digits;
}

export function isValidTenDigitPhone(raw: string): boolean {
  return /^\d{10}$/.test(normalizePhone(raw));
}

export function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw.trim());
}

export function isValidDateString(raw: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return false;
  const [y, m, d] = raw.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getConfiguredGymId(): string {
  return (process.env.NEXT_PUBLIC_GYM_ID ?? "").trim();
}

export function buildMemberRequestPayload(
  values: MemberRequestFormValues,
  gymId: string
): MemberRequestPayload {
  const payload: MemberRequestPayload = {
    request_type: values.request_type,
    first_name: values.first_name.trim(),
    phone: normalizePhone(values.phone),
    gym_id: gymId.trim(),
    source: "website",
  };

  // Free trials are always fixed at exactly 1 day regardless of any client state.
  if (values.request_type === "trial") {
    payload.requested_trial_days = 1;
  }

  const lastName = values.last_name.trim();
  if (lastName) payload.last_name = lastName;

  const email = values.email.trim();
  if (email) payload.email = email;

  if (values.gender) payload.gender = values.gender;
  if (values.dob) payload.dob = values.dob;

  const address = values.address.trim();
  if (address) payload.address = address;

  if (values.request_type === "membership" && values.goals.length > 0) {
    payload.goals = [...values.goals];
  }

  const medicalNotes = values.medical_notes.trim();
  if (medicalNotes) payload.medical_notes = medicalNotes;

  const ecName = values.emergency_contact_name.trim();
  if (ecName) payload.emergency_contact_name = ecName;

  const ecPhone = normalizePhone(values.emergency_contact_phone);
  if (values.emergency_contact_phone.trim() && ecPhone) {
    payload.emergency_contact_phone = ecPhone;
  }

  const ecRelation = values.emergency_contact_relation.trim();
  if (ecRelation) payload.emergency_contact_relation = ecRelation;

  if (
    values.preferred_plan_id &&
    isValidUuid(values.preferred_plan_id)
  ) {
    payload.preferred_plan_id = values.preferred_plan_id.trim();
  }

  if (values.preferred_start_date) {
    payload.preferred_start_date = values.preferred_start_date;
  }

  const noteParts: string[] = [];
  if (values.plan_interest_label.trim()) {
    noteParts.push(`Interested Plan: ${values.plan_interest_label.trim()}`);
  }
  if (values.notes.trim()) {
    noteParts.push(values.notes.trim());
  }
  if (noteParts.length > 0) {
    payload.notes = noteParts.join("\n");
  }

  return payload;
}

export async function submitMemberRequest(
  values: MemberRequestFormValues
): Promise<SubmissionResult> {
  const gymId = getConfiguredGymId();
  if (!gymId) {
    return {
      ok: false,
      status: "config",
      message:
        "Registration is temporarily unavailable: NEXT_PUBLIC_GYM_ID is not configured.",
    };
  }

  const payload = buildMemberRequestPayload(values, gymId);

  try {
    const response = await fetch(SUBMIT_MEMBER_REQUEST_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    let body: Record<string, unknown> | null = null;
    try {
      const text = await response.text();
      body = text ? (JSON.parse(text) as Record<string, unknown>) : null;
    } catch {
      body = null;
    }

    if (response.status === 201 || response.ok) {
      return {
        ok: true,
        status: 201,
        message:
          "Your request has been submitted successfully! Our gym team will review your request and contact you shortly.",
        data: body,
      };
    }

    if (response.status === 409) {
      return {
        ok: false,
        status: 409,
        message:
          "An active request already exists for this phone number. Our team will contact you shortly.",
      };
    }

    const apiMessage =
      (typeof body?.error === "string" && body.error) ||
      (typeof body?.message === "string" && body.message) ||
      `Unable to submit your request (HTTP ${response.status}). Please check your details and try again.`;

    return {
      ok: false,
      status: response.status,
      message: apiMessage,
    };
  } catch {
    return {
      ok: false,
      status: "network",
      message:
        "Network error: unable to reach the registration server. Please check your internet connection and try again.",
    };
  }
}
