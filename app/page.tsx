// import type { Metadata } from "next";
// import Image from "next/image";
// import Link from "next/link";
// import {
//   Factory,
//   PencilRuler,
//   Sparkles,
//   PackageCheck,
//   ArrowRight,
//   Quote,
// } from "lucide-react";
// import { categories, products } from "@/data/products";
// import ProductCard from "@/components/ProductCard";
// import CategoryCard from "@/components/CategoryCard";
// import WhatsAppButton from "@/components/WhatsAppButton";
// import FAQ from "@/components/FAQ";
// import { siteConfig, whatsappMessages } from "@/lib/site";

// export const metadata: Metadata = {
//   title: "Premium Fiber Murti Manufacturer in Mumbai",
//   description:
//     "Ganesh Enterprises is a premium fiber murti manufacturer in Mumbai. Custom fiberglass statues, religious murtis, wholesale and bulk manufacturing for dealers and distributors.",
//   alternates: { canonical: siteConfig.url },
// };

// const usps = [
//   {
//     icon: Factory,
//     title: "Direct Manufacturer",
//     text: "Buy directly from the manufacturer — no middlemen.",
//   },
//   {
//     icon: PencilRuler,
//     title: "Custom Designs",
//     text: "Statues manufactured from your design or reference image.",
//   },
//   {
//     icon: Sparkles,
//     title: "Detailed Finishing",
//     text: "Careful surface preparation, painting and detailing.",
//   },
//   {
//     icon: PackageCheck,
//     title: "Wholesale & Bulk Orders",
//     text: "Reliable supply for retailers, dealers and distributors.",
//   },
// ];

// const process = [
//   { step: "01", title: "Design & Planning" },
//   { step: "02", title: "Manufacturing" },
//   { step: "03", title: "Surface Preparation" },
//   { step: "04", title: "Painting & Detailing" },
//   { step: "05", title: "Quality Checking" },
//   { step: "06", title: "Packaging" },
// ];

// const customSteps = [
//   "Share Your Design",
//   "Confirm Size & Requirements",
//   "Manufacturing",
//   "Painting & Finishing",
//   "Packaging & Dispatch",
// ];

// const faqs = [
//   {
//     q: "Are you a fiber murti manufacturer?",
//     a: "Yes. Ganesh Enterprises is a fiber murti manufacturer based in Mumbai, manufacturing fiberglass statues of various types.",
//   },
//   {
//     q: "Do you accept custom designs?",
//     a: "Yes. We manufacture statues based on your design, reference image, size and finishing requirements.",
//   },
//   {
//     q: "Can I order different statue sizes?",
//     a: "Yes. Size can be discussed and manufactured based on your requirement. Please contact us on WhatsApp with your requirement.",
//   },
//   {
//     q: "Do you provide wholesale supply?",
//     a: "Yes, we supply to retailers, wholesalers, dealers, distributors and religious shops. Contact us for wholesale enquiries.",
//   },
//   {
//     q: "Can retailers contact you directly?",
//     a: "Yes. Retailers can contact us directly via WhatsApp or the enquiry form.",
//   },
//   {
//     q: "Can I send a reference image?",
//     a: "Yes. You can share a reference image on WhatsApp and we will discuss feasibility, size and finishing.",
//   },
//   {
//     q: "Do you supply outside Mumbai?",
//     a: "Yes. We can discuss supply outside Mumbai. Contact us with your location and requirement.",
//   },
//   {
//     q: "How can I get a wholesale quotation?",
//     a: "Send your requirement via WhatsApp or the enquiry form with product details and quantity, and we will get back to you.",
//   },
// ];

// export default function HomePage() {
//   const featured = products.filter((p) => p.featured).slice(0, 6);

//   return (
//     <>
//       {/* HERO — Deep Maroon */}
//       <section className="relative overflow-hidden bg-maroon text-cream">
//         {/* Subtle gold radial glow */}
//         <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
//         <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

