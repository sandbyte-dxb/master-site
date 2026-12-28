"use client";

import { useEffect, useState } from "react";
import HashButton from "@/app/components/common/HashButton";
import { keepCaseWords } from "@/app/components/common/KeepCase";
import styles from "./BlogDetail.module.css";

// "In this article": numbered jumps to the article's headings (buttons, so no address shows on hover).
// The section being read is highlighted as the page scrolls.
export default function Toc({ heading, items }: { heading: string; items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id));
    const update = () => {
      let k = 0;
      targets.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < 160) k = i;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) k = targets.length - 1;
      setActive(k);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [items]);

  return (
    <nav className={`${styles.box} ${styles.toc}`} aria-label="In this article">
      <h2 className={styles.tocHeading}>{keepCaseWords(heading)}</h2>
      <ol>
        {items.map((item, i) => (
          <li key={item.id}>
            <HashButton href={`#${item.id}`} className={`${styles.tocLink} ${i === active ? styles.tocActive : ""}`}>
              <span className={styles.tocNum}>{String(i + 1).padStart(2, "0")}</span>
              <span>{item.label}</span>
            </HashButton>
          </li>
        ))}
      </ol>
    </nav>
  );
}
