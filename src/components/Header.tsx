"use client";

import { useState } from "react";
import { Menu, Shield, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#plans" },
  { label: "FAQ", href: "#faq" },
  { label: "Support", href: "#support" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center bg-[#003399] text-white">
            <svg
              viewBox="0 0 40 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              aria-label="Epson IP Security Authorized Logo"
            >
              <path
                d="M20 4L7 9.5V19.2C7 27.4 12.5 34.8 20 37C27.5 34.8 33 27.4 33 19.2V9.5L20 4Z"
                stroke="currentColor"
                strokeWidth="2.2"
                fill="none"
              />
              <path
                d="M14 15.5H26M14 20H23.5M14 24.5H26"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="square"
              />
            </svg>
          </div>
          <div>
            <h2 className="text-sm font-bold tracking-tight text-slate-900">
              EPSON IP SECURITY
            </h2>
            <p className="text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Authorized Partner
            </p>
          </div>
        </a>

        <nav className="hidden gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#003399]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#plans"
            className="hidden items-center gap-2 bg-[#003399] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#002570] sm:flex"
          >
            <Shield className="h-3.5 w-3.5" />
            Secure Assets
          </a>
          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="text-slate-700 transition-colors hover:text-slate-900 lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm lg:hidden">
          <nav className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-medium text-slate-600 transition-colors hover:text-[#003399]"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#plans"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 bg-[#003399] px-5 py-2.5 text-xs font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#002570]"
            >
              <Shield className="h-3.5 w-3.5" />
              Secure Assets
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
