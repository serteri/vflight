import type { Metadata } from "next";
import { Suspense } from "react";
import { Columns, PageTitle, TextBlock } from "@/components/Blocks";
import BookingEstimator from "@/components/BookingEstimator";
import PriceBoard from "@/components/PriceBoard";
import { business, images, isCategoryId } from "@/data/vflight";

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
      <PageTitle photo={images.bookVan} intro="Check the prices, build your estimate and send us your desired date and time.">Book Your Session</PageTitle>
      <Columns>
        <TextBlock title="How to book?">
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

      <section className="border-y border-edge py-12">
        <h2 className="heading container-page">Booking prices</h2>
        <PriceBoard />
      </section>

      <section className="container-page py-12">
        <h2 className="heading">Book my session</h2>
        <p className="mt-3 mb-8 max-w-xl">
          Please tell us your desired date &amp; time and we will contact you for confirmation and payment options.
        </p>
        <Suspense fallback={<p className="card min-h-96">Loading booking form…</p>}>
          <Estimator searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}
