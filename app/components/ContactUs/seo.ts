import type { Metadata } from "next";
import { canonicalUrl } from "@/app/components/common/site";
import { contactData } from "@/app/components/common/data";
import { PAGE_PATH } from "./data";

// Head tags for /contact-it-services-dubai (AGENTS.md "SEO files: one per page"). Visible page content,
// including the page text, is in ./data.ts.
// The page has no banner, so it has no share image. No JSON-LD: Contact Us is left out of the ProfessionalService block
// (BUSINESS_SCHEMA_EXCLUDED).

const PATH = PAGE_PATH;
// Page URL on the live domain, same as the canonical
const URL = canonicalUrl(PATH);
const TITLE = "Contact GS IT in Dubai | IT, AV & Security Services";
const DESCRIPTION =
  `Contact GS IT in Dubai Silicon Oasis. Call ${contactData.phone} or send an enquiry, and a specialist for your network, AV or security project will call you back.`;

export const contactMetadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    type: "website",
    siteName: "GS IT",
    locale: "en_AE",
    url: URL,
    title: TITLE,
    description: DESCRIPTION,
  },
};

