// import type { Metadata } from "next";
// import Image from "next/image";
// import { whatsappMessages, siteConfig } from "@/lib/site";
// import WhatsAppButton from "@/components/WhatsAppButton";

// export const metadata: Metadata = {
//   title: "Fiber Murti Wholesale — Dealers, Distributors & Retailers",
//   description:
//     "Wholesale fiber murti supply from a direct manufacturer in Mumbai. Dealers, distributors, retailers and religious shops — contact Ganesh Enterprises for bulk enquiries.",
//   alternates: { canonical: `${siteConfig.url}/wholesale` },
// };

// const benefits = [
//   "Direct manufacturing connection — no middlemen",
//   "Multiple designs and sizes to choose from",
//   "Custom production based on requirement",
//   "Bulk order enquiries supported",
//   "Detailed finishing and quality checks",
//   "Business enquiry support",
// ];

// const audience = [
//   "Murti retailers",
//   "Religious shops",
//   "Wholesalers",
//   "Dealers",
//   "Distributors",
//   "Temple suppliers",
//   "Decorators",
//   "Architects & project buyers",
// ];

// export default function WholesalePage() {
//   return (
//     <>
//       <section className="bg-forest py-16 text-ivory lg:py-24">
//         <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
//           <div>
//             <p className="eyebrow">Wholesale & Business</p>
//             <h1 className="heading-xl mt-4 font-display font-medium">
//               Partner Directly with a Fiber Murti Manufacturer
//             </h1>
//             <p className="mt-5 max-w-lg text-sm leading-relaxed text-ivory/75">
//               For retailers, wholesalers, dealers, religious shops and bulk
//               buyers — connect with us directly for consistent supply and
//               manufacturing support.
//             </p>
//             <div className="mt-8">
//               <WhatsAppButton
//                 message={whatsappMessages.wholesale}
//                 label="Become a Wholesale Partner"
//                 variant="gold"
//               />
//             </div>
//           </div>
//           <div className="relative aspect-[4/3] w-full overflow-hidden">
//             <Image
//               src="/images/wholesale/wholesale.jpg"
//               alt="Wholesale fiber murti supply by Ganesh Enterprises, Mumbai"
//               fill
//               priority
//               sizes="(max-width: 1024px) 100vw, 50vw"
//               className="object-cover"
//             />
//           </div>
//         </div>
//       </section>

//       <section className="bg-ivory py-16 lg:py-24">
//         <div className="container-custom grid gap-12 lg:grid-cols-2">
//           <div>
//             <h2 className="heading-md text-forest">Why Partner With Us</h2>
//             <ul className="mt-6 space-y-3">
//               {benefits.map((b) => (
//                 <li key={b} className="flex items-start gap-3 text-sm text-forest/80">
//                   <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
//                   {b}
//                 </li>
//               ))}
//             </ul>
//           </div>
//           <div>
//             <h2 className="heading-md text-forest">Who We Supply To</h2>
//             <ul className="mt-6 grid grid-cols-2 gap-3">
//               {audience.map((a) => (
//                 <li
//                   key={a}
//                   className="border border-forest/15 px-4 py-3 text-sm text-forest/80"
//                 >
//                   {a}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </section>

//       <section className="bg-beige/40 py-16 lg:py-24">
//         <div className="container-custom">
//           <h2 className="heading-md text-forest">How to Start</h2>
//           <div className="mt-8 grid gap-6 sm:grid-cols-3">
//             {[
//               {
//                 t: "Send Your Requirement",
//                 d: "Message us on WhatsApp with the products, sizes and quantity you need.",
//               },
//               {
//                 t: "Discuss Details",
//                 d: "We discuss design, size, finishing, quantity and supply details.",
//               },
//               {
//                 t: "Receive Quotation",
//                 d: "We share a quotation based on your confirmed requirement.",
//               },
//             ].map((s, i) => (
//               <div key={s.t} className="border-t border-forest/15 pt-5">
//                 <span className="font-display text-2xl text-gold">
//                   0{i + 1}
//                 </span>
//                 <h3 className="mt-2 font-display text-xl text-forest">
//                   {s.t}
//                 </h3>
//                 <p className="mt-2 text-sm text-forest/65">{s.d}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="bg-forest py-16 text-center text-ivory">
//         <div className="container-custom">
//           <h2 className="heading-lg mx-auto max-w-xl font-display font-medium">
//             Let's build a long-term supply partnership.
//           </h2>
//           <div className="mt-8">
//             <WhatsAppButton
//               message={whatsappMessages.wholesale}
//               label="Send Wholesale Enquiry"
//               variant="gold"
//             />
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


