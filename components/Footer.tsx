import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig, waLink, whatsappMessages } from "@/lib/site";

// ✅ Computed once at module scope (build time) — avoids the
// "unstable value new Date()" prerender error from Next.js 16.
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-maroon-dark text-cream">
      {/* Gold top accent */}
      <div className="h-1 w-full bg-gradient-to-r from-gold/40 via-gold to-gold/40" />

      <div className="container-custom grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl tracking-wide text-cream">
            GANESH ENTERPRISES
          </p>
          <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-gold">
            Premium Fiber Murti Manufacturer
          </p>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
            Manufacturer of fiber murtis and fiberglass statues for temples,
            homes, gardens and businesses. Custom designs, sizes and finishing
            available on request.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {["Wholesale", "Custom Design", "Detailed Finishing"].map((t) => (
              <span
                key={t}
                className="border border-gold/30 px-3 py-1 text-[10px] uppercase tracking-wider text-gold/90"
              >
                {t}
              </span>
            ))}
          </div>

          {/* ✅ GST registration line */}
          <div className="mt-6 border-t border-gold/15 pt-5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-gold">
              GST Registered
            </p>
            <p className="mt-1.5 text-xs text-cream/55">
              GSTIN:{" "}
              <span className="font-medium tracking-wider text-cream/80">
                {siteConfig.gstin}
              </span>
            </p>
            <p className="mt-0.5 text-[11px] text-cream/40">
              {siteConfig.gstState}
            </p>
          </div>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Navigate
          </p>
          <ul className="mt-5 space-y-3 text-sm">
            {[
              { href: "/products", label: "Catalogue" },
              { href: "/custom-manufacturing", label: "Custom Manufacturing" },
              { href: "/wholesale", label: "Wholesale" },
              { href: "/about", label: "About Us" },
              { href: "/contact", label: "Contact" },
              { href: "/blog", label: "Blog" },
            ].map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group inline-flex items-center gap-1 text-cream/70 transition-colors hover:text-gold"
                >
                  {l.label}
                  <ArrowUpRight
                    size={12}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
            Get in Touch
          </p>
          <ul className="mt-5 space-y-4 text-sm text-cream/70">
            <li className="flex items-start gap-3">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
              <span>{siteConfig.location}</span>
            </li>
            <li className="flex items-start gap-3">
              <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
              <a
                href={`tel:+${siteConfig.whatsappNumber}`}
                className="hover:text-gold"
              >
                {siteConfig.whatsappDisplay}
              </a>
            </li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-2">
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Ganesh Enterprises on Instagram"
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-3 py-2 text-xs text-cream/75 transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-4 w-4"
              >
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" />
              </svg>
              Instagram
            </a>
            <a
              href={siteConfig.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Ganesh Enterprises on Facebook"
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-3 py-2 text-xs text-cream/75 transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.412c0-3.025 1.792-4.696 4.533-4.696 1.312 0 2.686.236 2.686.236v2.976h-1.513c-1.49 0-1.956.93-1.956 1.885v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073Z" />
              </svg>
              Facebook
            </a>
            <a
              href={waLink(whatsappMessages.general)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Ganesh Enterprises on WhatsApp"
              className="inline-flex items-center gap-2 rounded-full border border-gold/30 px-3 py-2 text-xs text-cream/75 transition-colors hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <MessageCircle size={16} aria-hidden="true" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/15">
        <div className="container-custom flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/45 sm:flex-row">
          <p>
            © {CURRENT_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <p>Fiber Murti Manufacturer · Mumbai, Maharashtra, India</p>
        </div>
      </div>
    </footer>
  );
}