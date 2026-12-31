import Testimonials from "@/app/components/common/Testimonials";
import { testimonialsData } from "@/app/components/common/data";
import Anchor from "./Anchor";
import type { SectionOf } from "./pick";

// reviews: the review list to show (default: the common list); s.only limits it to the named clients
export default function ReviewsSection({ s, w = "max-w-[52ch]", reviews = testimonialsData.review }: { s: SectionOf<"reviews">; w?: string; reviews?: typeof testimonialsData.review }) {
  return (
    <Anchor id={s.id}>
      <Testimonials data={s.only ? reviews.filter((r) => s.only!.includes(r.name)) : reviews} header={s.head} />
    </Anchor>
  );
}
