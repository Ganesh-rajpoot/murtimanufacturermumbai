export const siteConfig = {
  name: "Ganesh Enterprises",
  url: "https://www.my99store.com",
  description:
    "Ganesh Enterprises is a premium fiber murti manufacturer in Mumbai. We manufacture custom fiberglass statues — religious, Christian, Buddha, garden & decorative — for wholesale and retail buyers across India.",
  keywords: [
    "Fiber Murti Manufacturer in Mumbai",
    "Fiber Murti Wholesale",
    "Fiber Statue Manufacturer",
    "Custom Fiber Murti Manufacturer",
    "Fiberglass Statue Manufacturer India",
    "Religious Statue Manufacturer",
    "Fiber Murti Supplier",
    "Custom Fiberglass Statues",
  ],
  whatsappNumber: "916306113942",
  whatsappDisplay: "+91 63061 13942",
  instagramUrl: "https://www.instagram.com/murtimanufacturermumbai?fqnt=ZzJhdmQ4bjB1dnVx",
  facebookUrl: "https://www.facebook.com/share/1AgaicuzuN/",
  location: "Mumbai, Maharashtra, India",
  // ✅ GST details
  gstin: "27JRMPK5870E1Z9",
  gstState: "Maharashtra (27)",
  businessType: "Manufacturer",
  legalName: "Ganesh Enterprises",
};

export const whatsappMessages = {
  general:
    "Hello Ganesh Enterprises, I am interested in your fiber statues. Please share your catalogue and details.",
  wholesale:
    "Hello Ganesh Enterprises, I am a retailer/wholesale buyer interested in your fiber murtis. Please share your wholesale pricing and catalogue.",
  custom:
    "Hello Ganesh Enterprises, I want to manufacture a custom fiber statue. I would like to share a reference image and discuss size, finishing and pricing.",
  product: (name: string) =>
    `Hello, I am interested in ${name}. Please share details, available sizes and pricing.`,
};

export function waLink(message: string) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}