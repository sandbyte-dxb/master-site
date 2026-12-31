import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import HashButton from "@/app/components/common/HashButton";

export interface TextWithLinks {
  text: string;
  // Phrases in the text that link somewhere (first match of each, in order). A phrase without href is set in bold.
  // occurrence (optional, default 1): link a later match instead, counted after the previous link, when the
  // phrase appears more than once (e.g. 2 = the second "boardrooms").
  // hideUrl (optional): a same-page target ("#…") that shows no address on hover (see HashButton).
  links?: { text: string; href?: string; occurrence?: number; hideUrl?: boolean }[];
}

const linkCls = "text-primary underline underline-offset-[3px] hover:no-underline";
const boldCls = "font-medium text-primary";

const asIs = (text: string): ReactNode => text;

// Renders text with the given phrases turned into links (external hrefs and PDF files open in a new tab)
// format (optional): applied to every piece of the text, links included, e.g. keepCaseWords for text forced to
// lowercase. Left off, the text renders as given.
export function Linked({
  value,
  className = linkCls,
  boldClassName = boldCls,
  format = asIs,
}: {
  value: TextWithLinks;
  className?: string;
  boldClassName?: string;
  format?: (text: string) => ReactNode;
}) {
  const links = value.links?.filter((l) => value.text.includes(l.text));
  if (!links?.length) return <>{format(value.text)}</>;
  const out: ReactNode[] = [];
  let rest = value.text;
  links.forEach((l, i) => {
    let at = rest.indexOf(l.text);
    for (let n = 1; at >= 0 && n < (l.occurrence ?? 1); n++) at = rest.indexOf(l.text, at + l.text.length);
    if (at < 0) return;
    out.push(<Fragment key={`t${i}`}>{format(rest.slice(0, at))}</Fragment>);
    if (!l.href) {
      out.push(
        <b key={`l${i}`} className={boldClassName}>
          {format(l.text)}
        </b>,
      );
    } else if (l.hideUrl && l.href.startsWith("#")) {
      out.push(
        <HashButton key={`l${i}`} href={l.href} className={className} inText>
          {format(l.text)}
        </HashButton>,
      );
    } else if (/^(https?:|tel:|mailto:)|\.pdf$/.test(l.href)) {
      out.push(
        <a key={`l${i}`} href={l.href} {...(/^http|\.pdf$/.test(l.href) ? { target: "_blank", rel: "noopener" } : {})} className={className}>
          {format(l.text)}
        </a>,
      );
    } else {
      out.push(
        <Link key={`l${i}`} href={l.href} className={className}>
          {format(l.text)}
        </Link>,
      );
    }
    rest = rest.slice(at + l.text.length);
  });
  out.push(<Fragment key="end">{format(rest)}</Fragment>);
  return <>{out}</>;
}

// A section intro with linked phrases, for SectionHeader's subheadNode. Without links it returns undefined, so the
// intro renders exactly as before.
export function linkedSubhead(subhead: string | undefined, links: TextWithLinks["links"]): ReactNode {
  return subhead && links?.length ? <Linked value={{ text: subhead, links }} /> : undefined;
}
