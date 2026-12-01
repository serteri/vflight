import { MessageCircle, MessageSquare, Phone } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import BookingEstimator from "@/components/BookingEstimator";
import { business, isCategoryId } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Book a Flight Simulator Session",
  description: "Prices and booking requests for professional and private flight simulator hire in Brisbane.",
  alternates: { canonical: "/book-a-session" },
};

const direct = [
  { href: business.localCallHref, label: `Call ${business.localPhone}`, icon: Phone },
  { href: business.whatsappHref, label: "WhatsApp", icon: MessageCircle },
  { href: business.smsHref, label: "Send SMS", icon: MessageSquare },
];

async function Estimator({ searchParams }: Pick<PageProps<"/book-a-session">, "searchParams">) {
  const { type } = await searchParams;
  const initial = isCategoryId(type) ? type : "professional";
  // The key resets the form's selection when the ?type= parameter changes.
  return <BookingEstimator key={initial} initialCategory={initial} />;
}

export default function BookPage({ searchParams }: PageProps<"/book-a-session">) {
  return (
    <div className="min-h-screen bg-slate-50 pb-16 text-slate-600 scheme-light">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-page flex flex-col gap-5 py-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">Book Your Flight Session</h1>
            <p className="mt-2">Choose a session, tell us where and when, and we will confirm your slot.</p>
          </div>
          <div>
            <p className="mb-2 text-sm font-bold text-slate-900">Prefer to book directly?</p>
            <ul className="flex flex-wrap gap-2">
              {direct.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:border-blue-600 hover:text-blue-700"
                  >
                    <Icon className="size-4" aria-hidden />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
      <div className="container-page pt-8">
        <Suspense fallback={<p className="min-h-96 rounded-xl border border-slate-200 bg-white p-6">Loading booking form…</p>}>
          <Estimator searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}
