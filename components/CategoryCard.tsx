

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props {
  name: string;
  description: string;
  image: string;
  slug: string;
}

export default function CategoryCard({ name, description, image, slug }: Props) {
  return (
    <article className="group relative flex flex-col overflow-hidden border border-charcoal/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-muted">
        <Image
          src={image}
          alt={`${name} — Fiber statues by Ganesh Enterprises`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-maroon/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl text-maroon">{name}</h3>
        <div className="mt-2 h-px w-10 bg-gold" />
        <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/65">
          {description}
        </p>
        <Link
          href={`/products?category=${slug}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-maroon transition-colors hover:text-gold"
        >
          View Catalogue
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </article>
  );
}