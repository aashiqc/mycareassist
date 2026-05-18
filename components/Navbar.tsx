"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, navLinks } from "@/lib/site";

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M6.6 10.8a15.6 15.6 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.3 1l-2.1 2.2Z"
      />
    </svg>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href.includes("#")) return false; // in-page anchors are never "active"
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-100/70 bg-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        {/* Brand lockup — official logo artwork */}
        <Link
          href="/"
          aria-label="Care Assist Kerala — Home"
          className="flex shrink-0 items-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-mark.jpg"
            alt=""
            className="h-12 w-auto sm:h-[60px]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-name.jpg"
            alt="Care Assist Kerala — Your Well-Being is Our Highest Priority"
            className="ml-1 h-9 w-auto sm:ml-1.5 sm:h-12"
          />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-9 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`group relative py-1 text-[15px] font-medium transition-colors ${
                    active ? "text-brand-600" : "text-ink/80 hover:text-brand-600"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-0.5 left-0 h-[2px] rounded-full bg-brand-500 transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Phone CTA */}
        <a
          href={site.phoneHref}
          className="hidden items-center gap-2.5 rounded-full bg-brand-600 px-6 py-3 text-[15px] font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 lg:flex"
        >
          <span className="grid h-6 w-6 place-items-center rounded-full bg-white/15">
            <PhoneIcon className="h-3.5 w-3.5" />
          </span>
          {site.phone}
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-brand-600 hover:bg-brand-50 lg:hidden"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            {open ? (
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d="M6 6l12 12M18 6L6 18"
              />
            ) : (
              <path
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                d="M4 7h16M4 12h16M4 17h16"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-brand-100 bg-white px-4 py-4 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-lg px-3 py-3 text-base font-medium hover:bg-brand-50 ${
                    isActive(link.href)
                      ? "bg-brand-50 text-brand-600"
                      : "text-ink/80 hover:text-brand-600"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={site.phoneHref}
            className="mt-3 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white"
          >
            <PhoneIcon className="h-4 w-4" />
            {site.phone}
          </a>
        </div>
      )}
    </header>
  );
}
