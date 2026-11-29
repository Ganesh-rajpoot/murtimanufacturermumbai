import type { Metadata } from "next";
import { MapPin, Phone, MessageCircle, Clock, FileCheck } from "lucide-react";
import EnquiryForm from "@/components/EnquiryForm";
import WhatsAppButton from "@/components/WhatsAppButton";
import { siteConfig, whatsappMessages, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Ganesh Enterprises — Fiber Murti Manufacturer Mumbai",
  description:
    "Contact Ganesh Enterprises for fiber murti enquiries, wholesale orders and custom fiberglass statue manufacturing. GST-registered manufacturer in Mumbai, Maharashtra, India.",
  alternates: { canonical: `${siteConfig.url}/contact` },
};

export default function ContactPage() {
  return (
    <>
      {/* HERO — Deep Maroon */}
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom">
          <p className="eyebrow text-gold">Contact</p>
          <h1 className="heading-xl mt-5 max-w-2xl font-display font-medium text-cream">
            Get in Touch
          </h1>
          <div className="mt-5 h-px w-16 bg-gold" />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75">
            Send your requirement directly on WhatsApp or use the enquiry form.
            We will get back to you with details.
          </p>
        </div>
      </section>

      {/* CONTACT CONTENT — Cream */}
      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom grid gap-12 lg:grid-cols-5">
          {/* Left: details */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-gold">Enquiry Details</p>
            <h2 className="heading-md mt-4 text-maroon">Reach Us Directly</h2>
            <div className="gold-rule mt-5" />
            <ul className="mt-8 space-y-6 text-sm text-charcoal/80">
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Location
                  </p>
                  <p className="mt-1">{siteConfig.location}</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
                  <Phone size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Phone
                  </p>
                  <a
                    href={`tel:+${siteConfig.whatsappNumber}`}
                    className="mt-1 block hover:text-gold"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
                  <MessageCircle size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    WhatsApp
                  </p>
                  <a
                    href={waLink(whatsappMessages.general)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 block hover:text-gold"
                  >
                    {siteConfig.whatsappDisplay}
                  </a>
                </div>
              </li>

              {/* ✅ GST entry */}
              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
                  <FileCheck size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    GST Registered
                  </p>
                  <p className="mt-1 font-medium tracking-wider text-charcoal">
                    {siteConfig.gstin}
                  </p>
                  <p className="mt-0.5 text-xs text-charcoal/50">
                    {siteConfig.gstState}
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
                  <Clock size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                    Enquiries
                  </p>
                  <p className="mt-1">
                    We respond to WhatsApp and form enquiries during business
                    hours.
                  </p>
                </div>
              </li>
            </ul>

            <div className="mt-8">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="Chat on WhatsApp"
                variant="primary"
                className="w-full sm:w-auto"
              />
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            <p className="eyebrow text-gold">Enquiry Form</p>
            <h2 className="heading-md mt-4 text-maroon">Send an Enquiry</h2>
            <div className="gold-rule mt-5" />
            <p className="mt-5 text-sm text-charcoal/60">
              Fill the form — it will open a pre-filled WhatsApp message with
              your details.
            </p>
            <div className="mt-8 border border-maroon/10 bg-white p-6 sm:p-8">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA — Deep Maroon */}
      <section className="bg-maroon py-20 text-center text-cream">
        <div className="container-custom">
          <div className="mx-auto max-w-xl">
            <div className="mx-auto h-px w-16 bg-gold" />
            <h2 className="heading-lg mt-6 font-display font-medium text-cream">
              Looking for a Reliable Fiber Murti Manufacturer?
            </h2>
            <p className="mx-auto mt-4 max-w-md text-sm text-cream/70">
              Connect with Ganesh Enterprises for wholesale supply, custom
              manufacturing and fiberglass statues.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton
                message={whatsappMessages.general}
                label="WhatsApp Us"
                variant="gold"
              />
              <a href="/products" className="btn-outline">
                View Catalogue
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


// import type { Metadata } from "next";
// import { MapPin, Phone, MessageCircle, Clock } from "lucide-react";
// import EnquiryForm from "@/components/EnquiryForm";
// import WhatsAppButton from "@/components/WhatsAppButton";
// import { siteConfig, whatsappMessages, waLink } from "@/lib/site";

// export const metadata: Metadata = {
//   title: "Contact Ganesh Enterprises — Fiber Murti Manufacturer Mumbai",
//   description:
//     "Contact Ganesh Enterprises for fiber murti enquiries, wholesale orders and custom fiberglass statue manufacturing. Located in Mumbai, Maharashtra, India.",
//   alternates: { canonical: `${siteConfig.url}/contact` },
// };

// export default function ContactPage() {
//   return (
//     <>
//       {/* HERO — Deep Maroon */}
//       <section className="bg-maroon py-16 text-cream lg:py-24">
//         <div className="container-custom">
//           <p className="eyebrow text-gold">Contact</p>
//           <h1 className="heading-xl mt-5 max-w-2xl font-display font-medium text-cream">
//             Get in Touch
//           </h1>
//           <div className="mt-5 h-px w-16 bg-gold" />
//           <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75">
//             Send your requirement directly on WhatsApp or use the enquiry form.
//             We will get back to you with details.
//           </p>
//         </div>
//       </section>

//       {/* CONTACT CONTENT — Cream */}
//       <section className="bg-cream py-16 lg:py-24">
//         <div className="container-custom grid gap-12 lg:grid-cols-5">
//           {/* Left: details */}
//           <div className="lg:col-span-2">
//             <p className="eyebrow text-gold">Enquiry Details</p>
//             <h2 className="heading-md mt-4 text-maroon">Reach Us Directly</h2>
//             <div className="gold-rule mt-5" />
//             <ul className="mt-8 space-y-6 text-sm text-charcoal/80">
//               <li className="flex items-start gap-4">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
//                   <MapPin size={18} strokeWidth={1.5} />
//                 </div>
//                 <div>
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
//                     Location
//                   </p>
//                   <p className="mt-1">{siteConfig.location}</p>
//                 </div>
//               </li>
//               <li className="flex items-start gap-4">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
//                   <Phone size={18} strokeWidth={1.5} />
//                 </div>
//                 <div>
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
//                     Phone
//                   </p>
//                   <a
//                     href={`tel:+${siteConfig.whatsappNumber}`}
//                     className="mt-1 block hover:text-gold"
//                   >
//                     {siteConfig.whatsappDisplay}
//                   </a>
//                 </div>
//               </li>
//               <li className="flex items-start gap-4">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
//                   <MessageCircle size={18} strokeWidth={1.5} />
//                 </div>
//                 <div>
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
//                     WhatsApp
//                   </p>
//                   <a
//                     href={waLink(whatsappMessages.general)}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     className="mt-1 block hover:text-gold"
//                   >
//                     {siteConfig.whatsappDisplay}
//                   </a>
//                 </div>
//               </li>
//               <li className="flex items-start gap-4">
//                 <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-gold/40 bg-white text-gold">
//                   <Clock size={18} strokeWidth={1.5} />
//                 </div>
//                 <div>
//                   <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
//                     Enquiries
//                   </p>
//                   <p className="mt-1">
//                     We respond to WhatsApp and form enquiries during business
//                     hours.
//                   </p>
//                 </div>
//               </li>
//             </ul>

//             <div className="mt-8">
//               <WhatsAppButton
//                 message={whatsappMessages.general}
//                 label="Chat on WhatsApp"
//                 variant="primary"
//                 className="w-full sm:w-auto"
//               />
//             </div>
//           </div>

//           {/* Right: form */}
//           <div className="lg:col-span-3">
//             <p className="eyebrow text-gold">Enquiry Form</p>
//             <h2 className="heading-md mt-4 text-maroon">Send an Enquiry</h2>
//             <div className="gold-rule mt-5" />
//             <p className="mt-5 text-sm text-charcoal/60">
//               Fill the form — it will open a pre-filled WhatsApp message with
//               your details.
//             </p>
//             <div className="mt-8 border border-maroon/10 bg-white p-6 sm:p-8">
//               <EnquiryForm />
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* FINAL CTA — Deep Maroon */}
//       <section className="bg-maroon py-20 text-center text-cream">
//         <div className="container-custom">
//           <div className="mx-auto max-w-xl">
//             <div className="mx-auto h-px w-16 bg-gold" />
//             <h2 className="heading-lg mt-6 font-display font-medium text-cream">
//               Looking for a Reliable Fiber Murti Manufacturer?
//             </h2>
//             <p className="mx-auto mt-4 max-w-md text-sm text-cream/70">
//               Connect with Ganesh Enterprises for wholesale supply, custom
//               manufacturing and fiberglass statues.
//             </p>
//             <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
//               <WhatsAppButton
//                 message={whatsappMessages.general}
//                 label="WhatsApp Us"
//                 variant="gold"
//               />
//               <a href="/products" className="btn-outline">
//                 View Catalogue
//               </a>
//             </div>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }