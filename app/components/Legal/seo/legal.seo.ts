import { legalJsonLd, legalMetadata } from "./shared";

// SEO for /legal: head tags and JSON-LD. app/(user)/legal/page.tsx only imports it.
const PATH = "/legal";
const TITLE = "Legal Information | GS IT Policies and Company Details";
const DESCRIPTION =
  "GS IT legal information in one place: our privacy policy, website terms of use, how our IT AMC agreements work in the UAE, and who to contact.";

export const legalHubMetadata = () =>
  legalMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, shareDescription: DESCRIPTION });

export const legalHubJsonLd = () =>
  legalJsonLd({
    type: "CollectionPage",
    path: PATH,
    name: "GS IT Legal Information",
    description: DESCRIPTION,
    dateModified: "2026-12-30", // change it only when the page's text changes
    breadcrumb: "Legal",
    hasPart: [
      { name: "GS IT Privacy Policy", path: "/privacy-policy" },
      { name: "GS IT Terms of Use", path: "/terms-of-use" },
    ],
  });
