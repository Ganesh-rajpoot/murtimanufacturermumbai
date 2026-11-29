// // "use client";
// import Link from "next/link";
// import { MapPin, Phone, MessageCircle } from "lucide-react";
// import { siteConfig, waLink, whatsappMessages } from "@/lib/site";
// async function CurrentYear() {
//   "use cache";
//   return new Date().getFullYear();
// }

// export default function Footer() {
//   return (
//     <footer className="bg-emerald text-ivory">
//       <div className="container-custom grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
//         <div className="lg:col-span-2">
//           <p className="font-display text-2xl tracking-wide">
//             GANESH ENTERPRISES
//           </p>
//           <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-gold">
//             Premium Fiber Murti Manufacturer
//           </p>
//           <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
//             Manufacturer of fiber murtis and fiberglass statues for temples,
//             homes, gardens and businesses. Custom designs, sizes and finishing
//             available on request.
//           </p>
//         </div>

//         <div>
//           <p className="eyebrow">Navigate</p>
//           <ul className="mt-4 space-y-3 text-sm">
//             <li>
//               <Link href="/products" className="text-ivory/80 hover:text-gold">
//                 Catalogue
//               </Link>
//             </li>
//             <li>
//               <Link
//                 href="/custom-manufacturing"
//                 className="text-ivory/80 hover:text-gold"
//               >
//                 Custom Manufacturing
//               </Link>
//             </li>
//             <li>
//               <Link href="/wholesale" className="text-ivory/80 hover:text-gold">
//                 Wholesale
//               </Link>
//             </li>
//             <li>
//               <Link href="/about" className="text-ivory/80 hover:text-gold">
//                 About Us
//               </Link>
//             </li>
//             <li>
//               <Link href="/contact" className="text-ivory/80 hover:text-gold">
//                 Contact
//               </Link>
//             </li>
//           </ul>
//         </div>

//         <div>
//           <p className="eyebrow">Get in Touch</p>
//           <ul className="mt-4 space-y-3 text-sm text-ivory/80">
//             <li className="flex items-start gap-3">
//               <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
//               <span>{siteConfig.location}</span>
//             </li>
//             <li className="flex items-start gap-3">
//               <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
//               <a
//                 href={`tel:+${siteConfig.whatsappNumber}`}
//                 className="hover:text-gold"
//               >
//                 {siteConfig.whatsappDisplay}
//               </a>
//             </li>
//             <li className="flex items-start gap-3">
//               <MessageCircle size={16} className="mt-0.5 shrink-0 text-gold" />
//               <a
//                 href={waLink(whatsappMessages.general)}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-gold"
//               >
//                 WhatsApp Enquiry
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>

//       <div className="border-t border-ivory/10">
//         <div className="container-custom flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory/50 sm:flex-row">
//           <p>
//             © <CurrentYear/> {siteConfig.name}. All rights reserved.
//           </p>
//           <p>Fiber Murti Manufacturer · Mumbai, Maharashtra, India</p>
//         </div>
//       </div>
//     </footer>
//   );
// }


// import Link from "next/link";
// import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
// import { siteConfig, waLink, whatsappMessages } from "@/lib/site";

// export default function Footer() {
//   return (
//     <footer className="bg-maroon-dark text-cream">
//       {/* Gold top accent */}
//       <div className="h-1 w-full bg-gradient-to-r from-gold/40 via-gold to-gold/40" />

//       <div className="container-custom grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
//         <div className="lg:col-span-2">
//           <p className="font-display text-2xl tracking-wide text-cream">
//             GANESH ENTERPRISES
//           </p>
//           <p className="mt-1 text-[10px] uppercase tracking-[0.32em] text-gold">
//             Premium Fiber Murti Manufacturer
//           </p>
//           <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/65">
//             Manufacturer of fiber murtis and fiberglass statues for temples,
//             homes, gardens and businesses. Custom designs, sizes and finishing
//             available on request.
//           </p>
//           <div className="mt-6 flex flex-wrap gap-2">
//             {["Wholesale", "Custom Design", "Detailed Finishing"].map((t) => (
//               <span
//                 key={t}
//                 className="border border-gold/30 px-3 py-1 text-[10px] uppercase tracking-wider text-gold/90"
//               >
//                 {t}
//               </span>
//             ))}
//           </div>
//         </div>

//         <div>
//           <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
//             Navigate
//           </p>
//           <ul className="mt-5 space-y-3 text-sm">
//             {[
//               { href: "/products", label: "Catalogue" },
//               { href: "/custom-manufacturing", label: "Custom Manufacturing" },
//               { href: "/wholesale", label: "Wholesale" },
//               { href: "/about", label: "About Us" },
//               { href: "/contact", label: "Contact" },
//             ].map((l) => (
//               <li key={l.href}>
//                 <Link
//                   href={l.href}
//                   className="group inline-flex items-center gap-1 text-cream/70 transition-colors hover:text-gold"
//                 >
//                   {l.label}
//                   <ArrowUpRight
//                     size={12}
//                     className="opacity-0 transition-opacity group-hover:opacity-100"
//                   />
//                 </Link>
//               </li>
//             ))}
//           </ul>
//         </div>

//         <div>
//           <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-gold">
//             Get in Touch
//           </p>
//           <ul className="mt-5 space-y-4 text-sm text-cream/70">
//             <li className="flex items-start gap-3">
//               <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
//               <span>{siteConfig.location}</span>
//             </li>
//             <li className="flex items-start gap-3">
//               <Phone size={16} className="mt-0.5 shrink-0 text-gold" />
//               <a
//                 href={`tel:+${siteConfig.whatsappNumber}`}
//                 className="hover:text-gold"
//               >
//                 {siteConfig.whatsappDisplay}
//               </a>
//             </li>
//             <li className="flex items-start gap-3">
//               <MessageCircle size={16} className="mt-0.5 shrink-0 text-gold" />
//               <a
//                 href={waLink(whatsappMessages.general)}
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="hover:text-gold"
//               >
//                 WhatsApp Enquiry
//               </a>
//             </li>
//           </ul>
//         </div>
//       </div>

//       <div className="border-t border-gold/15">
//         <div className="container-custom flex flex-col items-center justify-between gap-3 py-6 text-xs text-cream/45 sm:flex-row">
//           <p>
//             © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
//           </p>
//           <p>Fiber Murti Manufacturer · Mumbai, Maharashtra, India</p>
//         </div>
//       </div>
//     </footer>
//   );
// }


import Link from "next/link";
import { MapPin, Phone, MessageCircle, ArrowUpRight } from "lucide-react";
import { siteConfig, waLink, whatsappMessages } from "@/lib/site";

// ✅ Compute once at module scope (build time), not during render.
// A copyright year only changes annually, so this is safe and
// avoids the "unstable value new Date()" prerender error.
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
            <li className="flex items-start gap-3">
              <MessageCircle size={16} className="mt-0.5 shrink-0 text-gold" />
              <a
                href={waLink(whatsappMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold"
              >
                WhatsApp Enquiry
              </a>
            </li>
          </ul>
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