//         <div className="container-custom relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
//           <div>
//             <p className="eyebrow eyebrow-center text-gold lg:eyebrow">
//               <span className="h-px w-8 bg-gold" />
//               Premium Fiber Murti Manufacturer
//             </p>
//             <h1 className="heading-xl mt-6 font-display font-medium text-cream">
//               Premium Fiber Murti
//               <br />
//               <span className="text-gold">Manufacturer</span> in Mumbai
//             </h1>
//             <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/85">
//               Custom Fiber Statues Crafted with Detail, Quality and Premium
//               Finishing.
//             </p>
//             <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/60">
//               From religious statues to custom-designed fiberglass sculptures,
//               we manufacture statues according to your design, size and finishing
//               requirements.
//             </p>
//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <Link href="/products" className="btn-gold">
//                 Explore Catalogue
//                 <ArrowRight size={16} />
//               </Link>
//               <WhatsAppButton
//                 message={whatsappMessages.general}
//                 label="Request a Quote"
//                 variant="outline"
//               />
//             </div>
//             {/* Trust strip */}
//             <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gold/20 pt-6">
//               {[
//                 { k: "Direct", v: "Manufacturer" },
//                 { k: "Custom", v: "Designs" },
//                 { k: "Bulk", v: "Orders" },
//               ].map((t) => (
//                 <div key={t.k}>
//                   <p className="font-display text-lg text-gold">{t.k}</p>
//                   <p className="text-[11px] uppercase tracking-wider text-cream/50">
//                     {t.v}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-square">
//             <Image
//               src="/images/hero/jesus.jpeg"
//               alt="Premium fiber murti manufactured by Ganesh Enterprises, Mumbai"
//               fill
//               priority
//               sizes="(max-width: 1024px) 100vw, 50vw"
//               className="object-cover"
//             />
//             {/* Gold frame accent */}
//             <div className="pointer-events-none absolute inset-3 border border-gold/40" />
//           </div>
//         </div>
//       </section>

//       {/* USPs — Cream */}
//       <section className="bg-cream py-16">
//         <div className="container-custom grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
//           {usps.map(({ icon: Icon, title, text }) => (
//             <div key={title} className="group">
//               <div className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-white text-gold transition-colors group-hover:bg-maroon group-hover:text-gold">
//                 <Icon size={22} strokeWidth={1.5} />
//               </div>
//               <h2 className="mt-4 font-display text-lg text-maroon">{title}</h2>
//               <p className="mt-1 text-sm text-charcoal/60">{text}</p>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* CATEGORIES — Cream-muted */}
//       <section className="bg-cream-muted py-16 lg:py-24">
//         <div className="container-custom">
//           <div className="max-w-2xl">
//             <p className="eyebrow text-gold">Our Categories</p>
//             <h2 className="heading-lg mt-4 text-maroon">
//               Fiber Statues for Every Requirement
//             </h2>
//             <div className="gold-rule mt-5" />
//             <p className="mt-5 text-charcoal/70">
//               From religious murtis to decorative and custom sculptures — explore
//               our manufacturing categories.
//             </p>
//           </div>
//           <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {categories.map((c) => (
//               <CategoryCard key={c.slug} {...c} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* FEATURED — Cream */}
//       <section className="bg-cream py-16 lg:py-24">
//         <div className="container-custom">
//           <div className="flex flex-wrap items-end justify-between gap-4">
//             <div>
//               <p className="eyebrow text-gold">Featured Products</p>
//               <h2 className="heading-lg mt-4 text-maroon">
//                 Selected Fiber Murtis
//               </h2>
//               <div className="gold-rule mt-5" />
//             </div>
//             <Link
//               href="/products"
//               className="inline-flex items-center gap-2 text-sm font-medium text-maroon hover:text-gold"
//             >
//               View Full Catalogue <ArrowRight size={16} />
//             </Link>
//           </div>
//           <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {featured.map((p) => (
//               <ProductCard key={p.id} product={p} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CUSTOM MANUFACTURING — Deep Maroon */}
//       <section className="bg-maroon py-16 text-cream lg:py-24">
//         <div className="container-custom grid gap-12 lg:grid-cols-2">
//           <div>
//             <p className="eyebrow text-gold">Custom Manufacturing</p>
//             <h2 className="heading-lg mt-4 text-cream">
//               Your Vision.
//               <br />
//               <span className="text-gold">Our Craftsmanship.</span>
//             </h2>
//             <div className="mt-5 h-px w-16 bg-gold" />
//             <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70">
//               We manufacture custom fiberglass statues based on your preferred
//               design, reference image, dimensions and finishing requirements.
//             </p>
//             <ol className="mt-8 space-y-4">
//               {customSteps.map((s, i) => (
//                 <li key={s} className="flex items-start gap-4">
//                   <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold/50 text-xs text-gold">
//                     {i + 1}
//                   </span>
//                   <span className="pt-1 text-sm text-cream/85">{s}</span>
//                 </li>
//               ))}
//             </ol>
//             <div className="mt-8">
//               <WhatsAppButton
//                 message={whatsappMessages.custom}
//                 label="Request Custom Manufacturing"
//                 variant="gold"
//               />
//             </div>
//           </div>
//           <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto">
//             <Image
//               src="/images/custom/custom-manufacturing.png"
//               alt="Custom fiberglass statue manufacturing at Ganesh Enterprises"
//               fill
//               sizes="(max-width: 1024px) 100vw, 50vw"
//               className="object-cover"
//             />
//             <div className="pointer-events-none absolute inset-3 border border-gold/30" />
//           </div>
//         </div>
//       </section>

