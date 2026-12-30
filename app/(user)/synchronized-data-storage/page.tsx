import Index from "@/app/components/SynchronizedDataStorage/Index";
import {
  synchronizedDataStorageMetadata,
  synchronizedDataStorageJsonLd,
} from "@/app/components/SynchronizedDataStorage/seo";

// Head tags and JSON-LD live in the page's SEO file (SynchronizedDataStorage/seo.ts).
export const generateMetadata = synchronizedDataStorageMetadata;

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: synchronizedDataStorageJsonLd() }} />
      <Index />
    </>
  );
}
