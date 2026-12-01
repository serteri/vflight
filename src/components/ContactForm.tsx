"use client";

import { CircleCheck } from "lucide-react";
import { validateContact } from "@/lib/validation";
import FormField from "./FormField";
import { useFormSubmit } from "./useFormSubmit";

export default function ContactForm() {
  const { errors, status, submit, reset } = useFormSubmit("/api/contact");

  if (status === "sent") {
    return (
      <div role="status" className="card text-center">
        <CircleCheck className="mx-auto size-12 text-brand" aria-hidden />
        <h2 className="mt-4 text-2xl font-bold text-ink">Message received</h2>
        <p className="mt-2 text-body">Thanks for getting in touch.</p>
        <button type="button" className="btn btn-secondary mt-6" onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      noValidate
      className="card space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.currentTarget;
        void submit(form, Object.fromEntries(new FormData(form)), validateContact);
      }}
    >
      <FormField name="name" label="Name" error={errors.name} optional>
        {(c) => <input {...c} type="text" autoComplete="name" />}
      </FormField>
      <FormField name="email" label="Email" error={errors.email}>
        {(c) => <input {...c} type="email" autoComplete="email" required />}
      </FormField>
      <FormField name="phone" label="Phone" error={errors.phone} optional>
        {(c) => <input {...c} type="tel" autoComplete="tel" />}
      </FormField>
      <FormField name="message" label="Message" error={errors.message}>
        {(c) => <textarea {...c} rows={6} maxLength={3000} required />}
      </FormField>
      {errors.form && (
        <p role="alert" className="text-sm text-red-700">
          {errors.form}
        </p>
      )}
      <button type="submit" className="btn btn-primary w-full" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