//       {/* PROCESS — Cream-muted */}
//       <section className="bg-cream-muted py-16 lg:py-24">
//         <div className="container-custom">
//           <div className="max-w-2xl">
//             <p className="eyebrow text-gold">Our Process</p>
//             <h2 className="heading-lg mt-4 text-maroon">How We Manufacture</h2>
//             <div className="gold-rule mt-5" />
//           </div>
//           <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {process.map((p) => (
//               <div key={p.step} className="border-t border-maroon/15 pt-6">
//                 <span className="font-display text-3xl text-gold">
//                   {p.step}
//                 </span>
//                 <h3 className="mt-2 font-display text-xl text-maroon">
//                   {p.title}
//                 </h3>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* WHOLESALE — Deep Maroon */}
//       <section className="bg-maroon py-16 text-cream lg:py-24">
//         <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
//           <div>
//             <p className="eyebrow text-gold">Wholesale & Business</p>
//             <h2 className="heading-lg mt-4 text-cream">
//               Partner Directly with a Fiber Murti Manufacturer
//             </h2>
//             <div className="mt-5 h-px w-16 bg-gold" />
//             <p className="mt-5 text-sm leading-relaxed text-cream/70">
//               Retailers, wholesalers, dealers, religious shops and bulk buyers —
//               connect with us directly for consistent supply and custom
//               manufacturing.
//             </p>
//             <ul className="mt-6 grid gap-3 text-sm text-cream/85 sm:grid-cols-2">
//               {[
//                 "Direct manufacturing connection",
//                 "Multiple designs and sizes",
//                 "Custom production",
//                 "Bulk order enquiries",
//                 "Detailed finishing",
//                 "Business enquiry support",
//               ].map((x) => (
//                 <li key={x} className="flex items-start gap-2">
//                   <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold" />
//                   {x}
//                 </li>
//               ))}
//             </ul>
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
//               src="/images/wholesale/wholesale.png"
//               alt="Wholesale fiber murti manufacturing for dealers in India"
//               fill
//               sizes="(max-width: 1024px) 100vw, 50vw"
//               className="object-cover"
//             />
//             <div className="pointer-events-none absolute inset-3 border border-gold/30" />
//           </div>
//         </div>
//       </section>

