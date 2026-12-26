import type { Metadata } from "next";
import Index from "@/app/components/CyberSolutions/IpPhoneSolutions/Index";
import { solutionMetadata } from "@/app/components/CyberSolutions/seo";
import type { CyberSolutionPage } from "@/app/components/CyberSolutions/types";
import { ipPhoneSolutions as content } from "@/app/components/CyberSolutions/IpPhoneSolutions/data";
import { pageSeo } from "@/app/components/CyberSolutions/IpPhoneSolutions/seo";

// Page content (data.ts) and this page's own SEO file (seo.ts): meta, OG/Twitter and schema
const page: CyberSolutionPage = { ...content, ...pageSeo };

export const metadata: Metadata = solutionMetadata(page);

export default function Page() {
  return <Index page={page} />;
}
