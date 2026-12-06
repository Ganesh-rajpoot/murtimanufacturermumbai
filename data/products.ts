export type Category =
  | "Hindu Statues"
  | "Christian Statues"
  | "Buddha"
  | "Garden & Decorative"
  | "Custom Sculptures";

export interface Product {
  id: string;
  name: string;
  category: Category;
  image: string;
  size?: string;
  featured?: boolean;
}

export const categories: {
  name: Category;
  slug: string;
  description: string;
  image: string;
}[] = [
  {
    name: "Hindu Statues",
    slug: "hindu-statues",
    description:
      "Ganesh, Shiva, Krishna, Durga and other deity murtis crafted in fiber with detailed finishing.",
    image: "/images/categories/hindu.jpg",
  },
  {
    name: "Christian Statues",
    slug: "christian-statues",
    description:
      "Jesus, Mother Mary and saint statues manufactured to order for churches and homes.",
    image: "/images/categories/christian.jpg",
  },
  {
    name: "Buddha",
    slug: "buddha",
    description:
      "Serene Buddha and meditation statues for homes, gardens and wellness spaces.",
    image: "/images/categories/buddha.jpg",
  },
  {
    name: "Garden & Decorative",
    slug: "garden-decorative",
    description:
      "Decorative fiberglass sculptures and garden statues built for weather resistance.",
    image: "/images/categories/garden.jpg",
  },
  {
    name: "Custom Sculptures",
    slug: "custom-sculptures",
    description:
      "Bespoke fiberglass sculptures manufactured to your design, reference or requirement.",
    image: "/images/categories/garden.jpg",
  },
];

export const products: Product[] = [
  {
    id: "ganesh-ji-fiber-murti",
    name: "Ganesh Ji Fiber Murti",
    category: "Hindu Statues",
    image: "/images/products/ganesh.jpg",
    size: "Available on Request",
    featured: true,
  },
  {
    id: "shiva-fiber-statue",
    name: "Shiva Fiber Statue",
    category: "Hindu Statues",
    image: "/images/products/shiva.jpeg",
    size: "Available on Request",
    featured: true,
  },
  {
    id: "krishna-fiber-murti",
    name: "Krishna Fiber Murti",
    category: "Hindu Statues",
    image: "/images/products/krishna.jpg",
    size: "Available on Request",
    featured: true,
  },
  {
    id: "mother-mary-statue",
    name: "Mother Mary Statue",
    category: "Christian Statues",
    image: "/images/products/mary.png",
    size: "Available on Request",
    featured: true,
  },
  {
    id: "jesus-fiber-statue",
    name: "Jesus Fiber Statue",
    category: "Christian Statues",
    image: "/images/products/jesus.png",
    size: "Available on Request",
  },
  {
    id: "meditating-buddha",
    name: "Meditating Buddha Statue",
    category: "Buddha",
    image: "/images/products/buddhar.jpeg",
    size: "Available on Request",
    featured: true,
  },
  {
    id: "custom-fiber-sculpture",
    name: "Custom Fiber Sculpture",
    category: "Custom Sculptures",
    image: "/images/products/custom.jpeg",
    size: "Made to Order",
    featured: true,
  },
];

  // -------- New products for retail, decor & bulk segments --------
  {
    id: "ganesh-fiber-murti-gift-finish",
    name: "Ganesh Fiber Murti (Gift Finish)",
    category: "Hindu Statues",
    image: "/images/products/ganesh-gift.jpg",
    size: "Available on Request",
    featured: true,
  },
  {
    id: "buddha-decor-statue",
    name: "Buddha Decor Statue",
    category: "Buddha",
    image: "/images/products/buddha-decor.jpg",
    size: "Available on Request",
    featured: true,
  },
  {
    id: "decorative-garden-fiber-statue",
    name: "Decorative Garden Fiber Statue",
    category: "Garden & Decorative",
    image: "/images/products/garden-decor.jpg",
    size: "Available on Request",
    featured: false,
  },