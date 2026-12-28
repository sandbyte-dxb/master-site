import MicrosoftPage from "@/app/components/MicrosoftPage/Index";
import { microsoftJsonLd, microsoftMetadata } from "@/app/components/MicrosoftPage/metadata";
import { page as data } from "@/app/components/MicrosoftPage/data/microsoft-defender";
import { defenderService, defenderProduct } from "@/app/components/MicrosoftPage/seo/microsoft-defender";

export const metadata = microsoftMetadata(data);

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: microsoftJsonLd({ ...data, jsonLd: [...data.jsonLd, defenderService] }) }} />
      {/* Product schema in its own script tag */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(defenderProduct).replace(/</g, "\\u003c") }} />
      <MicrosoftPage data={data} />
    </>
  );
}
