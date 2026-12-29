import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { page as data } from "@/app/components/MicrosoftPage/data/office-365-public-folder-migration";
import {
  publicFolderMigrationJsonLd,
  publicFolderMigrationMetadata,
} from "@/app/components/MicrosoftPage/seo/office-365-public-folder-migration.seo";

export const generateMetadata = publicFolderMigrationMetadata;

export default function Page() {
  return (
    <>
      {/* One script per block: FAQPage and Service (the BreadcrumbList is hidden site-wide) */}
      {publicFolderMigrationJsonLd().map((item) => (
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
