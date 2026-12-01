"use client";

import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import {
  categories,
  extraHourPrice,
  formatPrice,
  getQuote,
  maxExtraHours,
  minimumNoticeHours,
  timeWindows,
  type CategoryId,
} from "@/data/vflight";
import type { Suburb } from "@/lib/suburbs";
import { validateBooking } from "@/lib/validation";
import FormField from "./FormField";
import ServiceArea from "./ServiceArea";
import { useFormSubmit } from "./useFormSubmit";

const toggleLabels: Record<CategoryId, string> = {
  professional: "Professional Pilot Training",
  private: "Joy Flight / Private Hire",
};

const button =
  "inline-flex min-h-12 w-full items-center justify-center rounded-lg px-6 py-3 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-60";

const reassurance = [
  "No payment required right now.",
  "We'll call or SMS you to confirm your slot.",
  "A secure Square payment link (card and Afterpay accepted) is sent on confirmation.",
];

function Step({ number, title, children }: { number: number; title: string; children: React.ReactNode }) {
  const id = `step-${number}`;
  return (
    <section aria-labelledby={id} className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
      <h2 id={id} className="mb-5 flex items-center gap-3 text-2xl font-semibold text-slate-900">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-base text-white">
          {number}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function BookingEstimator({ initialCategory = "professional" }: { initialCategory?: CategoryId }) {
  const [category, setCategory] = useState<CategoryId>(initialCategory);
  const [optionId, setOptionId] = useState(categories[initialCategory].options[0].id);
  const [suburb, setSuburb] = useState<Suburb | null>(null);
  const [extraHours, setExtraHours] = useState(0);
  const { errors, status, submit, reset } = useFormSubmit("/api/booking");

  const quote = getQuote(category, optionId, suburb?.outside ?? false, extraHours)!;
  const awaitingSuburb = quote.option.mobile && !suburb;
  const travel = awaitingSuburb ? "Choose a suburb" : formatPrice(quote.fee);

  function chooseCategory(next: CategoryId) {
    setCategory(next);
    const options = categories[next].options;
    if (!options.some((o) => o.id === optionId)) setOptionId(options[0].id);
  }

  if (status === "sent") {
    return (
      <div role="status" className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <CircleCheck className="mx-auto size-12 text-green-700" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold text-slate-900">Booking request received</h2>
        <p className="mt-2">This is a request, not a confirmed booking. We will contact you to confirm the time and arrange payment.</p>
        <p className="mt-6">
          {categories[category].label} · {quote.option.label}
        </p>
        <p className="mt-1 text-3xl font-bold text-slate-900 tabular-nums">{formatPrice(quote.total)}</p>
        <button type="button" className={`${button} mt-8 bg-blue-600 text-white hover:bg-blue-700`} onClick={reset}>
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="grid items-start gap-6 lg:grid-cols-12"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fields = Object.fromEntries(new FormData(form));
        void submit(form, { ...fields, category, optionId, suburb: suburb?.label ?? "", extraHours: quote.hours }, validateBooking);
      }}
    >
      <div className="min-w-0 space-y-6 lg:col-span-8">
        <Step number={1} title="Choose experience and duration">
          <fieldset>
            <legend className="sr-only">Experience</legend>
            <div className="grid gap-1 rounded-xl bg-slate-100 p-1 sm:grid-cols-2">
              {(Object.keys(categories) as CategoryId[]).map((id) => (
                <label
                  key={id}
                  className="flex min-h-11 cursor-pointer items-center justify-center rounded-lg px-3 text-center text-sm font-bold text-slate-700 has-checked:bg-white has-checked:text-blue-700 has-checked:shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-blue-600"
                >
                  <input
                    type="radio"
                    name="categoryChoice"
                    className="sr-only"
                    checked={category === id}
                    onChange={() => chooseCategory(id)}
                  />
                  {toggleLabels[id]}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="sr-only">Package</legend>
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {categories[category].options.map((o) => (
                <label
                  key={o.id}
                  className="flex cursor-pointer flex-col rounded-xl border-2 border-slate-200 p-4 hover:border-slate-400 has-checked:border-blue-600 has-checked:bg-blue-50"
                >
                  <span className="flex items-start justify-between gap-2">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-bold ${o.mobile ? "bg-blue-100 text-blue-800" : "bg-slate-200 text-slate-800"}`}
                    >
                      {o.mobile ? "We Come to You" : "Come to Us"}
                    </span>
                    <input
                      type="radio"
                      name="sessionChoice"
                      className="mt-1 accent-blue-600"
                      checked={optionId === o.id}
                      onChange={() => setOptionId(o.id)}
                    />
                  </span>
                  <span className="mt-3 font-bold text-slate-900">{o.label}</span>
                  <span className="text-sm">{o.detail}</span>
                  <span className="mt-auto pt-3 text-2xl font-bold text-slate-900 tabular-nums">{formatPrice(o.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {quote.option.extendable && (
            <label className="mt-5 block max-w-xs text-sm font-medium text-slate-900">
              Additional hours ({formatPrice(extraHourPrice)} each)
              <select className="field field-light" value={extraHours} onChange={(e) => setExtraHours(Number(e.target.value))}>
                {Array.from({ length: maxExtraHours + 1 }, (_, n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          )}
        </Step>

        <Step number={2} title="Where do we set up?">
          <ServiceArea mobile={quote.option.mobile} suburb={suburb} onSuburbChange={setSuburb} errors={errors} />
        </Step>

        <Step number={3} title="Your details and preferred time">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField name="name" label="Full Name" error={errors.name} light>
              {(c) => <input {...c} type="text" autoComplete="name" required />}
            </FormField>
            <FormField name="email" label="Email" error={errors.email} light>
              {(c) => <input {...c} type="email" autoComplete="email" required />}
            </FormField>
            <FormField name="phone" label="Phone" error={errors.phone} light>
              {(c) => <input {...c} type="tel" autoComplete="tel" required />}
            </FormField>
            <FormField name="preferredDate" label="Preferred Date" error={errors.preferredDate} light>
              {(c) => <input {...c} type="date" required />}
            </FormField>
            <FormField name="timeWindow" label="Preferred Time Window" error={errors.timeWindow} light>
              {(c) => (
                <select {...c} defaultValue="Flexible">
                  {timeWindows.map((w) => (
                    <option key={w}>{w}</option>
                  ))}
                </select>
              )}
            </FormField>
            <div className="sm:col-span-2">
              <FormField name="notes" label="Experience Level / Notes" error={errors.notes} optional light>
                {(c) => <textarea {...c} rows={4} maxLength={2000} placeholder="Licence or experience, aircraft type, package, parking access." />}
              </FormField>
            </div>
          </div>
        </Step>
      </div>

      <aside aria-label="Booking summary" className="space-y-4 lg:sticky lg:top-28 lg:col-span-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/70 sm:p-6">
          <h2 className="text-2xl font-semibold text-slate-900">Booking summary</h2>
          <dl aria-live="polite" className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt>
                <span className="block font-bold text-slate-900">{toggleLabels[category]}</span>
                {quote.option.label}
              </dt>
              <dd className="text-slate-900 tabular-nums">{formatPrice(quote.option.price)}</dd>
            </div>
            {quote.hours > 0 && (
              <div className="flex justify-between gap-4">
                <dt>Additional hours × {quote.hours}</dt>
                <dd className="text-slate-900 tabular-nums">{formatPrice(quote.extra)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt>
                <span className="block">{quote.option.mobile ? suburb?.label ?? "Location" : "VFLIGHT Brisbane Base"}</span>
                Travel fee
              </dt>
              <dd className="self-end text-slate-900 tabular-nums">{travel}</dd>
            </div>
            <div className="flex items-end justify-between gap-4 border-t border-slate-200 pt-4">
              <dt className="font-bold text-slate-900">
                Estimated Total (AUD)
                {awaitingSuburb && <span className="block text-xs font-normal text-slate-600">Before any travel fee</span>}
              </dt>
              <dd className="text-4xl font-bold text-slate-900 tabular-nums">{formatPrice(quote.total)}</dd>
            </div>
          </dl>
          {Object.keys(errors).length > 0 && (
            <p role="alert" className="mt-4 text-sm text-red-700">
              {errors.form ?? errors.optionId ?? "Please check the highlighted fields."}
            </p>
          )}
          <button type="submit" className={`${button} mt-5 bg-blue-600 text-white hover:bg-blue-700`} disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Submit Booking Request"}
          </button>
        </div>
        <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 text-sm text-slate-700">
          <h3 className="text-lg font-semibold text-slate-900">Payment and confirmation</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            {reassurance.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <p className="mt-3 text-xs">
            Prices include GST. Book at least {minimumNoticeHours} hours ahead.{" "}
            <Link href="/terms-and-conditions" className="font-bold text-blue-700 underline">
              Terms and conditions
            </Link>{" "}
            apply.
          </p>
        </div>
      </aside>
    </form>
  );
}
