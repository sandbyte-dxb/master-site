import type { BlogPostContent } from "./types";

// Reading time worked out from the article's own text, so it follows every edit. Counts what a visitor reads:
// summary, short answer, note, key takeaways, article and FAQ (not the sources, sidebar, CTA or related posts).
const WORDS_PER_MINUTE = 200;

const countWords = (html: string) =>
  html
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .split(/\s+/)
    .filter((w) => /[a-z0-9]/i.test(w)).length;

export function readTime(post: BlogPostContent) {
  const words = countWords(
    [
      post.dek,
      post.answer.heading,
      post.answer.html,
      post.leadNote ?? "",
      post.takeaways.heading,
      ...post.takeaways.items,
      post.body,
      post.faq.heading,
      ...post.faq.items.flatMap((f) => [f.question, f.answer]),
    ].join(" "),
  );
  return `${Math.max(1, Math.round(words / WORDS_PER_MINUTE))} min`;
}
