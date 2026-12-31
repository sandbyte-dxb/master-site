import { data } from "../data/privacy-policy";
import { legalJsonLd, legalMetadata } from "./shared";

// SEO for /privacy-policy: head tags and JSON-LD. app/(user)/privacy-policy/page.tsx only imports it.
const PATH = "/privacy-policy";
const TITLE = "Privacy Policy | How GS IT Collects and Uses Your Data";
const DESCRIPTION =
  "GS IT privacy policy: what data we collect from customers and website visitors in the UAE, where it is stored, who sees it and how to have it deleted.";
const SHARE_DESCRIPTION =
  "What data GS IT collects from customers and website visitors, where it is stored, who sees it and how to ask us to delete it.";

export const privacyPolicyMetadata = () =>
  legalMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, shareDescription: SHARE_DESCRIPTION });

export const privacyPolicyJsonLd = () =>
  legalJsonLd({
    type: "WebPage",
    path: PATH,
    name: "GS IT Privacy Policy",
    description: SHARE_DESCRIPTION,
    dateModified: data.hero.updated!.date, // the "Last updated" date on the page
    breadcrumb: "Privacy Policy",
  });
