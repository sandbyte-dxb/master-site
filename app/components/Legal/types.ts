// Shared types of the legal pages: /legal, /privacy-policy and /terms-of-use.
// Text fields may hold [link text](address) and **bold** (see Sections/RichText.tsx).

export interface TitledText {
  title: string;
  text: string;
}

export interface LegalHeading {
  tag: string;
  heading: string;
  highlightLast: number;
}

export interface LegalTableData {
  columns: string[];
  rows: string[][];
  mobileLabels?: string[]; // phones: shown before the second and later cells, e.g. "Data", "Reason"
}

export type LegalBlock = { p: string } | { h3: string } | { list: string[] } | { note: string } | { table: LegalTableData };

export interface LegalHeroData extends LegalHeading {
  lead: string;
  updated?: { date: string; label: string }; // date: YYYY-MM-DD, also the schema's dateModified
  glance?: TitledText[];
}

export interface LegalContactData extends LegalHeading {
  text: string;
  buttons: { text: string; href: string }[];
  details: TitledText[];
}

export interface LegalSection {
  id: string; // linked from the side menu and from other pages: don't rename
  heading: string;
  menuLabel?: string; // side menu, when it differs from the heading
  blocks: LegalBlock[];
}

export interface PolicyPageData {
  hero: LegalHeroData;
  sections: LegalSection[];
  contact: LegalContactData;
}

export interface LegalHubData {
  hero: LegalHeroData;
  documents: LegalHeading & { id: string; items: (TitledText & { button: { text: string; href: string } })[] };
  guide: LegalHeading & { id: string; blocks: LegalBlock[] };
  agreements: LegalHeading & { id: string; subhead: string; points: TitledText[] };
  laws: LegalHeading & { id: string; blocks: LegalBlock[] };
  contact: LegalContactData;
}
