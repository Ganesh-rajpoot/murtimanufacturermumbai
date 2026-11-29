"use client";
import { useState } from "react";
import { products, Category, categories } from "@/data/products";
import ProductCard from "./ProductCard";

const filters: (Category | "All")[] = [
  "All",
  "Hindu Statues",
  "Christian Statues",
  "Buddha",
  "Garden & Decorative",
  "Custom Sculptures",
];

export default function CatalogueFilter({
  initial = "All",
}: {
  initial?: Category | "All";
}) {
  const [active, setActive] = useState<Category | "All">(initial);

  const filtered =
    active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by category">
        {filters.map((f) => (
          <button
            key={f}
            role="tab"
            aria-selected={active === f}
            onClick={() => setActive(f)}
            className={`rounded-sm border px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
              active === f
                ? "border-maroon bg-maroon text-cream"
                : "border-maroon/20 text-maroon/70 hover:border-maroon/40 hover:text-maroon"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-forest/60">
          No products in this category yet. Please enquire on WhatsApp.
        </p>
      )}
    </>
  );
}