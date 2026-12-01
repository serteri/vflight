import { validateContact } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = validateContact(body);
  if (!result.ok) return Response.json({ errors: result.errors }, { status: 400 });

  // TODO: deliver the message by email (e.g. Resend). Until then nothing is sent or stored.
  console.info("[contact] message received");

  return Response.json({ ok: true });
}