//       {/* GALLERY — Cream */}
//       <section className="bg-cream py-16 lg:py-24">
//         <div className="container-custom">
//           <div className="max-w-2xl">
//             <p className="eyebrow text-gold">Gallery</p>
//             <h2 className="heading-lg mt-4 text-maroon">
//               Inside Our Workshop
//             </h2>
//             <div className="gold-rule mt-5" />
//           </div>
//           <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
//             {[
//               "gallery-1.jpeg",
//               "gallery-2.png",
//               "gallery-3.png",
//               "gallery-4.jpeg",
//               "gallery-5.jpeg",
//               "gallery-6.jpeg",
//               // "gallery-4.jpeg",
//               // "gallery-1.jpeg",
//             ].map((img, i) => (
//               <div
//                 key={img}
//                 className="group relative aspect-square overflow-hidden bg-cream-muted"
//               >
//                 <Image
//                   src={`/images/gallery/${img}`}
//                   alt={`Fiber statue manufacturing gallery image ${i + 1} — Ganesh Enterprises`}
//                   fill
//                   sizes="(max-width: 768px) 50vw, 25vw"
//                   className="object-cover transition-transform duration-500 group-hover:scale-105"
//                 />
//                 <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-maroon/5 transition-all group-hover:ring-gold/40" />
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* TESTIMONIALS — Cream-muted */}
//       <section className="bg-cream-muted py-16 lg:py-24">
//         <div className="container-custom">
//           <div className="max-w-2xl">
//             <p className="eyebrow text-gold">Client Feedback</p>
//             <h2 className="heading-lg mt-4 text-maroon">
//               Trusted by Businesses
//             </h2>
//             <div className="gold-rule mt-5" />
//             <p className="mt-5 text-charcoal/70">
//               We value long-term relationships with retailers, dealers and
//               businesses. Client feedback will be shared here as we collect it.
//             </p>
//           </div>
//           <div className="mt-10 flex items-center gap-4 border border-dashed border-maroon/25 bg-white/60 p-8">
//             <Quote className="shrink-0 text-gold" size={36} />
//             <p className="font-display text-xl text-maroon/50">
//               Testimonials coming soon
//             </p>
//           </div>
//         </div>
//       </section>

