import type { Metadata } from "next";
import Link from "next/link";
import { getAllPosts } from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog — Fiber Murti Manufacturing Insights",
  description:
    "Guides and insights on fiber murti manufacturing, wholesale supply, custom fiberglass statues, and choosing a reliable manufacturer in Mumbai.",
  alternates: { canonical: `${siteConfig.url}/blog` },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom">
          <p className="eyebrow text-gold">Insights</p>
          <h1 className="heading-xl mt-5 font-display font-medium text-cream">
            Manufacturing Guides &amp; Insights
          </h1>
          <div className="mt-5 h-px w-16 bg-gold" />
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/75">
            Practical guides for retailers, dealers, and buyers of fiber murtis
            and fiberglass statues.
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom">
          {posts.length === 0 ? (
            <p className="text-charcoal/60">Articles coming soon.</p>
          ) : (
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <article
                  key={post.slug}
                  className="group flex flex-col border border-charcoal/10 bg-white shadow-card transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                      {new Date(post.date).toLocaleDateString("en-IN", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <h2 className="mt-3 font-display text-xl text-maroon">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/65">
                      {post.description}
                    </p>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-maroon transition-colors hover:text-gold"
                    >
                      Read Article
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

import { JsonLd } from "@/components/JsonLd";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Ganesh Enterprises",
  url: "https://my99store.com",
  logo: "https://my99store.com/logo.png",
  description:
    "Premium fiber murti manufacturer in Mumbai, specializing in custom fiberglass statues for wholesale and retail.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "khairana road ganesh gali near by asalpha metor Mumbai",
    addressRegion: "Maharashtra",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+916306113942",
    contactType: "sales",
    availableLanguage: ["en", "hi", "mr"],
  },
  taxID: "27JRMPK5870E1Z9",
  vatID: "27JRMPK5870E1Z9",
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ganesh Enterprises",
  url: "https://my99store.com",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://my99store.com/products?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

// In component return:
<>
  <JsonLd data={organizationSchema} />
  <JsonLd data={websiteSchema} />
  {/* page content */}
</>