import suburbs from "@/data/suburbs.json";
import { categories, getQuote } from "@/data/vflight";
import { toSuburb } from "@/lib/suburbs";
import { validateBooking } from "@/lib/validation";

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  const result = validateBooking(body);
  if (!result.ok) return Response.json({ errors: result.errors }, { status: 400 });

  // Always price on the server; never trust a total sent by the client.
  // The surcharge follows the suburb; it is never accepted from the client.
  const { category, optionId, extraHours, suburb } = result.data;
  const mobile = categories[category].options.find((o) => o.id === optionId)!.mobile;
  const match = mobile ? suburbs.map(toSuburb).find((s) => s.label === suburb) : undefined;
  if (mobile && !match) {
    return Response.json({ errors: { suburb: "Choose your suburb from the list." } }, { status: 400 });
  }
  const outsideRadius = match?.outside ?? false;
  const quote = getQuote(category, optionId, outsideRadius, extraHours)!;

  // TODO: deliver the request by email (e.g. Resend). Until then nothing is sent or stored.
  // Personal details are deliberately left out of the log.
  console.info("[booking] request received", { category, optionId, total: quote.total });

  return Response.json({ ok: true, total: quote.total });
}
