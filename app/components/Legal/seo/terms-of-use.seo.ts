import { data } from "../data/terms-of-use";
import { legalJsonLd, legalMetadata } from "./shared";

// SEO for /terms-of-use: head tags and JSON-LD. app/(user)/terms-of-use/page.tsx only imports it.
const PATH = "/terms-of-use";
const TITLE = "Website Terms of Use | Rules for Using the GS IT Site";
const DESCRIPTION =
  "GS IT terms of use: how you may use our website in the UAE, who owns its content, what the information does and doesn't promise, and our liability.";

export const termsOfUseMetadata = () =>
  legalMetadata({ path: PATH, title: TITLE, description: DESCRIPTION, shareDescription: DESCRIPTION });

export const termsOfUseJsonLd = () =>
  legalJsonLd({
    type: "WebPage",
    path: PATH,
    name: "GS IT Terms of Use",
    description: DESCRIPTION,
    dateModified: data.hero.updated!.date, // the "Last updated" date on the page
    breadcrumb: "Terms of Use",
  });
