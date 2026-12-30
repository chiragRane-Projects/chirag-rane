"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { NAV_ITEMS } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="zine-dark-bar torn-bottom-edge pb-2">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2 text-white font-black tracking-wide text-lg sm:text-xl whitespace-nowrap group"
            onClick={() => setOpen(false)}
          >
            <span>
              CHIRAG RANE
              <span className="text-[#dc1e26] group-hover:text-white transition-colors">
                .exe
              </span>
            </span>
            <span className="text-white/40 font-light ml-1 hidden sm:inline">
              |
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-2.5 lg:px-3 py-1.5 text-xs lg:text-[13px] font-bold tracking-[0.06em] transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    active
                      ? "bg-[#dc1e26] text-white"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span
                    className={`font-semibold ${
                      active ? "text-white/90" : "text-white/55"
                    }`}
                  >
                    [{item.num}]
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border border-white/25 text-white hover:border-[#dc1e26] hover:bg-[#dc1e26] transition-colors"
          >
            {open ? (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {open && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden zine-dark-bar border-t border-white/10 border-b-4 border-b-[#dc1e26] shadow-xl"
        >
          <div className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={`px-3 py-2.5 text-sm font-bold tracking-[0.06em] flex items-center justify-between ${
                    active
                      ? "bg-[#dc1e26] text-white"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className={active ? "text-white" : "text-white/55"}>
                      [{item.num}]
                    </span>
                    <span>{item.label}</span>
                  </span>
                  <span className="text-xs opacity-70">→</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
