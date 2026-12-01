import type { Errors } from "./validation";

export async function postJson(
  url: string,
  body: unknown,
): Promise<{ ok: true } | { ok: false; errors: Errors }> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => null)) as { errors?: Errors } | null;
    return { ok: false, errors: data?.errors ?? { form: "Something went wrong. Please try again." } };
  } catch {
    return { ok: false, errors: { form: "Could not reach the server. Check your connection and try again." } };
  }
}
