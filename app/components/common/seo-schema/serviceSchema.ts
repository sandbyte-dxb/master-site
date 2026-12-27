// Service schema (with an optional OfferCatalog) for a page, built the same way on every page.
// - Text fields (name, description, serviceType, ...) come from the SEO handoff and are written in the page's SEO file.
// - The offers are read from the page's visible cards with offersFrom(), so editing, adding, removing or reordering
//   a card updates the schema too. Moving or renaming the section (title, eyebrow, position) has no effect.
// - url is the page's live address; provider points at the shared ProfessionalService (printed by the layout).

import { canonicalUrl } from "../site";
import { businessRef } from "./businessSchema";

export type ServiceOffer = { name: string; description: string };

/** A main service with its sub-services, e.g. a group heading on the page with the cards under it. */
export type ServiceOfferGroup = { name: string; offers: ServiceOffer[] };

/**
 * offers: one flat list of offers.
 * groups: main services, each with its sub-services; printed as an OfferCatalog per main service inside the catalog.
 */
export type ServiceCatalog =
  | { name: string; offers: ServiceOffer[]; groups?: never }
  | { name: string; groups: ServiceOfferGroup[]; offers?: never };

export type ServiceSchemaInput = {
  /** The page path, e.g. "/bgm-solutions" (url becomes its live address) */
  path: string;
  name: string;
  /** One alternate name, or a list when the handoff gives several. */
  alternateName?: string | string[];
  /** One service type, or a list when the handoff gives several. */
  serviceType: string | string[];
  category: string;
  description: string;
  audience: { type?: "BusinessAudience" | "Audience"; audienceType: string };
  /** Leave out for a Service-only page. Add it later and the OfferCatalog appears; nothing else changes. */
  catalog?: ServiceCatalog;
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

// Fails loudly (the page errors, the build stops) instead of printing an empty catalog,
// e.g. when the card section it reads from was removed or renamed.
const checkOffers = (path: string, offers: ServiceOffer[], where = "") => {
  if (offers.length === 0)
    throw new Error(
      `Service schema for ${path}: the offer list${where} is empty. Check the card section it reads from.`,
    );
  const blank = offers.findIndex((o) => !o.name || !o.description);
  if (blank >= 0)
    throw new Error(
      `Service schema for ${path}: offer ${blank + 1}${where} has no name or description.`,
    );
};

const offerList = (offers: ServiceOffer[]) =>
  offers.map((o) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: o.name,
      description: o.description,
    },
  }));

const catalogItems = (path: string, catalog: ServiceCatalog) => {
  if (!catalog.groups) {
    checkOffers(path, catalog.offers);
    return offerList(catalog.offers);
  }
  if (catalog.groups.length === 0)
    throw new Error(`Service schema for ${path}: the list of main services is empty. Check the section it reads from.`);
  return catalog.groups.map((g, i) => {
    const name = plainText(g.name);
    if (!name) throw new Error(`Service schema for ${path}: main service ${i + 1} has no name.`);
    checkOffers(path, g.offers, ` of "${name}"`);
    return { "@type": "OfferCatalog", name, itemListElement: offerList(g.offers) };
  });
};

export const serviceSchema = (s: ServiceSchemaInput) => {
  const items = s.catalog && catalogItems(s.path, s.catalog);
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
        itemListElement: items,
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

/** Like sectionById, and also checks the section's type, so its cards can be read with their own field names. */
export const sectionOfType = <S extends { id?: string; type?: string }, T extends string>(
  sections: readonly S[],
  id: string,
  type: T,
  path: string,
): Extract<S, { type: T }> => {
  const found = sectionById(sections, id, path);
  if (found.type !== type)
    throw new Error(
      `Service schema for ${path}: section "${id}" is a "${found.type}" section, not "${type}".`,
    );
  return found as Extract<S, { type: T }>;
};
