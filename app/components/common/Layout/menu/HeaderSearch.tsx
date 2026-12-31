"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, X } from "lucide-react";
import LucideIcon from "@/app/components/common/LucideIcon";
import { companyMenu, partnersMenu, productsMenu, solutionsMenu, type MenuLink } from "./menuData";

// The desktop header search: a round button that opens into a field, with the matching pages in a panel under it.
// It searches the header menus (menuData.ts), so a page added to a menu can be found here too.

interface Entry {
  label: string;
  href: string;
  note?: string; // second line, e.g. the product type a brand page belongs to
}
interface Group {
  label: string;
  icon: string; // lucide icon name
  entries: Entry[];
}

// Entries without a page yet (no href) are left out: a result must lead somewhere
const linked = (links: MenuLink[], note?: string): Entry[] => links.flatMap((l) => (l.href ? [{ label: l.label, href: l.href, note }] : []));

const productGroups = productsMenu.columns.flat();
const GROUPS: Group[] = [
  ...solutionsMenu.categories.map((c) => ({ label: c.label, icon: c.icon, entries: linked([...c.groups.flatMap((g) => g.items), c.overview]) })),
  ...productGroups.map((g) => ({ label: g.label, icon: g.icon, entries: [...linked(g.types), ...g.types.flatMap((t) => linked(t.brands, t.label))] })),
  { label: partnersMenu.title, icon: "Handshake", entries: linked([...partnersMenu.columns.flat().flatMap((g) => g.items), partnersMenu.all]) },
  { label: companyMenu.title, icon: "Building2", entries: linked(companyMenu.links) },
];

// Shown before anything is typed
const DEFAULT_GROUP = "Meeting rooms & displays";
const DEFAULT_RESULTS: Group[] = productGroups.filter((g) => g.label === DEFAULT_GROUP).map((g) => ({ label: g.label, icon: g.icon, entries: linked(g.types) }));

// "wifi" finds "Wi-Fi": case and punctuation are ignored
const plain = (text: string) => text.toLowerCase().replace(/[^a-z0-9\s]/g, "");

// Every typed word must be in the entry (its label, note or group name)
function find(query: string): Group[] {
  const words = plain(query).split(/\s+/).filter(Boolean);
  if (!words.length) return query.trim() ? [] : DEFAULT_RESULTS;
  return GROUPS.map((g) => ({
    ...g,
    entries: g.entries.filter((e) => {
      const text = plain(`${e.label} ${e.note ?? ""} ${g.label}`);
      return words.every((w) => text.includes(w));
    }),
  })).filter((g) => g.entries.length);
}

export default function HeaderSearch({ open, onOpen, onClose }: { open: boolean; onOpen: () => void; onClose: () => void }) {
  return (
    // As tall as the bar's row, so the panel under the field can start at the bar's bottom edge
    <div className="relative flex items-center self-stretch">
      <div
        className={`flex h-[53px] items-center border transition-[width,border-radius] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          open ? "w-[240px] rounded-[16px] border-[#e8ebf0] xl:w-[320px] 2xl:w-[420px] 3xl:w-[495px]" : "w-[53px] rounded-[26px] border-[#E0E0E087]"
        }`}
      >
        {/* Mounted only while open, so the field is empty each time it opens */}
        {open ? (
          <SearchField onClose={onClose} />
        ) : (
          <button type="button" aria-label="Search" aria-expanded={false} onClick={onOpen} className="group flex size-full cursor-pointer items-center justify-center">
            <Search strokeWidth={2} className="size-6 shrink-0 text-primary transition-transform duration-300 group-hover:rotate-12 active:rotate-0" />
          </button>
        )}
      </div>
    </div>
  );
}

function SearchField({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const results = useMemo(() => find(query), [query]);

  return (
    <>
      <form
        role="search"
        className="flex size-full items-center"
        onSubmit={(e) => {
          // Enter opens the first match
          e.preventDefault();
          const first = query.trim() && results[0]?.entries[0];
          if (!first) return;
          onClose();
          router.push(first.href);
        }}
      >
        <Search aria-hidden="true" strokeWidth={1.5} className="ml-3.5 size-6 shrink-0 text-primary/70" />
        <input
          type="text"
          autoFocus
          autoComplete="off"
          aria-label="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-16 text-paragraph outline-none"
        />
        <button type="button" aria-label="Close search" onClick={onClose} className="mr-2.5 flex size-10 shrink-0 cursor-pointer items-center justify-center text-primary">
          <X aria-hidden="true" strokeWidth={1.2} className="size-6" />
        </button>
      </form>

      {/* mt-4: the bar's own bottom padding, so the panel starts at the bar's edge */}
        <motion.div
          data-lenis-prevent
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: [0.4, 0, 0.2, 1] }}
          className="absolute right-0 top-full mt-4 max-h-[calc(100dvh-160px)] w-[320px] overflow-y-auto rounded-b-2xl bg-white px-4.5 pb-6 pt-4 shadow-[0_24px_48px_rgb(17_24_39_/_0.10)] 2xl:w-[420px] 3xl:w-[495px]"
        >
          <p aria-live="polite" className={results.length ? "sr-only" : "py-3 text-16 text-paragraph"}>
            {results.length ? "" : solutionsMenu.noResults}
          </p>
          {results.map((g) => (
            <div key={g.label} className="mb-4 last:mb-0">
              <p className="flex items-center gap-2.5 border-b border-[#d9dfe8] px-2 py-3 text-18 font-[600] !leading-[1.2] text-primary">
                <LucideIcon name={g.icon} className="size-5 shrink-0" strokeWidth={1} />
                {g.label}
              </p>
              <ul className="mt-2 grid list-none p-0">
                {g.entries.map((e) => (
                  <li key={`${e.label}|${e.note ?? ""}|${e.href}`}>
                    <Link
                      href={e.href}
                      onClick={onClose}
                      className="ml-6 block border-l-2 border-transparent px-2 py-3 text-16 font-medium !leading-[1.2] text-paragraph transition-colors duration-200 hover:border-primary/50 hover:bg-[#f4f7fc] hover:text-primary"
                    >
                      {e.label}
                      {e.note && <span className="mt-1 block text-[13px] font-normal">{e.note}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
    </>
  );
}
