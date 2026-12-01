"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useState } from "react";
import Clock from "./Clock";
import { business, logo, navLeft, navRight, type NavEntry } from "@/data/vflight";

const linkClass =
  "flex items-center gap-1 border-b-2 border-transparent px-3 py-2 text-sm text-body hover:text-ink aria-[current=page]:border-active aria-[current=page]:text-ink";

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
            <ul className={mobile ? "pl-4" : "absolute left-0 top-full z-10 w-64 rounded-md border border-edge bg-panel py-2 shadow-xl shadow-black/50"}>
              {entry.children?.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    onClick={close}
                    aria-current={pathname === child.href ? "page" : undefined}
                    className="block px-4 py-2 text-sm text-body hover:bg-deck hover:text-ink aria-[current=page]:text-active"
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
    <header className="sticky top-0 z-40 border-b border-edge bg-deck/95 backdrop-blur" onKeyDown={(e) => e.key === "Escape" && close()}>
      <div className="hidden border-b border-edge lg:block">
        <div className="container-page flex h-8 items-center justify-between">
          <Clock />
          <a href={business.phoneHref} className="text-xs hover:text-brand">
            {business.localPhone}
          </a>
        </div>
      </div>
      <nav aria-label="Main" className="container-page flex h-18 items-center gap-4">
        <Link href="/" onClick={close} className="mr-auto shrink-0 lg:mr-4">
          <Image src={logo.src} alt={logo.alt} width={363} height={60} loading="eager" className="h-auto w-40 sm:w-52" />
        </Link>
        <ul className="hidden flex-1 items-center justify-end lg:flex">{entries([...navLeft, ...navRight], false)}</ul>
        <Link href="/book-a-session" onClick={close} className="btn btn-primary min-h-10 px-4 py-2">
          <span>
            Book<span className="hidden sm:inline"> a session</span>
          </span>
        </Link>
        <button
          type="button"
          className="p-2 text-ink lg:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="size-7" aria-hidden /> : <Menu className="size-7" aria-hidden />}
        </button>
      </nav>
      {menuOpen && (
        <ul id="mobile-menu" className="container-page max-h-[70vh] overflow-y-auto border-t border-edge py-3 lg:hidden">
          {entries([...navLeft, ...navRight], true)}
        </ul>
      )}
    </header>
  );
}
