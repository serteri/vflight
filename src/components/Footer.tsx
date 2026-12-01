import Link from "next/link";
import { business, footerLinks } from "@/data/vflight";

export default function Footer() {
  const link = "hover:text-brand";
  return (
    <footer className="border-t border-edge bg-black py-12 text-sm">
      <div className="container-page grid gap-8 md:grid-cols-[1fr_2fr]">
        <address className="space-y-2 not-italic">
          <p className="font-display text-2xl font-semibold text-ink">{business.name}</p>
          <p>
            {business.suburb}, {business.state} {business.postcode}
          </p>
          <p>
            <a href={business.phoneHref} className={link}>{business.phone}</a>
          </p>
          <p>
            <a href={`mailto:${business.email}`} className={link}>{business.email}</a>
          </p>
          <p className="flex gap-4">
            <a href={business.facebook} target="_blank" rel="noopener noreferrer" className={link}>Facebook</a>
            <a href={business.instagram} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
          </p>
        </address>
        <nav aria-label="Footer">
          <ul className="grid gap-3 sm:grid-cols-2">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="border-t border-edge pt-6 text-xs md:col-span-2">
          Copyright © 2023 {business.name} - All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
