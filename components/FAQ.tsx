// "use client";
// import { useState } from "react";
// import { Plus, Minus } from "lucide-react";

// interface FAQItem {
//   q: string;
//   a: string;
// }

// export default function FAQ({ items }: { items: FAQItem[] }) {
//   const [open, setOpen] = useState<number | null>(0);

//   return (
//     <div className="divide-y divide-forest/15 border-y border-forest/15">
//       {items.map((item, i) => {
//         const isOpen = open === i;
//         return (
//           <div key={i}>
//             <button
//               onClick={() => setOpen(isOpen ? null : i)}
//               className="flex w-full items-center justify-between gap-4 py-5 text-left"
//               aria-expanded={isOpen}
//             >
//               <span className="font-display text-lg text-forest sm:text-xl">
//                 {item.q}
//               </span>
//               <span className="shrink-0 text-gold">
//                 {isOpen ? <Minus size={20} /> : <Plus size={20} />}
//               </span>
//             </button>
//             {isOpen && (
//               <p className="pb-5 pr-8 text-sm leading-relaxed text-forest/70">
//                 {item.a}
//               </p>
//             )}
//           </div>
//         );
//       })}
//     </div>
//   );
// }


"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  q: string;
  a: string;
}

export default function FAQ({ items }: { items: FAQItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span
                className={`font-display text-lg transition-colors sm:text-xl ${
                  isOpen ? "text-maroon" : "text-maroon/85"
                }`}
              >
                {item.q}
              </span>
              <span
                className={`shrink-0 transition-colors ${
                  isOpen ? "text-gold" : "text-charcoal/40"
                }`}
              >
                {isOpen ? <Minus size={20} /> : <Plus size={20} />}
              </span>
            </button>
            {isOpen && (
              <p className="pb-5 pr-8 text-sm leading-relaxed text-charcoal/70">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}