import Link from "next/link";
import { business, footerLinks } from "@/data/vflight";

export default function Footer() {
  return (
    <footer className="bg-header py-10 text-slate-300">
      <div className="container-page">
        <p className="text-sm">Copyright © 2023 {business.name} - All Rights Reserved.</p>
        <nav aria-label="Footer" className="mt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-3 text-xs uppercase">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
