// "use client";
// import { MessageCircle } from "lucide-react";
// import { waLink } from "@/lib/site";

// interface Props {
//   message: string;
//   label?: string;
//   className?: string;
//   variant?: "primary" | "gold" | "outline" | "outline-dark";
// }

// const styles = {
//   primary: "btn-primary",
//   gold: "btn-gold",
//   outline: "btn-outline",
//   "outline-dark": "btn-outline-dark",
// };

// export default function WhatsAppButton({
//   message,
//   label = "WhatsApp Us",
//   className = "",
//   variant = "gold",
// }: Props) {
//   return (
//     <a
//       href={waLink(message)}
//       target="_blank"
//       rel="noopener noreferrer"
//       className={`${styles[variant]} ${className}`}
//       aria-label={label}
//     >
//       <MessageCircle size={18} strokeWidth={2} />
//       {label}
//     </a>
//   );
// }

// export function WhatsAppFloatButton() {
//   return (
//     <a
//       href={waLink(
//         "Hello Ganesh Enterprises, I am interested in your fiber statues. Please share your catalogue and details."
//       )}
//       target="_blank"
//       rel="noopener noreferrer"
//       aria-label="Chat on WhatsApp"
//       className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-forest text-ivory shadow-lg transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold md:hidden"
//     >
//       <MessageCircle size={26} />
//     </a>
//   );
// }


"use client";
import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

interface Props {
  message: string;
  label?: string;
  className?: string;
  variant?: "primary" | "gold" | "outline" | "outline-dark";
}

const styles = {
  primary: "btn-primary",
  gold: "btn-gold",
  outline: "btn-outline",
  "outline-dark": "btn-outline-dark",
};

export default function WhatsAppButton({
  message,
  label = "WhatsApp Us",
  className = "",
  variant = "gold",
}: Props) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${styles[variant]} ${className}`}
      aria-label={label}
    >
      <MessageCircle size={18} strokeWidth={2} />
      {label}
    </a>
  );
}

export function WhatsAppFloatButton() {
  return (
    <a
      href={waLink(
        "Hello Ganesh Enterprises, I am interested in your fiber statues. Please share your catalogue and details."
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-maroon text-cream shadow-xl ring-2 ring-gold/40 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold md:hidden"
    >
      <MessageCircle size={26} />
    </a>
  );
}