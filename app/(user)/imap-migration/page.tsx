import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { page as data } from "@/app/components/MicrosoftPage/data/imap-migration";
import {
  imapMigrationJsonLd,
  imapMigrationMetadata,
} from "@/app/components/MicrosoftPage/seo/imap-migration.seo";

export const generateMetadata = imapMigrationMetadata;

export default function Page() {
  return (
    <>
      {/* One script per block: FAQPage and Service (the BreadcrumbList is hidden site-wide) */}
      {imapMigrationJsonLd().map((item) => (
        <script
          key={String(item["@type"])}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <MicrosoftPage data={data} />
    </>
  );
}