//       {/* FAQ — Cream */}
//       <section className="bg-cream py-16 lg:py-24">
//         <div className="container-custom grid gap-12 lg:grid-cols-3">
//           <div>
//             <p className="eyebrow text-gold">FAQ</p>
//             <h2 className="heading-lg mt-4 text-maroon">
//               Frequently Asked Questions
//             </h2>
//             <div className="gold-rule mt-5" />
//             <p className="mt-5 text-sm text-charcoal/65">
//               Still have a question? Message us on WhatsApp — we usually reply
//               quickly during business hours.
//             </p>
//             <div className="mt-6">
//               <WhatsAppButton
//                 message={whatsappMessages.general}
//                 label="Ask on WhatsApp"
//                 variant="outline-dark"
//               />
//             </div>
//           </div>
//           <div className="lg:col-span-2">
//             <FAQ items={faqs} />
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA — Deep Maroon */}
//       <section className="bg-maroon py-20 text-center text-cream">
//         <div className="container-custom">
//           <div className="mx-auto max-w-2xl">
//             <div className="mx-auto h-px w-16 bg-gold" />
//             <h2 className="heading-lg mt-6 font-display font-medium text-cream">
//               Looking for a Reliable Fiber Murti Manufacturer?
//             </h2>
//             <p className="mx-auto mt-4 max-w-xl text-sm text-cream/70">
//               Connect with Ganesh Enterprises for wholesale supply, custom
//               manufacturing and fiberglass statues.
//             </p>
//             <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
//               <WhatsAppButton
//                 message={whatsappMessages.general}
//                 label="WhatsApp Us"
//                 variant="gold"
//               />
//               <Link href="/contact" className="btn-outline">
//                 Request a Quote
//               </Link>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Factory,
  PencilRuler,
  Sparkles,
  PackageCheck,
  ArrowRight,
  Quote,
} from "lucide-react";
import { categories, products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import CategoryCard from "@/components/CategoryCard";
import WhatsAppButton from "@/components/WhatsAppButton";
import FAQ from "@/components/FAQ";
import { siteConfig, whatsappMessages } from "@/lib/site";

export const metadata: Metadata = {
  title: "Premium Fiber Murti Manufacturer in Mumbai",
  description:
    "Ganesh Enterprises is a premium fiber murti manufacturer in Mumbai. Custom fiberglass statues, religious murtis, wholesale and bulk manufacturing for dealers and distributors.",
  alternates: { canonical: siteConfig.url },
};

const usps = [
  {
    icon: Factory,
    title: "Direct Manufacturer",
    text: "Buy directly from the manufacturer — no middlemen.",
  },
  {
    icon: PencilRuler,
    title: "Custom Designs",
    text: "Statues manufactured from your design or reference image.",
  },
  {
    icon: Sparkles,
    title: "Detailed Finishing",
    text: "Careful surface preparation, painting and detailing.",
  },
  {
    icon: PackageCheck,
    title: "Wholesale & Bulk Orders",
    text: "Reliable supply for retailers, dealers and distributors.",
  },
];

const process = [
  { step: "01", title: "Design & Planning" },
  { step: "02", title: "Manufacturing" },
  { step: "03", title: "Surface Preparation" },
  { step: "04", title: "Painting & Detailing" },
  { step: "05", title: "Quality Checking" },
  { step: "06", title: "Packaging" },
];

const customSteps = [
  "Share Your Design",
  "Confirm Size & Requirements",
  "Manufacturing",
  "Painting & Finishing",
  "Packaging & Dispatch",
];

const testimonials = [
  {
    name: "Rajesh Sharma",
    role: "Proprietor, Shree Krishna Pooja Bhandar",
    location: "Dadar, Mumbai",
    quote:
      "We have been sourcing fiber murtis from Ganesh Enterprises for our retail store for over two years. Their finishing quality, facial detailing, and timely bulk delivery are unmatched.",
  },
  {
    name: "Vikram Deshmukh",
    role: "Wholesale Distributor, Omkar Arts",
    location: "Pune",
    quote:
      "Dealing directly with the manufacturer saves us margin and ensures consistent stock during festive seasons. Their packaging is solid and statues arrive without a single scratch.",
  },
  {
    name: "Manish Patel",
    role: "Event & Temple Decor Consultant",
    location: "Ahmedabad",
    quote:
      "We shared a reference image for a custom 6-foot fiberglass statue, and the final output exceeded our expectations. Great craftsmanship and very cooperative team.",
  },
];

const faqs = [
  {
    q: "Are you a fiber murti manufacturer?",
    a: "Yes. Ganesh Enterprises is a fiber murti manufacturer based in Mumbai, manufacturing fiberglass statues of various types.",
  },
  {
    q: "Do you accept custom designs?",
    a: "Yes. We manufacture statues based on your design, reference image, size and finishing requirements.",
  },
  {
    q: "Can I order different statue sizes?",
    a: "Yes. Size can be discussed and manufactured based on your requirement. Please contact us on WhatsApp with your requirement.",
  },
  {
    q: "Do you provide wholesale supply?",
    a: "Yes, we supply to retailers, wholesalers, dealers, distributors and religious shops. Contact us for wholesale enquiries.",
  },
  {
    q: "Can retailers contact you directly?",
    a: "Yes. Retailers can contact us directly via WhatsApp or the enquiry form.",
  },
  {
    q: "Can I send a reference image?",
    a: "Yes. You can share a reference image on WhatsApp and we will discuss feasibility, size and finishing.",
  },
  {
    q: "Do you supply outside Mumbai?",
    a: "Yes. We can discuss supply outside Mumbai. Contact us with your location and requirement.",
  },
  {
    q: "How can I get a wholesale quotation?",
    a: "Send your requirement via WhatsApp or the enquiry form with product details and quantity, and we will get back to you.",
  },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured).slice(0, 6);

  return (
    <>
      {/* HERO — Deep Maroon */}
      <section className="relative overflow-hidden bg-maroon text-cream">
        {/* Subtle gold radial glow */}
        <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold/5 blur-3xl" />

        <div className="container-custom relative grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="eyebrow eyebrow-center text-gold lg:eyebrow">
              <span className="h-px w-8 bg-gold" />
              Premium Fiber Murti Manufacturer
            </p>
            <h1 className="heading-xl mt-6 font-display font-medium text-cream">
              Premium Fiber Murti
              <br />
              <span className="text-gold">Manufacturer</span> in Mumbai
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/85">
              Custom Fiber Statues Crafted with Detail, Quality and Premium
              Finishing.
            </p>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-cream/60">
              From religious statues to custom-designed fiberglass sculptures,
              we manufacture statues according to your design, size and finishing
              requirements.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-gold">
                Explore Catalogue
                <ArrowRight size={16} />
              </Link>
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Request a Quote"
                variant="outline"
              />
            </div>
            {/* Trust strip */}
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-gold/20 pt-6">
              {[
                { k: "Direct", v: "Manufacturer" },
                { k: "Custom", v: "Designs" },
                { k: "Bulk", v: "Orders" },
              ].map((t) => (
                <div key={t.k}>
                  <p className="font-display text-lg text-gold">{t.k}</p>
                  <p className="text-[11px] uppercase tracking-wider text-cream/50">
                    {t.v}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-square">
            <Image
              src="/images/hero/ganesh_idol.png"
              alt="Premium fiber murti manufactured by Ganesh Enterprises, Mumbai"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {/* Gold frame accent */}
            <div className="pointer-events-none absolute inset-3 border border-gold/40" />
          </div>
        </div>
      </section>

      {/* USPs — Cream */}
      <section className="bg-cream py-16">
        <div className="container-custom grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {usps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="group">
              <div className="flex h-12 w-12 items-center justify-center border border-gold/40 bg-white text-gold transition-colors group-hover:bg-maroon group-hover:text-gold">
                <Icon size={22} strokeWidth={1.5} />
              </div>
              <h2 className="mt-4 font-display text-lg text-maroon">{title}</h2>
              <p className="mt-1 text-sm text-charcoal/60">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CATEGORIES — Cream-muted */}
      <section className="bg-cream-muted py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Our Categories</p>
            <h2 className="heading-lg mt-4 text-maroon">
              Fiber Statues for Every Requirement
            </h2>
            <div className="gold-rule mt-5" />
            <p className="mt-5 text-charcoal/70">
              From religious murtis to decorative and custom sculptures — explore
              our manufacturing categories.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <CategoryCard key={c.slug} {...c} />
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED — Cream */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-gold">Featured Products</p>
              <h2 className="heading-lg mt-4 text-maroon">
                Selected Fiber Murtis
              </h2>
              <div className="gold-rule mt-5" />
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-medium text-maroon hover:text-gold"
            >
              View Full Catalogue <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOM MANUFACTURING — Deep Maroon */}
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Custom Manufacturing</p>
            <h2 className="heading-lg mt-4 text-cream">
              Your Vision.
              <br />
              <span className="text-gold">Our Craftsmanship.</span>
            </h2>
            <div className="mt-5 h-px w-16 bg-gold" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70">
              We manufacture custom fiberglass statues based on your preferred
              design, reference image, dimensions and finishing requirements.
            </p>
            <ol className="mt-8 space-y-4">
              {customSteps.map((s, i) => (
                <li key={s} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-gold/50 text-xs text-gold">
                    {i + 1}
                  </span>
                  <span className="pt-1 text-sm text-cream/85">{s}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <WhatsAppButton
                message={whatsappMessages.custom}
                label="Request Custom Manufacturing"
                variant="gold"
              />
            </div>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden lg:aspect-auto">
            <Image
              src="/images/custom/custom-manufacturing.png"
              alt="Custom fiberglass statue manufacturing at Ganesh Enterprises"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/30" />
          </div>
        </div>
      </section>

      {/* PROCESS — Cream-muted */}
      <section className="bg-cream-muted py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Our Process</p>
            <h2 className="heading-lg mt-4 text-maroon">How We Manufacture</h2>
            <div className="gold-rule mt-5" />
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {process.map((p) => (
              <div key={p.step} className="border-t border-maroon/15 pt-6">
                <span className="font-display text-3xl text-gold">
                  {p.step}
                </span>
                <h3 className="mt-2 font-display text-xl text-maroon">
                  {p.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHOLESALE — Deep Maroon */}
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-gold">Wholesale & Business</p>
            <h2 className="heading-lg mt-4 text-cream">
              Partner Directly with a Fiber Murti Manufacturer
            </h2>
            <div className="mt-5 h-px w-16 bg-gold" />
            <p className="mt-5 text-sm leading-relaxed text-cream/70">
              Retailers, wholesalers, dealers, religious shops and bulk buyers —
              connect with us directly for consistent supply and custom
              manufacturing.
            </p>
            <ul className="mt-6 grid gap-3 text-sm text-cream/85 sm:grid-cols-2">
              {[
                "Direct manufacturing connection",
                "Multiple designs and sizes",
                "Custom production",
                "Bulk order enquiries",
                "Detailed finishing",
                "Business enquiry support",
              ].map((x) => (
                <li key={x} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-gold" />
                  {x}
                </li>
              ))}
            </ul>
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
              alt="Wholesale fiber murti manufacturing for dealers in India"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/30" />
          </div>
        </div>
      </section>

      {/* GALLERY — Cream */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Gallery</p>
            <h2 className="heading-lg mt-4 text-maroon">
              Inside Our Workshop
            </h2>
            <div className="gold-rule mt-5" />
          </div>
          <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {[
              "gallery-7.png",
              "gallery-2.png",
              "gallery-3.png",
              "gallery-4.jpeg",
              "gallery-5.jpeg",
              "gallery-6.jpeg",
            ].map((img, i) => (
              <div
                key={img}
                className="group relative aspect-square overflow-hidden bg-cream-muted"
              >
                <Image
                  src={`/images/gallery/${img}`}
                  alt={`Fiber statue manufacturing gallery image ${i + 1} — Ganesh Enterprises`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-maroon/5 transition-all group-hover:ring-gold/40" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — Cream-muted */}
      <section className="bg-cream-muted py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Client Feedback</p>
            <h2 className="heading-lg mt-4 text-maroon">
              Trusted by Businesses
            </h2>
            <div className="gold-rule mt-5" />
            <p className="mt-5 text-charcoal/70">
              We value long-term relationships with retailers, dealers and
              businesses across India.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between border border-maroon/10 bg-white p-8 shadow-sm transition-colors hover:border-gold/50"
              >
                <div>
                  <Quote className="text-gold/80" size={28} strokeWidth={1.5} />
                  <p className="mt-4 text-sm leading-relaxed text-charcoal/80">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-maroon/10 pt-4">
                  <p className="font-display text-base font-medium text-maroon">
                    {t.name}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/60">
                    {t.role} &bull; {t.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ — Cream */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-3">
          <div>
            <p className="eyebrow text-gold">FAQ</p>
            <h2 className="heading-lg mt-4 text-maroon">
              Frequently Asked Questions
            </h2>
            <div className="gold-rule mt-5" />
            <p className="mt-5 text-sm text-charcoal/65">
              Still have a question? Message us on WhatsApp — we usually reply
              quickly during business hours.
            </p>
            <div className="mt-6">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Ask on WhatsApp"
                variant="outline-dark"
              />
            </div>
          </div>
          <div className="lg:col-span-2">
            <FAQ items={faqs} />
          </div>
        </div>
      </section>

      {/* FINAL CTA — Deep Maroon */}
      <section className="bg-maroon py-20 text-center text-cream">
        <div className="container-custom">
          <div className="mx-auto max-w-2xl">
            <div className="mx-auto h-px w-16 bg-gold" />
            <h2 className="heading-lg mt-6 font-display font-medium text-cream">
              Looking for a Reliable Fiber Murti Manufacturer?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm text-cream/70">
              Connect with Ganesh Enterprises for wholesale supply, custom
              manufacturing and fiberglass statues.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="WhatsApp Us"
                variant="gold"
              />
              <Link href="/contact" className="btn-outline">
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}