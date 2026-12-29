import { Shell } from "@/app/components/common/Sections/Solution/ui";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import WhatIs from "@/app/components/common/Sections/Solution/WhatIs";
import type { SectionOf } from "./pick";

// stackBelowXl (opt-in, default off): see WhatIs
export default function WhatSection({ s, w = "max-w-[52ch]", split, stackBelowXl }: { s: SectionOf<"what">; w?: string; split?: "55-45"; stackBelowXl?: boolean }) {
  return (
    <Shell id={s.id} head={s.head} subtitleClass={w}>
      <WhatIs lead={s.lead} paragraphs={s.paragraphs} facts={s.facts} diagram={s.diagram} diagramScroll={s.diagramScroll} image={s.image} split={split} stackBelowXl={stackBelowXl} />
      <Extras items={s.after} />
    </Shell>
  );
}
