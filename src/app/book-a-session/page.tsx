import type { Metadata } from "next";
import { Suspense } from "react";
import { Columns, PageTitle, TextBlock } from "@/components/Blocks";
import BookingEstimator from "@/components/BookingEstimator";
import { business, categories, extraHourPrice, formatPrice, images, isCategoryId, travelNote } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Book a Flight Simulator Session",
  description: "Prices and booking requests for professional and private flight simulator hire in Brisbane.",
  alternates: { canonical: "/book-a-session" },
};

async function Estimator({ searchParams }: Pick<PageProps<"/book-a-session">, "searchParams">) {
  const { type } = await searchParams;
  const initial = isCategoryId(type) ? type : "professional";
  // The key resets the form's selection when the ?type= parameter changes.
  return <BookingEstimator key={initial} initialCategory={initial} />;
}

export default function BookPage({ searchParams }: PageProps<"/book-a-session">) {
  const link = "font-semibold text-brand underline";
  return (
    <>
      <PageTitle>Book Your Session</PageTitle>
      <Columns>
        <TextBlock photo={images.bookVan} title="How to book?">
          <p>
            Please <a href={business.phoneHref} className={link}>call</a>, send sms or{" "}
            <a href={business.whatsappHref} className={link}>WhatsApp</a> message to{" "}
            <strong>{business.localPhone}</strong> or alternatively fill the form below and we will contact you to
            confirm and take your booking on the phone. We will be sending you a link to take you to secure SQUARE
            payment terminal to complete payment for your booking.
          </p>
        </TextBlock>
        <TextBlock photo={images.payment} title="Pay upfront or pay in 4">
          <p>
            We use secure Square terminal for payments and our system takes all major cards. You can also pay for your
            booking in 4 equal instalments with AFTERPAY over 6 weeks.
          </p>
        </TextBlock>
      </Columns>

      <section className="bg-slate-50 py-12">
        <h2 className="text-center text-2xl uppercase text-brand">Booking Prices</h2>
        <Columns>
          {Object.entries(categories).map(([id, category]) => (
            <article key={id} className="card">
              <h3 className="text-lg font-semibold uppercase text-ink">{category.title}</h3>
              <p className="mt-3 text-sm">{category.summary}</p>
              <dl className="mt-4 divide-y divide-slate-200">
                {category.options.map((o) => (
                  <div key={o.id} className="flex items-center justify-between gap-4 py-3">
                    <dt>
                      <span className="block text-ink">{o.label}</span>
                      <span className="text-sm">{o.detail}</span>
                    </dt>
                    <dd className="text-2xl font-semibold text-brand">{formatPrice(o.price)}</dd>
                  </div>
                ))}
                {category.options.some((o) => o.extendable) && (
                  <div className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-ink">Every Additional Hour</dt>
                    <dd className="text-2xl font-semibold text-brand">{formatPrice(extraHourPrice)}</dd>
                  </div>
                )}
              </dl>
            </article>
          ))}
        </Columns>
        <p className="container-page text-center text-sm">{travelNote}. All prices are inclusive of GST.</p>
      </section>

      <section className="container-page py-12">
        <h2 className="text-center text-2xl uppercase text-brand">Book My Session</h2>
        <p className="mx-auto mt-3 mb-8 max-w-xl text-center">
          Please tell us your desired date &amp; time and we will contact you for confirmation and payment options.
        </p>
        <Suspense fallback={<p className="card min-h-96">Loading booking form…</p>}>
          <Estimator searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}
