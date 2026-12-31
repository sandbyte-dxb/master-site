"use client";

import { useEffect, useState } from "react";
import { ChevronDown } from "lucide-react";
import HashButton from "@/app/components/common/HashButton";

const TITLE = "On this page";

// Section menu of a policy page. From lg it stays beside the text; below that it is a closed list that opens on tap.
// The section being read is marked.
export default function SideMenu({ items }: { items: { id: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-20% 0px -70% 0px" },
    );
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, [items]);

  return (
    <nav aria-label={TITLE} className="max-lg:rounded-2xl max-lg:border max-lg:border-[#d3d3d3] lg:sticky lg:top-[120px] lg:self-start print:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="legal-menu"
        onClick={() => setOpen(!open)}
        className="flex w-full cursor-pointer items-center justify-between px-4 py-3.5 text-18 font-medium text-primary lg:hidden"
      >
        {TITLE}
        <ChevronDown aria-hidden strokeWidth={1.5} className={`size-5 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <p className="mb-3 text-24-medium text-primary max-lg:hidden">{TITLE}</p>
      <ol id="legal-menu" className={`max-lg:px-4 max-lg:pb-4 ${open ? "" : "max-lg:hidden"}`}>
        {items.map(({ id, label }) => (
          <li key={id} aria-current={active === id ? "true" : undefined}>
            <HashButton
              href={`#${id}`}
              className={`w-full border-l-2 py-2 pl-4 text-18 transition-colors duration-200 hover:border-primary hover:text-primary ${
                active === id ? "border-primary text-primary" : "border-[#e0e7f3] text-paragraph"
              }`}
            >
              {label}
            </HashButton>
          </li>
        ))}
      </ol>
    </nav>
  );
}
