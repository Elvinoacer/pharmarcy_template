"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#ai", label: "Aether AI" },
  { href: "#services", label: "Care" },
  { href: "#how", label: "How it works" },
  { href: "#stories", label: "Stories" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "rounded-2xl border border-white/50 bg-white/80 px-4 py-2.5 shadow-[0_12px_40px_rgba(8,40,32,0.1)] backdrop-blur-xl sm:px-5"
            : "bg-transparent py-1"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0d6e5a] to-[#084c3f] shadow-lg shadow-teal-900/20">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M12 3c-1.5 3.5-4 5.5-7.5 6.5C8 10.5 10.5 12.5 12 16c1.5-3.5 4-5.5 7.5-6.5C16 8.5 13.5 6.5 12 3Z"
                fill="#5eead4"
              />
              <path d="M12 16v5" stroke="#fcd34d" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span
              className="text-lg font-semibold tracking-tight text-[#0c1a14]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              Aether
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#0d6e5a]">
              Pharmacy
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-[#3d4f46] transition hover:bg-teal-900/5 hover:text-[#084c3f]"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#ai"
            className="hidden items-center gap-1.5 rounded-full border border-teal-800/10 bg-white/70 px-3.5 py-2 text-sm font-semibold text-[#084c3f] transition hover:border-teal-700/25 hover:bg-white sm:inline-flex"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
            AI Live
          </a>
          <a href="#cta" className="btn-primary !px-4 !py-2.5 text-sm">
            Book consult
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-teal-900/10 bg-white/70 md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#084c3f" strokeWidth="2">
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mx-4 mt-2 rounded-2xl border border-white/60 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="block rounded-xl px-3 py-2.5 text-sm font-medium text-[#0c1a14] hover:bg-teal-50"
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
