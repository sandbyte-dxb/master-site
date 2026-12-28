import type { Metadata } from "next";
import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftJsonLd, microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/microsoft-entra";
import { entraService, entraProduct } from "@/app/components/MicrosoftPage/seo/microsoft-entra";
import { canonicalUrl } from "@/app/components/common/site";

const base = microsoftMetadata(data);

// og:url on the live domain, same as the canonical; title, description and share image come from data.seo
export const metadata: Metadata = {
  ...base,
  openGraph: { ...base.openGraph, url: canonicalUrl(`/${data.slug}`) },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: microsoftJsonLd({ ...data, jsonLd: [...data.jsonLd, entraService] }) }} />
      {/* Product schema in its own script tag */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(entraProduct).replace(/</g, "\\u003c") }} />
      <MicrosoftPage data={data} />
    </>
  );
}
