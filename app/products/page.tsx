// import type { Metadata } from "next";
// import { categories, products, Category } from "@/data/products";
// import ProductCard from "@/components/ProductCard";
// import CatalogueFilter from "@/components/CatalogueFilter";
// import WhatsAppButton from "@/components/WhatsAppButton";
// import { whatsappMessages, siteConfig } from "@/lib/site";

// export const metadata: Metadata = {
//   title: "Fiber Statue Catalogue — Hindu, Christian, Buddha & Custom Murtis",
//   description:
//     "Browse our fiber murti catalogue: Hindu deity statues, Christian statues, Buddha statues, garden and decorative fiberglass sculptures. Enquire on WhatsApp for wholesale and custom orders.",
//   alternates: { canonical: `${siteConfig.url}/products` },
// };

// export default function ProductsPage({
//   searchParams,
// }: {
//   searchParams: { category?: string };
// }) {
//   const initial: Category | "All" =
//     categories.find((c) => c.slug === searchParams.category)?.name ?? "All";

//   return (
//     <>
//       <section className="bg-forest py-16 text-ivory lg:py-24">
//         <div className="container-custom">
//           <p className="eyebrow">Catalogue</p>
//           <h1 className="heading-xl mt-4 font-display font-medium">
//             Fiber Murti Catalogue
//           </h1>
//           <p className="mt-4 max-w-xl text-sm leading-relaxed text-ivory/70">
//             Browse our fiber statues and fiberglass murtis. Sizes and finishing
//             details available on request. Enquire on WhatsApp for wholesale and
//             custom manufacturing.
//           </p>
//           <div className="mt-6">
//             <WhatsAppButton
//               message={whatsappMessages.general}
//               label="Request Full Catalogue"
//               variant="gold"
//             />
//           </div>
//         </div>
//       </section>

//       <section className="bg-ivory py-16 lg:py-20">
//         <div className="container-custom">
//           <CatalogueFilter initial={initial} />
//         </div>
//       </section>
//     </>
//   );
// }


// <section className="bg-maroon py-16 text-cream lg:py-24">
//   <div className="container-custom">
//     <p className="eyebrow text-gold">Catalogue</p>
//     <h1 className="heading-xl mt-5 font-display font-medium text-cream">
//       Fiber Murti Catalogue
//     </h1>
//     <div className="mt-5 h-px w-16 bg-gold" />
//     <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/70">
//       Browse our fiber statues and fiberglass murtis. Sizes and finishing
//       details available on request. Enquire on WhatsApp for wholesale and
//       custom manufacturing.
//     </p>
//     <div className="mt-6">
//       <WhatsAppButton
//         message={whatsappMessages.general}
//         label="Request Full Catalogue"
//         variant="gold"
//       />
//     </div>
//   </div>
// </section>


import { Suspense } from "react";
import type { Metadata } from "next";
import { categories, Category } from "@/data/products";
import CatalogueFilter from "@/components/CatalogueFilter";
import WhatsAppButton from "@/components/WhatsAppButton";
import { whatsappMessages, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fiber Statue Catalogue — Hindu, Christian, Buddha & Custom Murtis",
  description:
    "Browse our fiber murti catalogue: Hindu deity statues, Christian statues, Buddha statues, garden and decorative fiberglass sculptures. Enquire on WhatsApp for wholesale and custom orders.",
  alternates: { canonical: `${siteConfig.url}/products` },
};

async function CatalogueContent({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;

  const initial: Category | "All" =
    categories.find((c) => c.slug === category)?.name ?? "All";

  return <CatalogueFilter initial={initial} />;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  return (
    <>
      {/* HERO — Deep Maroon */}
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom">
          <p className="eyebrow text-gold">Catalogue</p>
          <h1 className="heading-xl mt-5 font-display font-medium text-cream">
            Fiber Murti Catalogue
          </h1>
          <div className="mt-5 h-px w-16 bg-gold" />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75">
            Browse our fiber statues and fiberglass murtis. Sizes and finishing
            details available on request. Enquire on WhatsApp for wholesale and
            custom manufacturing.
          </p>
          <div className="mt-6">
            <WhatsAppButton
              message={whatsappMessages.general}
              label="Request Full Catalogue"
              variant="gold"
            />
          </div>
        </div>
      </section>

      {/* CATALOGUE — Cream */}
      <section className="bg-cream py-16 lg:py-20">
        <div className="container-custom">
          <Suspense fallback={<CatalogueFilter initial="All" />}>
            <CatalogueContent searchParams={searchParams} />
          </Suspense>
        </div>
      </section>

      {/* FINAL CTA — Deep Maroon */}
      <section className="bg-maroon py-20 text-center text-cream">
        <div className="container-custom">
          <div className="mx-auto max-w-xl">
            <div className="mx-auto h-px w-16 bg-gold" />
            <h2 className="heading-lg mt-6 font-display font-medium text-cream">
              Can&apos;t find what you&apos;re looking for?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-cream/70">
              We manufacture custom fiberglass statues based on your reference
              image or design. Share your requirement on WhatsApp.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                message={whatsappMessages.custom}
                label="Request Custom Manufacturing"
                variant="gold"
              />
              <a href="/custom-manufacturing" className="btn-outline">
                Custom Manufacturing
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}