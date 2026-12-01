"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import { logo, navLeft, navRight, type NavEntry } from "@/data/vflight";

const linkClass =
  "flex items-center gap-1 px-3 py-2 text-sm uppercase text-slate-100 hover:text-white aria-[current=page]:font-semibold";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState<string | null>(null);

  const close = () => {
    setMenuOpen(false);
    setDropdown(null);
  };

  // Close menus after any navigation, including browser back and forward.
  useLayoutEffect(() => {
    return () => {
      setMenuOpen(false);
      setDropdown(null);
    };
  }, [pathname]);

  const entries = (list: NavEntry[], mobile: boolean) =>
    list.map((entry) => {
      if (entry.href) {
        return (
          <li key={entry.label}>
            <Link href={entry.href} onClick={close} aria-current={pathname === entry.href ? "page" : undefined} className={linkClass}>
              {entry.label}
            </Link>
          </li>
        );
      }
      const open = dropdown === entry.label;
      return (
        <li
          key={entry.label}
          className="relative"
          onBlur={(e) => {
            if (!mobile && !e.currentTarget.contains(e.relatedTarget)) setDropdown(null);
          }}
        >
          <button type="button" aria-expanded={open} onClick={() => setDropdown(open ? null : entry.label)} className={linkClass}>
            {entry.label}
            <ChevronDown className="size-4" aria-hidden />
          </button>
          {open && (
            <ul className={mobile ? "pl-4" : "absolute left-0 top-full z-10 w-64 bg-header py-2 shadow-xl"}>
              {entry.children?.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={close}
                    aria-current={pathname === child.href ? "page" : undefined}
                    className="block px-4 py-2 text-sm text-slate-200 hover:bg-white/10 aria-[current=page]:font-semibold"
                  >
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      );
    });

  return (
    <header className="sticky top-0 z-40 bg-header" onKeyDown={(e) => e.key === "Escape" && close()}>
      <nav aria-label="Main" className="container-page flex h-20 items-center justify-between gap-4 lg:h-28">
        <ul className="hidden flex-1 items-center lg:flex">{entries(navLeft, false)}</ul>
        <Link href="/" onClick={close} className="shrink-0">
          <Image src={logo.src} alt={logo.alt} width={363} height={60} loading="eager" className="h-auto w-56 sm:w-72" />
        </Link>
        <ul className="hidden flex-1 items-center justify-end lg:flex">{entries(navRight, false)}</ul>
        <button
          type="button"
          className="p-2 text-white lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="size-7" aria-hidden /> : <Menu className="size-7" aria-hidden />}
        </button>
      </nav>
      {menuOpen && (
        <ul id="mobile-menu" className="container-page max-h-[70vh] overflow-y-auto border-t border-white/10 py-3 lg:hidden">
          {entries([...navLeft, ...navRight], true)}
        </ul>
      )}
    </header>
  );
}
