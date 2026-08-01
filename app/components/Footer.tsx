import Link from "next/link";
import { pharmacy } from "../lib/data";

const QUICK = [
  { href: "/about", label: "About us" },
  { href: "/services", label: "Services" },
  { href: "/health", label: "Health library" },
  { href: "/faq", label: "FAQ" },
  { href: "/careers", label: "Careers" },
];

const ACTIONS = [
  { href: "/refill", label: "Request a refill" },
  { href: "/delivery", label: "Delivery enquiry" },
  { href: "/contact", label: "Contact us" },
  { href: "/medicines", label: "Medicines & health" },
  { href: "/search", label: "Search" },
];

export default function Footer() {
  return (
    <footer className="border-t border-teal-900/5 bg-white/70 px-4 py-14 backdrop-blur sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0d6e5a] to-[#084c3f]">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M12 3c-1.5 3.5-4 5.5-7.5 6.5C8 10.5 10.5 12.5 12 16c1.5-3.5 4-5.5 7.5-6.5C16 8.5 13.5 6.5 12 3Z"
                  fill="#5eead4"
                />
              </svg>
            </span>
            <span
              className="text-lg font-semibold text-[#0c1a14]"
              style={{ fontFamily: "var(--font-display), serif" }}
            >
              {pharmacy.name}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#5a6b62]">
            {pharmacy.tagline}. Expert dispensing, personal care, and convenient services for your neighbourhood.
          </p>
          <div className="mt-4 flex gap-3">
            {[
              { href: pharmacy.social.facebook, label: "Facebook" },
              { href: pharmacy.social.instagram, label: "Instagram" },
              { href: pharmacy.social.linkedin, label: "LinkedIn" },
              { href: pharmacy.whatsappHref, label: "WhatsApp" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-teal-900/10 bg-white text-xs font-semibold text-[#084c3f] transition hover:border-teal-700/30 hover:bg-teal-50"
                aria-label={s.label}
              >
                {s.label.slice(0, 1)}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0c1a14]">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-[#5a6b62]">
            {QUICK.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-teal-800">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0c1a14]">Quick actions</p>
          <ul className="mt-3 space-y-2 text-sm text-[#5a6b62]">
            {ACTIONS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-teal-800">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#0c1a14]">Visit us</p>
          <ul className="mt-3 space-y-2 text-sm text-[#5a6b62]">
            <li>{pharmacy.address.full}</li>
            <li>
              <a href={pharmacy.phoneHref} className="hover:text-teal-800">
                {pharmacy.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${pharmacy.email}`} className="hover:text-teal-800">
                {pharmacy.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#0c1a14]">Hours</p>
          <ul className="mt-2 space-y-1 text-sm text-[#5a6b62]">
            {pharmacy.hours.map((h) => (
              <li key={h.day} className="flex justify-between gap-3">
                <span>{h.day}</span>
                <span className="text-right font-medium text-[#3d4f46]">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-teal-900/5 pt-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#5a6b62]/70">
            © {new Date().getFullYear()} {pharmacy.name}. All rights reserved. Demo site with stock imagery via Unsplash.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-[#5a6b62]">
            <Link href="/privacy" className="hover:text-teal-800">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-teal-800">
              Terms of Service
            </Link>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#5a6b62]/80">
          <strong className="font-semibold text-[#3d4f46]">Important:</strong> Information on this website is for general
          education only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult
          a licensed pharmacist or physician for decisions about your health. In an emergency, call 911.
        </p>
      </div>
    </footer>
  );
}
