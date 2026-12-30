import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Index from "@/app/components/YealinkProduct/Index";
import PageSchema from "@/app/components/common/seo-schema/PageSchema";
import ProductJsonLd from "@/app/components/YealinkProduct/ProductJsonLd";
import { touchConsoleProducts } from "@/app/components/YealinkProduct/products/touch-consoles";
import { productMetadata } from "@/app/components/common/shareTags";

interface PageProps {
    params: Promise<{ product: string }>;
}

// Only the touch consoles in the registry exist; anything else is a 404
export const dynamicParams = false;

export function generateStaticParams() {
    return Object.keys(touchConsoleProducts).map((product) => ({ product }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { product } = await params;
    const data = touchConsoleProducts[product];
    if (!data) return {};
    return productMetadata(`/store/yealink-touch-consoles/${product}`, data);
}

const page = async ({ params }: PageProps) => {
    const { product } = await params;
    const data = touchConsoleProducts[product];
    if (!data) notFound();

    return (
        <>
            <ProductJsonLd data={data} />
            <PageSchema path={`/store/yealink-touch-consoles/${product}`} />
            <Index data={data} />
        </>
    );
};

export default page;
