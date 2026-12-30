import Index from "@/app/components/SophosCategory/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import { sophosCategoryMetadata, sophosCategoryJsonLd } from "@/app/components/SophosCategory/metadata";
import { sophosSwitchCategory as data } from "@/app/components/SophosCategory/data/sophos-switch";

export const metadata = sophosCategoryMetadata(data);

const page = () => (
    <>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: sophosCategoryJsonLd(data) }} />
        <PageSchema path="/sophos-switch" />
        <Index data={data} />
    </>
);

export default page;
