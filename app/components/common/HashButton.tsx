"use client";

import type { ReactNode } from "react";
import { useLenis, type LenisContextType } from "@/app/components/common/Layout/LenisProvider";

// Same-page link ("#…") as a button, so no address shows at the bottom of the window on hover.
// The target goes in data-href (read by the page-wide enquiry and popup handlers); a click scrolls to it.
// inText (optional): for a phrase inside a paragraph. A <button> can't break across lines with the text, so it is a span
// that works like a button (Tab, Enter and Space).
export default function HashButton({ href, className = "", children, inText = false }: { href: string; className?: string; children: ReactNode; inText?: boolean }) {
  const { scrollTo }: LenisContextType = useLenis();
  const go = () => {
    const el = document.getElementById(href.slice(1));
    if (el) scrollTo(el);
  };
  if (inText) {
    return (
      <span
        role="button"
        tabIndex={0}
        data-href={href}
        className={`cursor-pointer ${className}`}
        onClick={go}
        onKeyDown={(e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          e.currentTarget.click();
        }}
      >
        {children}
      </span>
    );
  }
  return (
    <button
      type="button"
      data-href={href}
      className={`cursor-pointer text-left ${className}`}
      onClick={go}
    >
      {children}
    </button>
  );
}
