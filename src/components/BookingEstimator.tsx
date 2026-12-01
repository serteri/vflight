"use client";

import { CircleCheck } from "lucide-react";
import { useState } from "react";
import {
  business,
  categories,
  extraHourPrice,
  formatPrice,
  getQuote,
  maxExtraHours,
  travelFee,
  type CategoryId,
} from "@/data/vflight";
import { validateBooking } from "@/lib/validation";
import FormField from "./FormField";
import RangeMap from "./RangeMap";
import { useFormSubmit } from "./useFormSubmit";

function Choice({
  name,
  checked,
  onChange,
  title,
  detail,
  aside,
  disabled,
}: {
  name: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  detail?: string;
  aside?: string;
  disabled?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded border border-edge bg-deck p-4 hover:border-body has-checked:border-active has-checked:bg-active/10 has-disabled:cursor-not-allowed has-disabled:opacity-50">
      <input type="radio" name={name} checked={checked} onChange={onChange} disabled={disabled} className="accent-active" />
      <span className="flex-1">
        <span className="block font-medium text-ink">{title}</span>
        {detail && <span className="block text-sm text-body">{detail}</span>}
      </span>
      {aside && <span className="font-semibold text-brand">{aside}</span>}
    </label>
  );
}

function Step({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="card">
      <legend className="sr-only">{title}</legend>
      <p aria-hidden className="mb-4 font-display text-xl font-semibold text-ink">
        {title}
      </p>
      {children}
    </fieldset>
  );
}

