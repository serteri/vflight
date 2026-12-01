import {
  categories,
  getQuote,
  isCategoryId,
  minimumNoticeHours,
  places,
  timeWindows,
  type CategoryId,
} from "@/data/vflight";

export type Errors = Record<string, string>;
type Result<T> = { ok: true; data: T } | { ok: false; errors: Errors };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{8,20}$/;

function text(input: Record<string, unknown>, key: string) {
  const value = input[key];
  return typeof value === "string" ? value.trim() : "";
}

function asRecord(input: unknown): Record<string, unknown> {
  return typeof input === "object" && input !== null ? (input as Record<string, unknown>) : {};
}

/** Brisbane time `hoursAhead` from now as "YYYY-MM-DDTHH:mm" (Queensland is UTC+10 all year). */
export function brisbaneTime(hoursAhead = 0) {
  return new Date(Date.now() + (10 + hoursAhead) * 60 * 60 * 1000).toISOString().slice(0, 16);
}

function checkEmail(email: string, errors: Errors) {
  if (email.length > 200 || !EMAIL.test(email)) errors.email = "Enter a valid email address.";
}

export type Booking = {
  category: CategoryId;
  optionId: string;
  outsideRadius: boolean;
  extraHours: number;
  name: string;
  email: string;
  phone: string;
  area: string;
  address: string;
  preferredDate: string;
  timeWindow: string;
  notes: string;
};

export function validateBooking(input: unknown): Result<Booking> {
  const raw = asRecord(input);
  const errors: Errors = {};
  const category = raw.category;
  const optionId = text(raw, "optionId");
  const extraHours = typeof raw.extraHours === "number" ? raw.extraHours : 0;
  const name = text(raw, "name");
  const email = text(raw, "email");
  const phone = text(raw, "phone");
  const area = text(raw, "area");
  const address = text(raw, "address");
  const preferredDate = text(raw, "preferredDate");
  const timeWindow = text(raw, "timeWindow");
  const notes = text(raw, "notes");

  const option = isCategoryId(category) ? categories[category].options.find((o) => o.id === optionId) : undefined;
  const place = option?.mobile ? places.find((p) => p.name === area) : undefined;
  // The surcharge always follows the chosen area; it is never accepted from the client.
  const outsideRadius = place?.outside ?? false;

  if (!isCategoryId(category) || !getQuote(category, optionId, outsideRadius, extraHours)) {
    errors.optionId = "Choose a session option.";
  }
  if (option?.mobile && !place) errors.area = "Choose the area where we should set up.";
  if (name.length < 2 || name.length > 100) errors.name = "Enter your full name.";
  checkEmail(email, errors);
  if (!PHONE.test(phone)) errors.phone = "Enter a valid phone number.";
  const knownWindow = (timeWindows as readonly string[]).includes(timeWindow);
  if (!knownWindow) errors.timeWindow = "Choose a time window.";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate) || Number.isNaN(Date.parse(preferredDate))) {
    errors.preferredDate = "Choose a preferred date.";
  } else {
    // Latest time in the window that could still be booked.
    const latest = timeWindow === "Morning" ? "12:00" : "17:00";
    if (`${preferredDate}T${latest}` < brisbaneTime(minimumNoticeHours)) {
      errors.preferredDate = `Bookings must be at least ${minimumNoticeHours} hours in advance.`;
    }
  }
  if (address.length > 200) errors.address = "Keep the address under 200 characters.";
  if (notes.length > 2000) errors.notes = "Keep notes under 2000 characters.";

  if (Object.keys(errors).length > 0 || !isCategoryId(category)) return { ok: false, errors };
  return {
    ok: true,
    data: {
      category,
      optionId,
      outsideRadius,
      extraHours,
      name,
      email,
      phone,
      area: place?.name ?? "",
      address,
      preferredDate,
      timeWindow,
      notes,
    },
  };
}

export type ContactMessage = { name: string; email: string; phone: string; message: string };

export function validateContact(input: unknown): Result<ContactMessage> {
  const raw = asRecord(input);
  const errors: Errors = {};
  const name = text(raw, "name");
  const email = text(raw, "email");
  const phone = text(raw, "phone");
  const message = text(raw, "message");

  if (name.length > 100) errors.name = "Keep your name under 100 characters.";
  checkEmail(email, errors);
  if (phone && !PHONE.test(phone)) errors.phone = "Enter a valid phone number or leave it blank.";
  if (message.length < 10 || message.length > 3000) {
    errors.message = "Write a message between 10 and 3000 characters.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };
  return { ok: true, data: { name, email, phone, message } };
}
