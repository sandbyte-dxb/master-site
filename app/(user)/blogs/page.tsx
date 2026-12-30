import Index from "@/app/components/Blog/Index";
import { blogsJsonLd, blogsMetadata } from "@/app/components/Blog/seo";

export const generateMetadata = blogsMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: blogsJsonLd() }} />
      <Index />
    </>
  );
}
