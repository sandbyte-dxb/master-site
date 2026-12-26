// Service schema (with an optional OfferCatalog) for a page, built the same way on every page.
// - Text fields (name, description, serviceType, ...) come from the SEO handoff and are written in the page's SEO file.
// - The offers are read from the page's visible cards with offersFrom(), so editing, adding, removing or reordering
//   a card updates the schema too. Moving or renaming the section (title, eyebrow, position) has no effect.
// - url is the page's live address; provider points at the shared ProfessionalService (printed by the layout).

import { canonicalUrl } from "../site";
import { businessRef } from "./businessSchema";

export type ServiceOffer = { name: string; description: string };

export type ServiceSchemaInput = {
  /** The page path, e.g. "/bgm-solutions" (url becomes its live address) */
  path: string;
  name: string;
  alternateName?: string;
  serviceType: string;
  category: string;
  description: string;
  audience: { type?: "BusinessAudience" | "Audience"; audienceType: string };
  /** Leave out for a Service-only page. Add it later and the OfferCatalog appears; nothing else changes. */
  catalog?: { name: string; offers: ServiceOffer[] };
};

/** Card text as plain text: no tags (links, <uppercase>, <br />...) and single spaces. */
export const plainText = (text: string) =>
  text
    .replace(/<[^>]*>/g, "")
    .replace(/\s+/g, " ")
    .trim();

/** Offers from a list of visible cards: pass the card list itself and say which fields are the title and the text. */
export const offersFrom = <T>(
  cards: readonly T[],
  name: (card: T) => string,
  description: (card: T) => string,
): ServiceOffer[] =>
  cards.map((card) => ({
    name: plainText(name(card)),
    description: plainText(description(card)),
  }));

export const serviceSchema = (s: ServiceSchemaInput) => {
  // Fails loudly (the page errors, the build stops) instead of printing an empty catalog,
  // e.g. when the card section it reads from was removed or renamed.
  if (s.catalog) {
    if (s.catalog.offers.length === 0)
      throw new Error(
        `Service schema for ${s.path}: the offer list is empty. Check the card section it reads from.`,
      );
    const blank = s.catalog.offers.findIndex((o) => !o.name || !o.description);
    if (blank >= 0)
      throw new Error(
        `Service schema for ${s.path}: offer ${blank + 1} has no name or description.`,
      );
  }
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    ...(s.alternateName && { alternateName: s.alternateName }),
    serviceType: s.serviceType,
    category: s.category,
    url: canonicalUrl(s.path),
    description: s.description,
    provider: businessRef,
    areaServed: [
      { "@type": "City", name: "Dubai" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    audience: {
      "@type": s.audience.type ?? "BusinessAudience",
      audienceType: s.audience.audienceType,
    },
    ...(s.catalog && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: s.catalog.name,
        itemListElement: s.catalog.offers.map((o) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: o.name,
            description: o.description,
          },
        })),
      },
    }),
  };
};

/** Finds a section by its id (never by position), and stops the page with a clear error if it's gone. */
export const sectionById = <S extends { id?: string }>(
  sections: readonly S[],
  id: string,
  path: string,
): S => {
  const found = sections.find((s) => s.id === id);
  if (!found)
    throw new Error(
      `Service schema for ${path}: no section with id "${id}" to read the offers from.`,
    );
  return found;
};
