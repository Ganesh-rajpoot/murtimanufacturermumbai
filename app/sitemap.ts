// import { MetadataRoute } from "next";
// import { siteConfig } from "@/lib/site";

// export default function sitemap(): MetadataRoute.Sitemap {
//   const routes = ["", "/products", "/custom-manufacturing", "/wholesale", "/about", "/contact"];
//   return routes.map((route) => ({
//     url: `${siteConfig.url}${route}`,
//     lastModified: new Date(),
//     changeFrequency: route === "" ? "weekly" : "monthly",
//     priority: route === "" ? 1 : 0.8,
//   }));
// }


import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/products", "/custom-manufacturing", "/wholesale", "/about", "/contact", "/blog"];
  
  const staticPages = routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority: route === "" ? 1 : 0.8,
  }));

  const posts = getAllPosts();
  const blogPages = posts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticPages, ...blogPages];
}