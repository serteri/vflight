import { MessageCircle } from "lucide-react";
import type { Metadata } from "next";
import { PageTitle } from "@/components/Blocks";
import ContactForm from "@/components/ContactForm";
import { business } from "@/data/vflight";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Contact VFLIGHT SIMULATION in Mitchelton, Brisbane by phone, email or WhatsApp.",
  alternates: { canonical: "/contact-us" },
};

export default function ContactPage() {
  return (
    <>
      <PageTitle>Contact Us</PageTitle>
      <div className="container-page grid items-start gap-10 py-12 md:grid-cols-2">
        <section>
          <h2 className="mb-5 text-2xl text-ink">If you have any questions:</h2>
          <ContactForm />
        </section>
        <section className="space-y-5">
          <p>
            <a href={`mailto:${business.email}`} className="break-all text-lg font-semibold text-brand underline">
              {business.email}
            </a>
          </p>
          <p>
            <a href={business.phoneHref} className="text-lg font-semibold hover:text-brand">
              {business.phone}
            </a>
          </p>
          <a href={business.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn bg-slate-600 text-white hover:bg-slate-700">
            <MessageCircle className="size-5 text-green-400" aria-hidden />
            Message us on WhatsApp
          </a>
          <div>
            <h2 className="text-2xl text-ink">{business.name}</h2>
            <p className="mt-3">
              {business.suburb}, {business.state}, {business.postcode}, Australia
            </p>
          </div>
          <a href={business.directionsHref} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
            Get directions
          </a>
        </section>
      </div>
    </>
  );
}
