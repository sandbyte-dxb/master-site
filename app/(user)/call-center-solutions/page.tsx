import type { Metadata } from "next";
import Index from "@/app/components/CyberSolutions/CallCenterSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import { callCenterSolutions as content } from "@/app/components/CyberSolutions/CallCenterSolutions/data";
import { pageSeo } from "@/app/components/CyberSolutions/CallCenterSolutions/seo";

// Page content (data.ts) and this page's own SEO file (seo.ts): meta, OG/Twitter and schema
const page = { ...content, ...pageSeo };

// Kept from the earlier route: override the data's "index, follow" so it stays out of search results
export const metadata: Metadata = { ...solutionMetadata(page), robots: { index: false } };

export default function Page() {
  return <Index page={page} />;
}
