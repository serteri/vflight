import { getQuote } from "@/data/vflight";
import { validateBooking } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = validateBooking(body);
  if (!result.ok) return Response.json({ errors: result.errors }, { status: 400 });

  // Always price on the server; never trust a total sent by the client.
  const { category, optionId, outsideRadius, extraHours } = result.data;
  const quote = getQuote(category, optionId, outsideRadius, extraHours)!;

  // TODO: deliver the request by email (e.g. Resend). Until then nothing is sent or stored.
  // Personal details are deliberately left out of the log.
  console.info("[booking] request received", { category, optionId, total: quote.total });

  return Response.json({ ok: true, total: quote.total });
}
