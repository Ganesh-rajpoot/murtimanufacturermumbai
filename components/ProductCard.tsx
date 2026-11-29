// import Image from "next/image";
// import { MessageCircle } from "lucide-react";
// import type { Product } from "@/data/products";
// import { waLink, whatsappMessages } from "@/lib/site";

// export default function ProductCard({ product }: { product: Product }) {
//   return (
//     <article className="group flex flex-col overflow-hidden bg-white">
//       <div className="relative aspect-[4/5] overflow-hidden bg-beige">
//         <Image
//           src={product.image}
//           alt={`${product.name} — Fiber Murti by Ganesh Enterprises`}
//           fill
//           sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//           className="object-cover transition-transform duration-500 group-hover:scale-105"
//         />
//       </div>
//       <div className="flex flex-1 flex-col p-5">
//         <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-gold">
//           {product.category}
//         </p>
//         <h3 className="mt-2 font-display text-xl text-forest">
//           {product.name}
//         </h3>
//         <p className="mt-1 text-xs text-forest/60">
//           Size: {product.size ?? "Available on Request"}
//         </p>
//         <a
//           href={waLink(whatsappMessages.product(product.name))}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="mt-5 inline-flex items-center gap-2 border-t border-forest/10 pt-4 text-sm font-medium text-forest transition-colors hover:text-gold"
//         >
//           <MessageCircle size={16} />
//           Enquire on WhatsApp
//         </a>
//       </div>
//     </article>
//   );
// }


import Image from "next/image";
import { MessageCircle } from "lucide-react";
import type { Product } from "@/data/products";
import { waLink, whatsappMessages } from "@/lib/site";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden border border-charcoal/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-muted">
        <Image
          src={product.image}
          alt={`${product.name} — Fiber Murti by Ganesh Enterprises`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Subtle gold corner accent */}
        <span className="absolute left-0 top-0 h-10 w-10 border-l-2 border-t-2 border-gold/70" />
        <span className="absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 border-gold/70" />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
          {product.category}
        </p>
        <h3 className="mt-2 font-display text-xl text-maroon">
          {product.name}
        </h3>
        <p className="mt-1 text-xs text-charcoal/55">
          Size: {product.size ?? "Available on Request"}
        </p>
        <a
          href={waLink(whatsappMessages.product(product.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-2 border-t border-charcoal/10 pt-4 text-sm font-medium text-maroon transition-colors hover:text-gold"
        >
          <MessageCircle size={16} />
          Enquire on WhatsApp
        </a>
      </div>
    </article>
  );
}