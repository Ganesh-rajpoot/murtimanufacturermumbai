// import type { Metadata } from "next";
// import Image from "next/image";
// import { whatsappMessages, siteConfig } from "@/lib/site";
// import WhatsAppButton from "@/components/WhatsAppButton";
// import { ArrowRight } from "lucide-react";

// export const metadata: Metadata = {
//   title: "Custom Fiber Murti Manufacturer — Design & Reference Based Statues",
//   description:
//     "Get custom fiberglass statues manufactured from your design, reference image, size and finishing requirements. Ganesh Enterprises, Mumbai.",
//   alternates: { canonical: `${siteConfig.url}/custom-manufacturing` },
// };

// const steps = [
//   {
//     title: "Share Your Design",
//     text: "Send a reference image, sketch or detailed requirement on WhatsApp.",
//   },
//   {
//     title: "Confirm Size & Requirements",
//     text: "We discuss size, finishing, quantity and delivery requirements.",
//   },
//   {
//     title: "Manufacturing",
//     text: "The fiber statue is manufactured with care and quality materials.",
//   },
//   {
//     title: "Painting & Finishing",
//     text: "Careful painting and detailing as per your chosen finish.",
//   },
//   {
//     title: "Packaging & Dispatch",
//     text: "Safe packaging and dispatch as per the agreed requirement.",
//   },
// ];

// export default function CustomPage() {
//   return (
//     <>
//       <section className="bg-maroon py-16 text-cream lg:py-24">
//         <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
//           <div>
//             <p className="eyebrow text-gold">Custom Manufacturing</p>
//             <h1 className="heading-xl mt-4 font-display font-medium text-cream">
//               <div className="mt-5 h-px w-16 bg-gold" />
//               Your Vision. <span className="text-gold">Our Craftsmanship.</span>
//               </div>
//             </h1>
//             <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/75">
//               We manufacture custom fiberglass statues based on your preferred
//               design, reference image, dimensions and finishing requirements.
//             </p>
//             <div className="mt-8">
//               <WhatsAppButton
//                 message={whatsappMessages.custom}
//                 label="Request Custom Manufacturing"
//                 variant="gold"
//               />
//             </div>
//           </div>
//           <div className="relative aspect-[4/5] w-full overflow-hidden">
//             <Image
//               src="/images/custom/custom-manufacturing.jpg"
//               alt="Custom fiberglass statue manufacturing by Ganesh Enterprises"
//               fill
//               priority
//               sizes="(max-width: 1024px) 100vw, 50vw"
//               className="object-cover"
//             />
//           </div>
//         </div>
//       </section>

//       <section className="bg-ivory py-16 lg:py-24">
//         <div className="container-custom">
//           <div className="max-w-2xl">
//             <p className="eyebrow text-gold">How It Works</p>
//             <h2 className="heading-lg mt-3 text-forest">
//               Our Custom Manufacturing Process
//             </h2>
//           </div>
//           <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
//             {steps.map((s, i) => (
//               <div key={s.title}>
//                 <span className="font-display text-3xl text-gold">
//                   0{i + 1}
//                 </span>
//                 <h3 className="mt-2 font-display text-lg text-forest">
//                   {s.title}
//                 </h3>
//                 <p className="mt-2 text-sm text-forest/65">{s.text}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="bg-beige/40 py-16 lg:py-24">
//         <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
//           <div>
//             <h2 className="heading-md text-forest">
//               Have a reference image or design?
//             </h2>
//             <p className="mt-4 text-sm leading-relaxed text-forest/70">
//               Share it directly on WhatsApp along with the approximate size and
//               finishing preference. We will review it and discuss how we can
//               manufacture it.
//             </p>
//             <div className="mt-6">
//               <WhatsAppButton
//                 message={whatsappMessages.custom}
//                 label="Share Your Reference on WhatsApp"
//                 variant="primary"
//               />
//             </div>
//           </div>
//           <div className="relative aspect-[4/3] w-full overflow-hidden">
//             <Image
//               src="/images/custom/design-reference.jpg"
//               alt="Reference image based fiberglass statue manufacturing"
//               fill
//               sizes="(max-width: 1024px) 100vw, 50vw"
//               className="object-cover"
//             />
//           </div>
//         </div>
//       </section>

