"use client";

import { useState } from "react";
import { postJson } from "@/lib/submit";
import type { Errors } from "@/lib/validation";

export function useFormSubmit(url: string) {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function submit(
    form: HTMLFormElement,
    payload: unknown,
    validate: (input: unknown) => { ok: true } | { ok: false; errors: Errors },
  ) {
    const showErrors = (next: Errors) => {
      setErrors(next);
      setStatus("idle");
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    };

    const checked = validate(payload);
    if (!checked.ok) return showErrors(checked.errors);

    setErrors({});
    setStatus("sending");
    const result = await postJson(url, payload);
    if (!result.ok) return showErrors(result.errors);
    setStatus("sent");
  }

  const reset = () => setStatus("idle");

  return { errors, status, submit, reset };
}
