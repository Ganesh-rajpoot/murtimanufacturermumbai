// import fs from "fs";
// import path from "path";

// export interface BlogPost {
//   slug: string;
//   title: string;
//   description: string;
//   date: string;
//   author: string;
// }

// const contentDir = path.join(process.cwd(), "content/blog");

// export function getAllPosts(): BlogPost[] {
//   const files = fs.readdirSync(contentDir);
//   const posts = files
//     .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
//     .map((file) => {
//       const slug = file.replace(/\.mdx?$/, "");
//       const fullPath = path.join(contentDir, file);
//       const content = fs.readFileSync(fullPath, "utf-8");

//       const frontmatter: Record<string, string> = {};
//       const match = content.match(/^---\n([\s\S]*?)\n---/);
//       if (match) {
//         match[1].split("\n").forEach((line) => {
//           const [key, ...rest] = line.split(":");
//           if (key && rest.length) {
//             frontmatter[key.trim()] = rest.join(":").trim().replace(/^"|"$/g, "");
//           }
//         });
//       }

//       return {
//         slug,
//         title: frontmatter.title || slug,
//         description: frontmatter.description || "",
//         date: frontmatter.date || "",
//         author: frontmatter.author || "Ganesh Enterprises",
//       };
//     });

//   return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
// }

// export function getPostBySlug(slug: string): BlogPost | undefined {
//   return getAllPosts().find((p) => p.slug === slug);
// }

import fs from "fs";
import path from "path";

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  image?: string; // ✅ optional — set via MDX frontmatter
}

const contentDir = path.join(process.cwd(), "content/blog");

/**
 * Parse simple YAML frontmatter (key: value pairs).
 * Handles Windows (\r\n) and Unix (\n) line endings,
 * quoted values, and values that contain colons.
 */
function parseFrontmatter(raw: string): Record<string, string> {
  const result: Record<string, string> = {};

  // Normalize line endings so the regex works on both Windows & Unix
  const normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n");

  // Match the frontmatter block between the first two '---' fences
  const match = normalized.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return result;

  const block = match[1];

  for (const line of block.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    // Split only on the FIRST colon — values may contain colons
    const idx = trimmed.indexOf(":");
    if (idx === -1) continue;

    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();

    // Strip surrounding quotes (single or double)
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }

    result[key] = value;
  }

  return result;
}

export function getAllPosts(): BlogPost[] {
  if (!fs.existsSync(contentDir)) return [];

  const files = fs.readdirSync(contentDir);
  const posts = files
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const fullPath = path.join(contentDir, file);
      const raw = fs.readFileSync(fullPath, "utf-8");
      const fm = parseFrontmatter(raw);

      return {
        slug,
        title: fm.title || slug,
        description: fm.description || "",
        date: fm.date || "",
        author: fm.author || "Ganesh Enterprises",
        image: fm.image || "", // ✅ optional
      };
    });

  // Sort newest first — guard against invalid dates
  return posts.sort((a, b) => {
    const aTime = new Date(a.date).getTime() || 0;
    const bTime = new Date(b.date).getTime() || 0;
    return bTime - aTime;
  });
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

/**
 * Safe date formatter — returns a readable string or empty string
 * if the date is invalid. Use this everywhere you render post.date.
 */
export function formatPostDate(date: string): string {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}