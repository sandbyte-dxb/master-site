import ProcedureSteps from "@/app/components/common/Sections/ProcedureSteps";
import Extras from "@/app/components/common/Sections/Solution/Extras";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

// columns (opt-in): steps per row on wide screens; by default 3 when there are exactly 3 steps, else 5
export default function ProcedureSection({ s, w = "max-w-[52ch]", columns }: { s: SectionOf<"procedure">; w?: string; columns?: 3 | 5 }) {
  return (
    <Anchor id={s.id}>
      <ProcedureSteps variant="defaultBorder" subtitleClass={w} data={{ ...s.head, subhead: s.head.subhead, data: s.items }} columns={columns ?? (s.items.length === 3 ? 3 : 5)}>
        <Extras items={s.after} />
      </ProcedureSteps>
    </Anchor>
  );
}
