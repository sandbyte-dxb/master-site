import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import HashButton from "@/app/components/common/HashButton";

const linkCls = "text-primary underline underline-offset-[3px] hover:no-underline wrap-anywhere";

function link(label: string, href: string, key: number): ReactNode {
  if (href.startsWith("#"))
    return (
      <HashButton key={key} href={href} className={linkCls} inText>
        {label}
      </HashButton>
    );
  if (href.startsWith("/"))
    return (
      <Link key={key} href={href} className={linkCls}>
        {label}
      </Link>
    );
  return (
    <a key={key} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})} className={label.includes("@") ? `${linkCls} whitespace-nowrap` : linkCls}>
      {label}
    </a>
  );
}

// Text from the legal data files: [link text](address) becomes a link, **words** become bold, "\n" a line break.
// Same-page links ("#cookies") show no address on hover (HashButton).
export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\]\([^)\s]+\)|\*\*.+?\*\*|\n)/g).map((part, i) => {
        if (part === "\n") return <br key={i} />;
        const l = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (l) return link(l[1], l[2], i);
        const b = part.match(/^\*\*(.+)\*\*$/);
        if (b)
          return (
            <strong key={i} className="font-medium text-primary">
              {b[1]}
            </strong>
          );
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
