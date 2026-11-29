// import type { Metadata } from "next";
// import Image from "next/image";
// import { siteConfig, whatsappMessages } from "@/lib/site";
// import WhatsAppButton from "@/components/WhatsAppButton";

// export const metadata: Metadata = {
//   title: "About Ganesh Enterprises — Fiber Murti Manufacturer in Mumbai",
//   description:
//     "Ganesh Enterprises is a fiber murti and fiberglass statue manufacturer based in Mumbai, serving retailers, dealers, businesses and custom buyers across India.",
//   alternates: { canonical: `${siteConfig.url}/about` },
// };

// export default function AboutPage() {
//   return (
//     <>
//       <section className="bg-forest py-16 text-ivory lg:py-24">
//         <div className="container-custom">
//           <p className="eyebrow">About Us</p>
//           <h1 className="heading-xl mt-4 max-w-2xl font-display font-medium">
//             A Fiber Murti Manufacturer Based in Mumbai
//           </h1>
//           <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory/75">
//             Ganesh Enterprises manufactures fiber murtis and fiberglass statues
//             for businesses and individual customers. Our focus is quality
//             manufacturing, detailed finishing and flexible custom production.
//           </p>
//         </div>
//       </section>

//       <section className="bg-ivory py-16 lg:py-24">
//         <div className="container-custom grid items-start gap-12 lg:grid-cols-2">
//           <div className="relative aspect-[4/5] w-full overflow-hidden">
//             <Image
//               src="/images/about/about.jpg"
//               alt="Ganesh Enterprises fiber statue workshop in Mumbai"
//               fill
//               sizes="(max-width: 1024px) 100vw, 50vw"
//               className="object-cover"
//             />
//           </div>
//           <div>
//             <h2 className="heading-md text-forest">Our Approach</h2>
//             <div className="mt-5 space-y-4 text-sm leading-relaxed text-forest/75">
//               <p>
//                 We manufacture fiber statues across religious, decorative and
//                 custom categories. Our work is based on a simple principle —
//                 manufacture to the requirement, finish with care and maintain
//                 clear communication with the buyer.
//               </p>
//               <p>
//                 As a direct manufacturer, we work with retailers, wholesalers,
//                 dealers and individual buyers. Whether the requirement is a
//                 single custom statue or a bulk order, we discuss the design,
//                 size and finishing before manufacturing.
//               </p>
//               <p>
//                 If you have a reference image, design or specific requirement,
//                 you can share it directly on WhatsApp and we will review it.
//               </p>
//             </div>
//             <div className="mt-8">
//               <WhatsAppButton
//                 message={whatsappMessages.general}
//                 label="Talk to Us on WhatsApp"
//                 variant="primary"
//               />
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-beige/40 py-16 lg:py-24">
//         <div className="container-custom">
//           <h2 className="heading-md text-forest">What We Manufacture</h2>
//           <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {[
//               "Fiber religious statues",
//               "Hindu deity statues",
//               "Christian statues",
//               "Buddha statues",
//               "Decorative and garden statues",
//               "Custom-designed fiberglass statues",
//               "Wholesale and bulk manufacturing",
//               "Retail orders",
//               "Painting and detailed finishing",
//             ].map((x) => (
//               <div key={x} className="border-t border-forest/15 pt-4">
//                 <p className="text-sm text-forest/80">{x}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig, whatsappMessages } from "@/lib/site";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "About Ganesh Enterprises — Fiber Murti Manufacturer in Mumbai",
  description:
    "Ganesh Enterprises is a fiber murti and fiberglass statue manufacturer based in Mumbai, serving retailers, dealers, businesses and custom buyers across India.",
  alternates: { canonical: `${siteConfig.url}/about` },
};

const offerings = [
  "Fiber religious statues",
  "Hindu deity statues",
  "Christian statues",
  "Buddha statues",
  "Decorative and garden statues",
  "Custom-designed fiberglass statues",
  "Wholesale and bulk manufacturing",
  "Retail orders",
  "Painting and detailed finishing",
];

export default function AboutPage() {
  return (
    <>
      {/* HERO — Deep Maroon */}
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom">
          <p className="eyebrow text-gold">About Us</p>
          <h1 className="heading-xl mt-5 max-w-2xl font-display font-medium text-cream">
            A Fiber Murti Manufacturer Based in Mumbai
          </h1>
          <div className="mt-5 h-px w-16 bg-gold" />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75">
            Ganesh Enterprises manufactures fiber murtis and fiberglass statues
            for businesses and individual customers. Our focus is quality
            manufacturing, detailed finishing and flexible custom production.
          </p>
        </div>
      </section>

      {/* APPROACH — Cream */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom grid items-start gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/about/about.jpeg"
              alt="Ganesh Enterprises fiber statue workshop in Mumbai"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="pointer-events-none absolute inset-3 border border-gold/30" />
          </div>
          <div>
            <p className="eyebrow text-gold">Our Approach</p>
            <h2 className="heading-md mt-4 text-maroon">
              Manufacturing with Care
            </h2>
            <div className="gold-rule mt-5" />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-charcoal/75">
              <p>
                We manufacture fiber statues across religious, decorative and
                custom categories. Our work is based on a simple principle —
                manufacture to the requirement, finish with care and maintain
                clear communication with the buyer.
              </p>
              <p>
                As a direct manufacturer, we work with retailers, wholesalers,
                dealers and individual buyers. Whether the requirement is a
                single custom statue or a bulk order, we discuss the design,
                size and finishing before manufacturing.
              </p>
              <p>
                If you have a reference image, design or specific requirement,
                you can share it directly on WhatsApp and we will review it.
              </p>
            </div>
            <div className="mt-8">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Talk to Us on WhatsApp"
                variant="primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE MANUFACTURE — Cream-muted */}
      <section className="bg-cream-muted py-16 lg:py-24">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="eyebrow text-gold">Our Range</p>
            <h2 className="heading-md mt-4 text-maroon">
              What We Manufacture
            </h2>
            <div className="gold-rule mt-5" />
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {offerings.map((x) => (
              <div key={x} className="border-t border-maroon/15 pt-4">
                <p className="text-sm text-charcoal/80">{x}</p>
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
              Have a requirement in mind?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-cream/70">
              Connect with us on WhatsApp to discuss your fiber murti or statue
              requirement.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="WhatsApp Us"
                variant="gold"
              />
              <a href="/contact" className="btn-outline">
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}