import type { Metadata } from "next";
import Image from "next/image";
import { whatsappMessages, siteConfig } from "@/lib/site";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Fiber Murti Wholesale — Dealers, Distributors & Retailers",
  description:
    "Wholesale fiber murti supply from a direct manufacturer in Mumbai. Dealers, distributors, retailers and religious shops — contact Ganesh Enterprises for bulk enquiries.",
  alternates: { canonical: `${siteConfig.url}/wholesale` },
};

const benefits = [
  "Direct manufacturing connection — no middlemen",
  "Multiple designs and sizes to choose from",
  "Custom production based on requirement",
  "Bulk order enquiries supported",
  "Detailed finishing and quality checks",
  "Business enquiry support",
];

const audience = [
  "Murti retailers",
  "Religious shops",
  "Wholesalers",
  "Dealers",
  "Distributors",
  "Temple suppliers",
  "Decorators",
  "Architects & project buyers",
];

export default function WholesalePage() {
  return (
    <>
      {/* HERO — Deep Maroon */}
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Wholesale & Business</p>
            <h1 className="heading-xl mt-5 font-display font-medium text-cream">
              Partner Directly with a Fiber Murti Manufacturer
            </h1>
            <div className="mt-5 h-px w-16 bg-gold" />
            <p className="mt-5 max-w-lg text-sm leading-relaxed text-cream/75">
              For retailers, wholesalers, dealers, religious shops and bulk
              buyers — connect with us directly for consistent supply and
              manufacturing support.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                message={whatsappMessages.wholesale}
                label="Become a Wholesale Partner"
                variant="gold"
              />
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <Image
              src="/images/wholesale/wholesale.png"
              alt="Wholesale fiber murti supply by Ganesh Enterprises, Mumbai"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/30" />
          </div>
        </div>
      </section>

      {/* BENEFITS & AUDIENCE — Cream */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Why Partner With Us</p>
            <h2 className="heading-md mt-4 text-maroon">
              Business Benefits
            </h2>
            <div className="gold-rule mt-5" />
            <ul className="mt-6 space-y-3">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-sm text-charcoal/80"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow text-gold">Our Clientele</p>
            <h2 className="heading-md mt-4 text-maroon">Who We Supply To</h2>
            <div className="gold-rule mt-5" />
            <ul className="mt-6 grid grid-cols-2 gap-3">
              {audience.map((a) => (
                <li
                  key={a}
                  className="border border-maroon/15 bg-white/50 px-4 py-3 text-sm text-charcoal/80"
                >
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW TO START — Cream-muted */}
      <section className="bg-cream-muted py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Getting Started</p>
            <h2 className="heading-md mt-4 text-maroon">How to Start</h2>
            <div className="gold-rule mt-5" />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {[
              {
                t: "Send Your Requirement",
                d: "Message us on WhatsApp with the products, sizes and quantity you need.",
              },
              {
                t: "Discuss Details",
                d: "We discuss design, size, finishing, quantity and supply details.",
              },
              {
                t: "Receive Quotation",
                d: "We share a quotation based on your confirmed requirement.",
              },
            ].map((s, i) => (
              <div key={s.t} className="border-t border-maroon/15 pt-5">
                <span className="font-display text-2xl text-gold">
                  0{i + 1}
                </span>
                <h3 className="mt-2 font-display text-xl text-maroon">
                  {s.t}
                </h3>
                <p className="mt-2 text-sm text-charcoal/65">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA — Deep Maroon */}
      <section className="bg-maroon py-20 text-center text-cream">
        <div className="container-custom">
          <div className="mx-auto max-w-xl">
            <div className="mx-auto h-px w-16 bg-gold" />
            <h2 className="heading-lg mt-6 font-display font-medium text-cream">
              Let's build a long-term supply partnership.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-cream/70">
              Send your wholesale requirement and we will respond with catalogue
              and pricing details.
            </p>
            <div className="mt-8">
              <WhatsAppButton
                message={whatsappMessages.wholesale}
                label="Send Wholesale Enquiry"
                variant="gold"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}