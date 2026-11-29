// "use client";
// import { useState } from "react";
// import { Send } from "lucide-react";
// import { waLink } from "@/lib/site";

// export default function EnquiryForm() {
//   const [form, setForm] = useState({
//     name: "",
//     business: "",
//     phone: "",
//     city: "",
//     type: "General Enquiry",
//     requirement: "",
//     quantity: "",
//   });

//   const update = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     const message = `Hello Ganesh Enterprises,
// Name: ${form.name}
// Business: ${form.business || "—"}
// WhatsApp: ${form.phone}
// City: ${form.city}
// Enquiry Type: ${form.type}
// Requirement: ${form.requirement}
// Quantity: ${form.quantity || "—"}`;
//     window.open(waLink(message), "_blank");
//   };

//   const input =
//     "w-full border-b border-forest/25 bg-transparent py-3 text-sm text-forest placeholder:text-forest/40 focus:border-gold focus:outline-none";

//   return (
//     <form onSubmit={handleSubmit} className="space-y-6">
//       <div className="grid gap-6 sm:grid-cols-2">
//         <input
//           required
//           name="name"
//           value={form.name}
//           onChange={update}
//           placeholder="Full Name *"
//           className={input}
//         />
//         <input
//           name="business"
//           value={form.business}
//           onChange={update}
//           placeholder="Business Name (optional)"
//           className={input}
//         />
//         <input
//           required
//           type="tel"
//           name="phone"
//           value={form.phone}
//           onChange={update}
//           placeholder="WhatsApp Number *"
//           className={input}
//         />
//         <input
//           required
//           name="city"
//           value={form.city}
//           onChange={update}
//           placeholder="City *"
//           className={input}
//         />
//         <select
//           name="type"
//           value={form.type}
//           onChange={update}
//           className={input}
//         >
//           <option>General Enquiry</option>
//           <option>Wholesale Enquiry</option>
//           <option>Custom Manufacturing</option>
//           <option>Product Enquiry</option>
//         </select>
//         <input
//           name="quantity"
//           value={form.quantity}
//           onChange={update}
//           placeholder="Quantity (optional)"
//           className={input}
//         />
//       </div>
//       <textarea
//         required
//         name="requirement"
//         value={form.requirement}
//         onChange={update}
//         rows={4}
//         placeholder="Product / Requirement *"
//         className={`${input} resize-none`}
//       />
//       <button type="submit" className="btn-primary w-full sm:w-auto">
//         <Send size={16} />
//         Send Enquiry via WhatsApp
//       </button>
//       <p className="text-xs text-forest/50">
//         Your details will open a pre-filled WhatsApp message. No data is stored
//         on this website.
//       </p>
//     </form>
//   );
// }



"use client";
import { useState } from "react";
import { Send } from "lucide-react";
import { waLink } from "@/lib/site";

export default function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    city: "",
    type: "General Enquiry",
    requirement: "",
    quantity: "",
  });

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hello Ganesh Enterprises,
Name: ${form.name}
Business: ${form.business || "—"}
WhatsApp: ${form.phone}
City: ${form.city}
Enquiry Type: ${form.type}
Requirement: ${form.requirement}
Quantity: ${form.quantity || "—"}`;
    window.open(waLink(message), "_blank");
  };

  const input =
    "w-full border-b border-charcoal/25 bg-transparent py-3 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-gold focus:outline-none transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <input
          required
          name="name"
          value={form.name}
          onChange={update}
          placeholder="Full Name *"
          className={input}
        />
        <input
          name="business"
          value={form.business}
          onChange={update}
          placeholder="Business Name (optional)"
          className={input}
        />
        <input
          required
          type="tel"
          name="phone"
          value={form.phone}
          onChange={update}
          placeholder="WhatsApp Number *"
          className={input}
        />
        <input
          required
          name="city"
          value={form.city}
          onChange={update}
          placeholder="City *"
          className={input}
        />
        <select
          name="type"
          value={form.type}
          onChange={update}
          className={input}
        >
          <option>General Enquiry</option>
          <option>Wholesale Enquiry</option>
          <option>Custom Manufacturing</option>
          <option>Product Enquiry</option>
        </select>
        <input
          name="quantity"
          value={form.quantity}
          onChange={update}
          placeholder="Quantity (optional)"
          className={input}
        />
      </div>
      <textarea
        required
        name="requirement"
        value={form.requirement}
        onChange={update}
        rows={4}
        placeholder="Product / Requirement *"
        className={`${input} resize-none`}
      />
      <button type="submit" className="btn-primary w-full sm:w-auto">
        <Send size={16} />
        Send Enquiry via WhatsApp
      </button>
      <p className="text-xs text-charcoal/50">
        Your details will open a pre-filled WhatsApp message. No data is stored
        on this website.
      </p>
    </form>
  );
}