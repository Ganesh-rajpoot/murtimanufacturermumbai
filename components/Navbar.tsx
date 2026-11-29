// "use client";
// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { Menu, X } from "lucide-react";
// import WhatsAppButton from "./WhatsAppButton";
// import { whatsappMessages } from "@/lib/site";

// const nav = [
//   { href: "/", label: "Home" },
//   { href: "/products", label: "Catalogue" },
//   { href: "/custom-manufacturing", label: "Custom Manufacturing" },
//   { href: "/wholesale", label: "Wholesale" },
//   { href: "/about", label: "About" },
//   { href: "/contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);

//   useEffect(() => {
//     document.body.style.overflow = open ? "hidden" : "";
//     return () => {
//       document.body.style.overflow = "";
//     };
//   }, [open]);

//   return (
//     <header className="sticky top-0 z-50 border-b border-forest/10 bg-ivory/95 backdrop-blur-sm">
//       <div className="container-custom flex h-16 items-center justify-between md:h-20">
//         <Link
//           href="/"
//           className="group flex flex-col leading-none"
//           onClick={() => setOpen(false)}
//         >
//           <span className="font-display text-xl font-semibold tracking-wide text-forest md:text-2xl">
//             GANESH ENTERPRISES
//           </span>
//           <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.3em] text-gold md:text-[10px]">
//             Fiber Murti Manufacturer · Mumbai
//           </span>
//         </Link>

//         <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
//           {nav.map((n) => (
//             <Link
//               key={n.href}
//               href={n.href}
//               className="text-sm font-medium text-forest/80 transition-colors hover:text-forest"
//             >
//               {n.label}
//             </Link>
//           ))}
//         </nav>

//         <div className="hidden lg:block">
//           <WhatsAppButton
//             message={whatsappMessages.general}
//             label="WhatsApp"
//             variant="primary"
//             className="!px-5 !py-2.5"
//           />
//         </div>

//         <button
//           className="flex h-10 w-10 items-center justify-center rounded-sm text-forest lg:hidden"
//           onClick={() => setOpen(!open)}
//           aria-label={open ? "Close menu" : "Open menu"}
//           aria-expanded={open}
//         >
//           {open ? <X size={24} /> : <Menu size={24} />}
//         </button>
//       </div>

//       {open && (
//         <div className="fixed inset-x-0 top-16 bottom-0 z-40 bg-ivory lg:hidden">
//           <nav className="container-custom flex flex-col gap-1 py-6">
//             {nav.map((n) => (
//               <Link
//                 key={n.href}
//                 href={n.href}
//                 onClick={() => setOpen(false)}
//                 className="border-b border-forest/10 py-4 font-display text-xl text-forest"
//               >
//                 {n.label}
//               </Link>
//             ))}
//             <div className="mt-6">
//               <WhatsAppButton
//                 message={whatsappMessages.general}
//                 label="Chat on WhatsApp"
//                 variant="primary"
//                 className="w-full"
//               />
//             </div>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// }


"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import WhatsAppButton from "./WhatsAppButton";
import { whatsappMessages, siteConfig } from "@/lib/site";

const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Catalogue" },
  { href: "/custom-manufacturing", label: "Custom Manufacturing" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50">
      {/* Thin gold trust bar */}
      <div className="hidden bg-maroon-dark text-cream/80 md:block">
        <div className="container-custom flex h-9 items-center justify-between text-[11px] tracking-wide">
          <p>Direct Fiber Murti Manufacturer · Mumbai, Maharashtra</p>
          <div className="flex items-center gap-5">
            <a
              href={`tel:+${siteConfig.whatsappNumber}`}
              className="flex items-center gap-1.5 hover:text-gold"
            >
              <Phone size={12} />
              {siteConfig.whatsappDisplay}
            </a>
            <span className="text-gold/60">|</span>
            <span>Wholesale &amp; Custom Orders Accepted</span>
          </div>
        </div>
      </div>

      <div className="border-b border-gold/25 bg-maroon">
        <div className="container-custom flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-display text-xl font-semibold tracking-wide text-cream md:text-2xl">
              GANESH ENTERPRISES
            </span>
            <span className="mt-1 text-[9px] font-medium uppercase tracking-[0.32em] text-gold md:text-[10px]">
              Fiber Murti Manufacturer · Mumbai
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {nav.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`relative text-sm font-medium tracking-wide transition-colors ${
                    active ? "text-gold" : "text-cream/85 hover:text-gold"
                  }`}
                >
                  {n.label}
                  {active && (
                    <span className="absolute -bottom-2 left-0 h-px w-full bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:block">
            <WhatsAppButton
              message={whatsappMessages.general}
              label="WhatsApp"
              variant="gold"
              className="!px-5 !py-2.5"
            />
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-sm text-cream lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="fixed inset-x-0 top-16 bottom-0 z-40 bg-maroon lg:hidden">
          <nav className="container-custom flex flex-col py-6">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="border-b border-gold/20 py-4 font-display text-xl text-cream"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Chat on WhatsApp"
                variant="gold"
                className="w-full"
              />
              <a
                href={`tel:+${siteConfig.whatsappNumber}`}
                className="btn-outline w-full"
              >
                <Phone size={16} /> Call {siteConfig.whatsappDisplay}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}