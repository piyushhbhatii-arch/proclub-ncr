import type { BlogPost } from "@/lib/types";
import data from "@/data/blog.json";

/** Blog posts stored in `data/blog.json` (editable via the admin CMS). */
export const posts = data as unknown as BlogPost[];

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export const blogCategories = Array.from(new Set(posts.map((p) => p.category)));
