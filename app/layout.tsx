
// import type { Metadata } from "next";
// import { Playfair_Display, Inter } from "next/font/google";
// import { GoogleAnalytics } from "@next/third-parties/google";

// import "./globals.css";
// import Navbar from "@/components/Navbar";
// import Footer from "@/components/Footer";
// import { WhatsAppFloatButton } from "@/components/WhatsAppButton";
// import { siteConfig } from "@/lib/site";
// import ClarityAnalytics from "@/components/ClarityAnalytics";

// const inter = Inter({
//   subsets: ["latin"],
//   variable: "--font-inter",
//   display: "swap",
// });

// const playfair = Playfair_Display({
//   subsets: ["latin"],
//   weight: ["400", "500", "600", "700"],
//   style: ["normal", "italic"],
//   variable: "--font-playfair",
//   display: "swap",
// });

// export const metadata: Metadata = {
//   metadataBase: new URL(siteConfig.url),
//   title: {
//     default: `${siteConfig.name} — Premium Fiber Murti Manufacturer in Mumbai`,
//     template: `%s | ${siteConfig.name}`,
//   },
//   description: siteConfig.description,
//   keywords: siteConfig.keywords,
//   authors: [{ name: siteConfig.name }],
//   creator: siteConfig.name,
//   openGraph: {
//     type: "website",
//     locale: "en_IN",
//     url: siteConfig.url,
//     siteName: siteConfig.name,
//     title: `${siteConfig.name} — Premium Fiber Murti Manufacturer in Mumbai`,
//     description: siteConfig.description,
//   },
//   twitter: {
//     card: "summary_large_image",
//     title: `${siteConfig.name} — Premium Fiber Murti Manufacturer`,
//     description: siteConfig.description,
//   },
//   robots: {
//     index: true,
//     follow: true,
//     googleBot: { index: true, follow: true },
//   },
//   alternates: {
//     canonical: siteConfig.url,
//   },
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html
//       lang="en-IN"
//       data-scroll-behavior="smooth"
//       className={`${inter.variable} ${playfair.variable}`}
//     >
//       <body>
//           <ClarityAnalytics />

//         <a
//           href="#main-content"
//           className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-maroon focus:px-4 focus:py-2 focus:text-cream focus:outline-none focus:ring-2 focus:ring-gold"
//         >
//           Skip to content
//         </a>

//         <Navbar />

//         <main id="main-content">{children}</main>

//         <Footer />
//         <WhatsAppFloatButton />

//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "Organization",
//               name: siteConfig.name,
//               url: siteConfig.url,
//               description: siteConfig.description,
//               areaServed: "India",
//               address: {
//                 "@type": "PostalAddress",
//                 addressLocality: "Mumbai",
//                 addressRegion: "Maharashtra",
//                 addressCountry: "IN",
//               },
//               contactPoint: {
//                 "@type": "ContactPoint",
//                 telephone: `+${siteConfig.whatsappNumber}`,
//                 contactType: "sales",
//                 availableLanguage: ["en", "hi", "mr"],
//               },
//             }),
//           }}
//         />

//         {/* Google Analytics */}
//         <GoogleAnalytics gaId="G-ZP4VDZXVDB" />
//       </body>
//     </html>
//   );
// }


import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { WhatsAppFloatButton } from "@/components/WhatsAppButton";
import { siteConfig } from "@/lib/site";
import ClarityAnalytics from "@/components/ClarityAnalytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: `${siteConfig.name} — Premium Fiber Murti Manufacturer in Mumbai`,
    template: `%s | ${siteConfig.name}`,
  },

  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  other: {
    "business-profile-verification":
      "h_VatLo-UHBdpBvM6iM-cJJwVj7N8BkUmkDqrfjHapM",
    "msvalidate.01": "AF4E8AB4A3C623D07F84BD3E4E1FE1A1",
  },

  // Open Graph - WhatsApp, Facebook, LinkedIn
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Premium Fiber Murti Manufacturer in Mumbai`,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ganesh Enterprises - Premium Murti Manufacturer Mumbai",
        type: "image/png",
      },
    ],
  },

  // Twitter / X Preview
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Premium Fiber Murti Manufacturer`,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        alt: "Ganesh Enterprises Murti Manufacturer Mumbai",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${playfair.variable}`}
    >
      <body>
        <ClarityAnalytics />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-maroon focus:px-4 focus:py-2 focus:text-cream focus:outline-none focus:ring-2 focus:ring-gold"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />
        <WhatsAppFloatButton />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: siteConfig.name,
              url: siteConfig.url,
              description: siteConfig.description,
              areaServed: "India",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressRegion: "Maharashtra",
                addressCountry: "IN",
              },
              contactPoint: {
                "@type": "ContactPoint",
                telephone: `+${siteConfig.whatsappNumber}`,
                contactType: "sales",
                availableLanguage: ["en", "hi", "mr"],
              },
            }),
          }}
        />

        {/* Google Analytics */}
        <GoogleAnalytics gaId="G-ZP4VDZXVDB" />
      </body>
    </html>
  );
}