//       <section className="bg-forest py-16 text-center text-ivory">
//         <div className="container-custom">
//           <h2 className="heading-lg mx-auto max-w-2xl font-display font-medium">
//             Ready to manufacture your custom fiber statue?
//           </h2>
//           <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
//             <WhatsAppButton
//               message={whatsappMessages.custom}
//               label="WhatsApp Us"
//               variant="gold"
//             />
//             <a href="/contact" className="btn-outline">
//               Contact Us <ArrowRight size={16} />
//             </a>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { whatsappMessages, siteConfig } from "@/lib/site";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Custom Fiber Murti Manufacturer — Design & Reference Based Statues",
  description:
    "Get custom fiberglass statues manufactured from your design, reference image, size and finishing requirements. Ganesh Enterprises, Mumbai.",
  alternates: { canonical: `${siteConfig.url}/custom-manufacturing` },
};

const steps = [
  {
    title: "Share Your Design",
    text: "Send a reference image, sketch or detailed requirement on WhatsApp.",
  },
  {
    title: "Confirm Size & Requirements",
    text: "We discuss size, finishing, quantity and delivery requirements.",
  },
  {
    title: "Manufacturing",
    text: "The fiber statue is manufactured with care and quality materials.",
  },
  {
    title: "Painting & Finishing",
    text: "Careful painting and detailing as per your chosen finish.",
  },
  {
    title: "Packaging & Dispatch",
    text: "Safe packaging and dispatch as per the agreed requirement.",
  },
];

export default function CustomPage() {
  return (
    <>
      {/* HERO — Deep Maroon */}
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Custom Manufacturing</p>
            <h1 className="heading-xl mt-5 font-display font-medium text-cream">
              Your Vision.{" "}
              <span className="text-gold">Our Craftsmanship.</span>
            </h1>
            <div className="mt-5 h-px w-16 bg-gold" />
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/75">
              We manufacture custom fiberglass statues based on your preferred
              design, reference image, dimensions and finishing requirements.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                message={whatsappMessages.custom}
                label="Request Custom Manufacturing"
                variant="gold"
              />
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/custom/custom-manufacturing.png"
              alt="Custom fiberglass statue manufacturing by Ganesh Enterprises"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/30" />
          </div>
        </div>
      </section>

      {/* PROCESS — Cream */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">How It Works</p>
            <h2 className="heading-lg mt-4 text-maroon">
              Our Custom Manufacturing Process
            </h2>
            <div className="gold-rule mt-5" />
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <div key={s.title} className="border-t border-maroon/15 pt-5">
                <span className="font-display text-3xl text-gold">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-lg text-maroon">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/65">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REFERENCE IMAGE — Cream-muted */}
      <section className="bg-cream-muted py-16 lg:py-24">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Reference Based</p>
            <h2 className="heading-md mt-4 text-maroon">
              Have a reference image or design?
            </h2>
            <div className="gold-rule mt-5" />
            <p className="mt-5 text-sm leading-relaxed text-charcoal/70">
              Share it directly on WhatsApp along with the approximate size and
              finishing preference. We will review it and discuss how we can
              manufacture it.
            </p>
            <div className="mt-6">
              <WhatsAppButton
                message={whatsappMessages.custom}
                label="Share Your Reference on WhatsApp"
                variant="primary"
              />
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/images/custom/design-reference.jpg"
              alt="Reference image based fiberglass statue manufacturing"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/30" />
          </div>
        </div>
      </section>

      {/* FINAL CTA — Deep Maroon */}
      <section className="bg-maroon py-20 text-center text-cream">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto h-px w-16 bg-gold" />
            <h2 className="heading-lg mt-6 font-display font-medium text-cream">
              Ready to manufacture your custom fiber statue?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-cream/70">
              Share your design or reference image and let's discuss your
              requirement.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                message={whatsappMessages.custom}
                label="WhatsApp Us"
                variant="gold"
              />
              <Link href="/contact" className="btn-outline">
                Contact Us <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}