import type { Metadata } from "next";
import { notFound } from "next/navigation";
import BlogDetail from "@/app/components/BlogDetail/Index";
import { getPost, posts } from "@/app/components/BlogDetail/posts";
import { blogPostJsonLd, blogPostMetadata } from "@/app/components/BlogDetail/metadata";
import { schemaFilter } from "@/app/components/common/schemaFilter";

type PageProps = { params: Promise<{ slug: string }> };

// One static page per post; any other /blogs/<slug> is a 404
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));
export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = getPost((await params).slug);
  return post ? blogPostMetadata(post) : {};
}

export default async function Page({ params }: PageProps) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  return (
    <>
      {/* BlogPosting, BreadcrumbList (hidden while breadcrumb schema is off) and FAQPage from the visible FAQ */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPostJsonLd(post), schemaFilter).replace(/</g, "\\u003c") }}
      />
      <BlogDetail post={post} />
    </>
  );
}
