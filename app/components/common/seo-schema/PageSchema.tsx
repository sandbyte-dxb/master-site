import { SITE, CANONICAL_SITE } from "../site";
import { BUSINESS_SCHEMA_EXCLUDED, businessRef } from "./businessSchema";
import { pageSchema } from "./page-schema";

const ASSETS = `${CANONICAL_SITE}/assets/`;

/**
 * The block as printed. The JSON files keep the SEO team's text as written; only two things follow the site here:
 * - image addresses use SITE (staging until go-live), where the files are served; page addresses stay on the live domain
 * - provider and publisher point at the one shared GS IT business entity, like on every other page
 */
const toJsonLd = (path: string, block: object) => {
  // Store pages don't print the business block, so there the reference also carries the name and address
  const hasBusinessBlock = !BUSINESS_SCHEMA_EXCLUDED.some((p) => path === p || path.startsWith(`${p}/`));
  return JSON.stringify(block, (key, value) => {
    if (key === "provider" || key === "publisher") return hasBusinessBlock ? businessRef : { ...value, ...businessRef };
    if (typeof value === "string" && value.startsWith(ASSETS)) return `${SITE}/assets/${value.slice(ASSETS.length)}`;
    return value;
  }).replace(/</g, "\\u003c");
};

/**
 * Prints the SEO team's schema for a partner, collection or product page, one JSON-LD script per block.
 * path is the page's address, e.g. "/cisco-partner-dubai". A page with no entry in page-schema prints nothing.
 * Server component: use it in page.tsx, so the JSON never reaches the browser bundle.
 */
export default function PageSchema({ path }: { path: string }) {
  return pageSchema[path]?.map((block, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLd(path, block) }} />
  ));
}
