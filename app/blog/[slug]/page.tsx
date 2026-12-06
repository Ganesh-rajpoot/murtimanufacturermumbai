import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getAllPosts,
  getPostBySlug,
  formatPostDate,
} from "@/lib/blog";
import { siteConfig } from "@/lib/site";
import { JsonLd } from "@/components/JsonLd";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `${siteConfig.url}/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `${siteConfig.url}/blog/${slug}`,
      publishedTime: post.date || undefined,
      authors: [post.author],
    },
  };
}

async function BlogPostContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  // Dynamic import of the MDX file
  const { default: Content } = await import(`@/content/blog/${slug}.mdx`);

  // ✅ BlogPosting schema — built per post
  const blogPostSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date || undefined,
    dateModified: post.date || undefined,
    author: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      logo: {
        "@type": "ImageObject",
        url: `${siteConfig.url}/logo.png`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${post.slug}`,
    },
  };

  // Only add image if the post provides one
  if (post.image) {
    blogPostSchema.image = post.image.startsWith("http")
      ? post.image
      : `${siteConfig.url}${post.image}`;
  }

  const formattedDate = formatPostDate(post.date);

  return (
    <>
      {/* ✅ Rich structured data for this article */}
      <JsonLd data={blogPostSchema} />

      <section className="bg-maroon py-16 text-cream lg:py-24">
        <div className="container-custom">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-cream/70 hover:text-gold"
          >
            <ArrowLeft size={16} /> Back to Blog
          </Link>
          <h1 className="heading-lg mt-6 max-w-3xl font-display font-medium text-cream">
            {post.title}
          </h1>
          <div className="mt-5 h-px w-16 bg-gold" />
          <p className="mt-4 text-sm text-cream/60">
            {formattedDate && <>{formattedDate} · </>}
            {post.author}
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 lg:py-24">
        <div className="container-custom">
          <article className="prose prose-lg max-w-3xl mx-auto">
            <Content />
          </article>
        </div>
      </section>
    </>
  );
}

export default function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <section className="bg-maroon py-16 text-cream lg:py-24">
          <div className="container-custom">
            <div className="h-4 w-28 animate-pulse rounded bg-cream/20" />
            <div className="mt-6 h-10 max-w-2xl animate-pulse rounded bg-cream/20" />
            <div className="mt-5 h-px w-16 bg-gold" />
            <div className="mt-4 h-4 w-48 animate-pulse rounded bg-cream/20" />
          </div>
        </section>
      }
    >
      <BlogPostContent params={params} />
    </Suspense>
  );
}