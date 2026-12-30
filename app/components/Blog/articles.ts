import { posts } from "@/app/components/BlogDetail/posts";
import type { BlogArticle } from "./data";

// Listing cards, one per blog post (server only: the posts hold the full article text).
// Order follows posts.ts (the handoff's blog-list.csv).
export const articles: BlogArticle[] = posts.map((p, i) => ({
  title: p.seo.headline,
  excerpt: p.dek,
  image: p.listing.src,
  imageAlt: p.listing.alt ?? p.seo.headline,
  featuredImage: p.card.src,
  featuredImageAlt: p.card.alt,
  category: p.category,
  date: p.seo.datePublished,
  href: `/blogs/${p.slug}`,
  featured: i === 0,
}));

// The flagged article, or the newest one if none is flagged
export const featuredArticle: BlogArticle = articles.find((a) => a.featured) ?? articles[0];