export default function BookingEstimator({ initialCategory = "professional" }: { initialCategory?: CategoryId }) {
  const [category, setCategory] = useState<CategoryId>(initialCategory);
  const [optionId, setOptionId] = useState(categories[initialCategory].options[0].id);
  const [outside, setOutside] = useState(false);
  const [extraHours, setExtraHours] = useState(0);
  const { errors, status, submit, reset } = useFormSubmit("/api/booking");

  const quote = getQuote(category, optionId, outside, extraHours)!;

  function chooseCategory(next: CategoryId) {
    setCategory(next);
    const options = categories[next].options;
    if (!options.some((o) => o.id === optionId)) setOptionId(options[0].id);
  }

  if (status === "sent") {
    return (
      <div role="status" className="card mx-auto max-w-xl text-center">
        <CircleCheck className="mx-auto size-12 text-brand" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold text-ink">Booking request received</h2>
        <p className="mt-2 text-body">
          This is a request, not a confirmed booking. We will contact you to confirm the time and arrange payment.
        </p>
        <p className="mt-6 tabular-nums text-body">
          {categories[category].label} · {quote.option.label}
        </p>
        <p className="mt-1 tabular-nums text-3xl font-bold text-brand">{formatPrice(quote.total)}</p>
        <button type="button" className="btn btn-secondary mt-8" onClick={reset}>
          Make another request
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="grid items-start gap-6 lg:grid-cols-[1fr_22rem]"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const fields = Object.fromEntries(new FormData(form));
        void submit(form, { ...fields, category, optionId, outsideRadius: quote.fee > 0, extraHours: quote.hours }, validateBooking);
      }}
    >
      <div className="space-y-6">
        <Step title="Who is flying?">
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(categories) as CategoryId[]).map((id) => (
              <Choice
                key={id}
                name="categoryChoice"
                title={categories[id].label}
                checked={category === id}
                onChange={() => chooseCategory(id)}
              />
            ))}
          </div>
        </Step>

        <Step title="Session length">
          <div className="grid gap-3">
            {categories[category].options.map((o) => (
              <Choice
                key={o.id}
                name="sessionChoice"
                title={o.label}
                detail={o.detail}
                aside={formatPrice(o.price)}
                checked={optionId === o.id}
                onChange={() => setOptionId(o.id)}
              />
            ))}
          </div>
          {quote.option.extendable && (
            <label className="mt-4 block text-sm font-medium">
              Additional hours ({formatPrice(extraHourPrice)} each)
              <select className="field" value={extraHours} onChange={(e) => setExtraHours(Number(e.target.value))}>
                {Array.from({ length: maxExtraHours + 1 }, (_, n) => (
                  <option key={n} value={n}>
                    {n}
                  </option>
                ))}
              </select>
            </label>
          )}
        </Step>

        <Step title="Where do we set up?">
          {quote.option.mobile && (
            <div className="mb-4">
              <RangeMap onChange={setOutside} />
            </div>
          )}
          <div className="grid gap-3 sm:grid-cols-2">
            <Choice
              name="locationChoice"
              title={`Within ${business.radiusKm}km of Brisbane CBD`}
              aside="$0"
              disabled={!quote.option.mobile}
              checked={quote.option.mobile && !outside}
              onChange={() => setOutside(false)}
            />
            <Choice
              name="locationChoice"
              title={`Outside ${business.radiusKm}km of Brisbane CBD`}
              aside={`+${formatPrice(travelFee)}`}
              disabled={!quote.option.mobile}
              checked={quote.option.mobile && outside}
              onChange={() => setOutside(true)}
            />
          </div>
          {!quote.option.mobile && (
            <p className="mt-3 text-sm text-body">You are coming to us, so no travel fee applies.</p>
          )}
        </Step>

        <Step title="Your details">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField name="name" label="Full Name" error={errors.name}>
              {(c) => <input {...c} type="text" autoComplete="name" required />}
            </FormField>
            <FormField name="email" label="Email" error={errors.email}>
              {(c) => <input {...c} type="email" autoComplete="email" required />}
            </FormField>
            <FormField name="phone" label="Phone" error={errors.phone}>
              {(c) => <input {...c} type="tel" autoComplete="tel" required />}
            </FormField>
            <FormField name="preferredAt" label="Desired Date & Time (Brisbane)" error={errors.preferredAt}>
              {(c) => <input {...c} type="datetime-local" required />}
            </FormField>
            <FormField name="address" label="Booking Address" error={errors.address}>
              {(c) => <input {...c} type="text" autoComplete="street-address" required />}
            </FormField>
            <div className="sm:col-span-2">
              <FormField name="notes" label="Notes" error={errors.notes} optional>
                {(c) => (
                  <textarea
                    {...c}
                    rows={4}
                    maxLength={2000}
                    placeholder={`Package, aircraft type, parking access. Minimum age is ${business.minimumAge}.`}
                  />
                )}
              </FormField>
            </div>
          </div>
        </Step>
      </div>

      <aside aria-label="Estimate summary" className="card lg:sticky lg:top-24">
        <h2 className="font-display text-xl font-semibold text-ink">Your estimate</h2>
        <div aria-live="polite">
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between gap-4">
              <dt>
                {categories[category].label}
                <span className="block text-body">
                  {quote.option.label} · {quote.option.detail}
                </span>
              </dt>
              <dd className="tabular-nums">{formatPrice(quote.option.price)}</dd>
            </div>
            {quote.hours > 0 && (
              <div className="flex justify-between gap-4">
                <dt>Additional hours × {quote.hours}</dt>
                <dd className="tabular-nums">{formatPrice(quote.extra)}</dd>
              </div>
            )}
            <div className="flex justify-between gap-4">
              <dt>Travel surcharge</dt>
              <dd className="tabular-nums">{formatPrice(quote.fee)}</dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 border-t border-edge pt-4">
              <dt className="font-semibold text-ink">Estimated Total</dt>
              <dd className="tabular-nums text-3xl font-bold text-active">{formatPrice(quote.total)}</dd>
            </div>
          </dl>
        </div>
        <p className="mt-4 text-sm text-body">
          We will contact you to confirm, then send a secure Square payment link. All major cards and Afterpay accepted.
          Prices include GST.
        </p>
        {(errors.form || errors.optionId) && (
          <p role="alert" className="mt-4 text-sm text-warning">
            {errors.form ?? errors.optionId}
          </p>
        )}
        {Object.keys(errors).length > 0 && !errors.form && (
          <p role="alert" className="mt-4 text-sm text-warning">
            Please check the highlighted fields.
          </p>
        )}
        <button type="submit" className="btn btn-primary mt-5 w-full" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Book My Session"}
        </button>
      </aside>
    </form>
  );
}
